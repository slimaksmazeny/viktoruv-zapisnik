# Viktorův zápisník

Osobní zápisník a herna v jednom souboru (`index.html`), bez sestavování a bez závislostí. Písma i zvuky jsou uvnitř.

## Režimy

- **Web:** základní verze.
- **Aplikace:** plná 18+ edice. Pozná se podle `window.Capacitor` nebo `ViktorApp` v User-Agentu.
- **Test v prohlížeči:** `dedek67` do vyhledávání, nebo 5× rychle ťuknout na nadpis (stejně se i vypne).

## Data

Zůstávají v zařízení (localStorage a kopie v IndexedDB). Do repozitáře nikdy nenahrávej zálohu `.json`.

## Aplikace pro Android

Malý nativní obal ve složce `android/` načítá tuhle stránku, takže nová verze se vydá pushem. Bez internetu použije uloženou kopii (`sw.js`), nebo verzi přibalenou v APK.

- Sestavení: `index.html` a `icon.png` zkopírovat do `android/assets/`, klíč a heslo do složky `klic/` vedle `android/` a spustit `android/build.sh` (Android SDK: platform 34, build-tools 35, proměnná `ANDROID_HOME`).
- Při novém APK zvýšit `versionCode` v `AndroidManifest.xml`.
- **ID `cz.viktor.zapisnik`, podpisový klíč ani adresu stránky nikdy neměnit.** Jinak se aktualizace nenainstaluje, nebo aplikace neuvidí stará data.
- **Klíč ani heslo do repozitáře nikdy nepatří.**

## Zvuky a písma

Nahrávky jsou pod licencí CC0: [Kenney](https://kenney.nl), [fastmotion SFX](https://www.npmjs.com/package/@fastmotion/sfx), Ben Burnes (Abstraction) a sbírka [CC0-Public-Domain-Sounds](https://github.com/lavenderdotpet/CC0-Public-Domain-Sounds). Publikum, píšťalka, smažení a tlukot srdce jsou vygenerované. Písma Oswald, Plus Jakarta Sans a JetBrains Mono mají licenci SIL OFL 1.1.
