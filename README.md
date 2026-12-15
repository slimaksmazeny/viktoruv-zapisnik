# Viktorův zápisník

Osobní zápisník a herna v jednom souboru (`index.html`), bez sestavování a bez závislostí. Písma i zvuky jsou uvnitř.

## Režimy

- **Web:** základní verze.
- **Aplikace:** plná 18+ edice. Pozná se podle `window.Capacitor` nebo `ViktorApp` v User-Agentu.
- **Test v prohlížeči:** `dedek67` do vyhledávání, nebo 5× rychle ťuknout na nadpis (stejně se i vypne).

## Data

Zůstávají v zařízení (localStorage a kopie v IndexedDB). Do repozitáře nikdy nenahrávej zálohu `.json`.

## Balení do APK (Capacitor)

Aplikace načítá tuhle stránku a `sw.js` drží offline kopii, takže nová verze se vydá pushem. První spuštění potřebuje internet.

```json
{
  "appId": "cz.viktor.zapisnik",
  "appName": "Viktorův zápisník",
  "webDir": "www",
  "appendUserAgent": "ViktorApp/1.0",
  "server": { "url": "https://slimaksmazeny.github.io/viktoruv-zapisnik/" }
}
```

- Pluginy: `@capacitor/app` (tlačítko Zpět), `@capacitor/filesystem` a `@capacitor/share` (ukládání PNG a záloh), `@capacitor/clipboard`.
- `AndroidManifest.xml`: oprávnění `INTERNET` a `CAMERA`, u `<application>` nastavit `android:allowBackup="false"`, ať se data nekopírují na Google.
- **`appId`, podpisový klíč ani `server.url` už nikdy neměnit.** Jinak se aktualizace nenainstaluje, nebo aplikace neuvidí stará data.

## Zvuky a písma

Nahrávky jsou pod licencí CC0: [Kenney](https://kenney.nl), [fastmotion SFX](https://www.npmjs.com/package/@fastmotion/sfx), Ben Burnes (Abstraction) a sbírka [CC0-Public-Domain-Sounds](https://github.com/lavenderdotpet/CC0-Public-Domain-Sounds). Publikum, píšťalka, smažení a tlukot srdce jsou vygenerované. Písma Oswald, Plus Jakarta Sans a JetBrains Mono mají licenci SIL OFL 1.1.
