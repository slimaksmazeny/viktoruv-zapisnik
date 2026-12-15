#!/bin/bash
# Sestaví a podepíše APK. Klíč a heslo bere z ../klic (mimo repozitář).
set -e; cd "$(dirname "$0")"; SDK=${ANDROID_HOME:-/home/claude/sdk};BT=$SDK/build-tools/35.0.0;J=$SDK/platforms/android-34/android.jar;K=../klic
rm -rf out;mkdir -p out/cls out/dex;$BT/aapt2 compile --dir res -o out/res.zip
$BT/aapt2 link -o out/a.apk -I $J --manifest AndroidManifest.xml -A assets --java out/gen out/res.zip
javac -nowarn -source 8 -target 8 -encoding UTF-8 -bootclasspath $J:$BT/core-lambda-stubs.jar -d out/cls $(find src out/gen -name '*.java') 2>&1 | grep -v -E "warning|Picked up|^Note|^$" || true
$BT/d8 --release --min-api 26 --lib $J --output out/dex $(find out/cls -name '*.class')
(cd out/dex && zip -q ../a.apk classes.dex);$BT/zipalign -f -p 4 out/a.apk out/b.apk
$BT/apksigner sign --ks $K/viktoruv-zapisnik.p12 --ks-type PKCS12 --ks-key-alias zapisnik --ks-pass file:$K/heslo.txt --min-sdk-version 26 --out out/viktoruv-zapisnik.apk out/b.apk
$BT/apksigner verify --verbose --print-certs out/viktoruv-zapisnik.apk | grep -E "Verifies|v[123] scheme|SHA-256 digest" | head -6
