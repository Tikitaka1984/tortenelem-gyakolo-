# Takács Tamás – Történelem: tananyag és gyakorló

Telepíthető, függőségmentes (HTML/JS) gyakorlóalkalmazás középiskolásoknak. Élesben: https://tortenelem-gyakolo.vercel.app/

## Tartalom

24 témakör, 91 lecke. Az első világháború témaköre a 11. és a 12. évfolyamon is megjelenik; a 10. évfolyam feltöltés alatt áll.

| Évfolyam | Témakörök |
|---|---|
| 9. | ókor, államok, monoteista vallások, középkor, Árpád-kor, Anjouk és Hunyadiak kora |
| 11. | iparosodás és eszmék, reformkor, szabadságharc, nemzetállamok, dualizmus, első világháború |
| 12. | első világháború, két világháború között, Horthy-korszak, második világháború, hidegháború, szovjetizálás, 1956, Kádár-korszak, a kétpólusú világ vége, rendszerváltoztatás, globális világ, Magyarország a 21. században, magyarság és nemzetiségek |

Fő cél: **gyors ismétlés dolgozat előtt**. A szerkezet része: fejléc-navigáció (Kezdőlap, Közös műhely, Idővonal, Pont, Kevesebb mozgás, Tanári mód), Közös műhely minden feladattípussal típus-/témakörszűrővel és kereséssel, idővonal mind a 91 leckével, témakörönkénti tanulási út állomásokkal, nyomtatási nézet. A leckék oldalán elöl áll a lényeg, a 10 kérdéses gyors gyakorlás és a fogalomkártyák; a gyors gyakorlás témakörönként is elindítható. A végén a hibás kérdések újra gyakorolhatók.

A „További gyakorlás” alatt elérhető feladattípusok: kvíz, forráselemzés, igaz–hamis, párosítás, csoportosítás, lyukas szöveg, idősor, térképes feladat (hagyományos feliratos térképpel, vagy választható „Vaktérkép extra” módban: feliratok nélkül, név nélküli pontok közül választva), írásbeli kifejtés (esszé, választható) önértékeléssel.

## Házi feladat

- A tanári felület **fejlesztés alatt** áll, ezért jelenleg nem használható; az `index.html` `TANARI_KESZ` kapcsolójával (`true`) nyitható meg újra. Addig a link kézzel írható meg: több témakör leckéi is kijelölhetők, például `?lecke=e1,r1`. Egy teljes témakör címe: `?kurzus=reformkor`.
- A tanuló leckénként elvégzi a gyors gyakorlást, majd az egysoros eredményt a Google Tanterembe illeszti. Az esszé és a további feladatok nem számítanak bele.
- A kód a szöveg utólagos átírását jelzi. Az önálló munkát nem bizonyítja, és mivel a program nyilvános, hozzáértő személy előállíthatja.
- Az eredmények csak a tanuló eszközén tárolódnak.

## Fájlok

- `index.html` – felület és feladatmotor
- `data-*.js` – témakörönként a leckék és a feladatok
- `essze.js` – leckénként egy esszéfeladat
- `kepmeret.js` – a letölthető képek mérete (a `tools/ellenorzes.js` állítja elő)
- `sw.js` – internet nélküli működés
- `img/` – képek és térképek
- `tools/ellenorzes.js` – tartalomellenőrző

## Megjelenés

- Minden témakörnek saját színe van: az `index.html` `KOR` táblájában. Új témakörnél ide is fel kell venni egy színt, amelyen a fehér szöveg olvasható (legalább 4,5:1 kontraszt).
- Idősávok: a leckék kezdő és záró éve, valamint a képek kivágása az `idosav.js` fájlban van. Új leckénél ide is kell egy sor.
- „A lényeg” évszámoszlopa automatikus: az `1825: …` alakú pontokból készül.
- A stílus „A monoteista vallások” tanulóalkalmazásé egy az egyben: sötét tengerészkék fejléc, aranysárga hangsúly, krémszínű kártyák nagy lekerekítéssel, Georgia serif címsorok, bézs haladássáv, kék fő gombok. A tartalom és a működés változatlan.
- Betűtípusok: Georgia és Segoe UI rendszerbetűk; a `fonts/` Alegreya fájljai megmaradtak.

## Szerkesztés

1. Új témakörnél a `data-*.js` fájlt az `index.html`-be és az `sw.js` `CORE` listájába is fel kell venni.
2. Az egyhézagos lyukas szövegnél kötelező az elterelő szó: `{t:'… [[megoldás]] …',x:['hibás1','hibás2']}`.
3. Kiadás előtt: `node tools/ellenorzes.js`, majd az `sw.js` `V` változatszámának növelése. Ha egy kép azonos néven cserélődik, a `KEPTAR` nevét is módosítani kell az `sw.js`-ben és az `index.html`-ben.

## Források

A szövegek, a képek és a térképek forrását az egyes `data-*.js` fájlok fejléce jelöli. A tankönyvi képek és az atlasztérképek nyilvános közzétételének jogi feltételeit tisztázni kell.
