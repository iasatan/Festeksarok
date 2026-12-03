# Festéksarok Miskolc – bemutatkozó weboldal (demó)

Egyoldalas, statikus bemutatkozó weboldal a miskolci Festéksarok festék szaküzlethez. HTML5, CSS3 és vanilla JavaScript – nincs build lépés, függőség vagy backend. Nem webshop.

> **Demó:** a kapcsolati adatok, nyitvatartás és márkák publikálás előtt ellenőrizendők. A képek jelenleg saját SVG illusztrációk (lásd `ASSET-SOURCES.md`).

## Szerkezet

```
index.html          # teljes tartalom
styles/style.css    # mobile-first stílusok, színek CSS-változókban
scripts/main.js     # menü, aktív menüpont, scroll-reveal, színminták, top gomb
assets/images/      # képek
assets/icons/       # favicon
ASSET-SOURCES.md    # képforrások
.nojekyll           # kikapcsolja a Jekyll feldolgozást
```

Minden útvonal relatív (`assets/...`, `styles/...`), ezért repository-alapú címen (`felhasznalo.github.io/repo/`) is működik.

## Helyi futtatás

Elég az `index.html` megnyitása, vagy egy statikus szerver:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Publikálás GitHub Pagesen

1. Hozz létre egy GitHub repository-t (pl. `festeksarok`).
2. Töltsd fel a fájlokat a repository gyökerébe:
   ```bash
   git remote add origin https://github.com/<felhasznalo>/festeksarok.git
   git push -u origin main
   ```
3. **Settings → Pages → Build and deployment → Source: Deploy from a branch**, ág: `main`, mappa: `/ (root)`, majd **Save**.
4. Pár perc múlva az oldal elérhető: `https://<felhasznalo>.github.io/festeksarok/`.

Publikálás után érdemes az `index.html`-ben az `og:image` értékét abszolút URL-re cserélni (a közösségi megosztáshoz), és igény szerint `og:url` / `canonical` linket felvenni.

## Módosítás

- **Szövegek:** közvetlenül az `index.html`-ben, szekciónként (`id="termekeink"`, `id="kapcsolat"` stb.).
- **Képek:** cseréld az `assets/images/` fájljait, vagy írd át a `src` értéket. Mindig adj meg értelmes `alt` szöveget és `width`/`height` értéket.
- **Színek:** a `styles/style.css` elején lévő `:root` változókban.
- **Színminták:** `scripts/main.js`, `palette` tömb.
- **Kapcsolat, nyitvatartás:** `#kapcsolat` szekció és a `<head>`-ben lévő LocalBusiness JSON-LD. A nyitvatartás szándékosan nem része a strukturált adatnak, amíg nincs megerősítve.
- **Facebook és adatvédelmi tájékoztató:** a láblécben a `href="#"` helyére kerül a valódi hivatkozás.
