# Provisionally Yours · slutledningstest

Version 1.1.0: kortare satiriska intervjuer och proportionellt skalade porträtt. En sparning från 1.0 lämnas orörd; 1.1 börjar ett separat prov så att gamla bedömningar inte kopplas till omskrivna svar. Öppna sidan med internet för att hämta uppdateringen. Aktuell version står längst ned på sidan.

Ett avgränsat svenskt spelprov för mobil. Tre kandidater, sex fritt fördelade frågor och en tillsättning. Skrivna provsituationer; ingen fullständig spelmotor.

Öppna webbplatsen med internet och invänta **Redo för offline**. Kontrollera gärna i flygplansläge före resan. Webbläsare kan rensa lagrade filer; behåll därför en reserv. Svaren lagras bara i den egna webbläsaren. Dela eller spara resultatrapporten efter provet. Ny deltagare återställer provet efter uttrycklig bekräftelse.

Ingen inloggning, backend, analysmätning, AI-tjänst eller datainsamling används under spelning. Webbhotellet hanterar vanliga sidförfrågningar; spelarnas svar skickas inte dit. Facit och testledarstöd ingår inte i detta repo.

## Innehåll och filer

- `content.json`: redigerbar källa för svenska ansökningar, frågor, svar, miner och kandidatbundna nyheter. Kör `node build-content.cjs` efter ändring; det skapar webbens `content.js`.
- `engine.js`: tillstånd, frågebudget och följdfrågekontroll.
- `app.js`, `style.css`, `index.html`: presentation och lokal sparning/export.
- `sw.js`: samma-origins offlinecache, ingen insamling.
- `assets/`: lokalt typsnitt, pixelporträtt och grafik. VT323 av Peter Hull används enligt medföljande SIL Open Font License. Porträtt skapade med OpenAI imagegen för detta prov; de är inte slutlig produktionsgrafik.

Publicerat som statiska filer via GitHub Pages. Ingen byggtjänst eller betalprodukt behövs. Vid uppdateringar ändras cacheversionen i `sw.js` så att nytt material installeras som ett sammanhängande paket. Håll innehållsversion och sparschema kompatibla eller hantera migrering uttryckligt.
