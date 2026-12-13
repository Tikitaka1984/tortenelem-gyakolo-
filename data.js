/* Adatfájl: leckék, kérdések, pályák. Új lecke = új elem a LESSONS tömbben. */
window.PERIOD = {id:'horthy', title:'A Horthy-korszak', sub:'1919–1941 · középszintű érettségi'};

window.LESSONS = [
{id:'l1', t:'Trianon és az ellenforradalmi rendszer', per:'1918–1920',
 goals:['hogyan került hatalomra az ellenforradalmi rendszer','mit jelent a „király nélküli királyság”','mi a kormányzó szerepe','melyek a trianoni béke fő következményei'],
 steps:[
 {h:'A forradalmaktól az ellenforradalomig', html:'<p>Az <b>őszirózsás forradalom</b> (1918. október 31.) és a <b>tanácsköztársaság</b> (1919) után a <b>Nemzeti Hadsereg</b> fővezére, <b>Horthy Miklós</b> 1919. november 16-án bevonult Budapestre. Az ellenforradalmi hatalomátvételt a <b>fehérterror</b> kísérte: katonai különítmények erőszakkal léptek fel az előző rendszerek hívei ellen.</p>',
  terms:[['Ellenforradalmi rendszer','a rendszer önmagát így nevezte, mert elutasította az 1918–1919-es forradalmakat'],['Fehérterror','az ellenforradalmi különítmények erőszakos fellépése 1919–1920-ban'],['Nemzeti Hadsereg','Horthy Miklós vezette fegyveres erő (1919)']]},
 {h:'Az első választás és az államforma', html:'<p>1920 januárjában tartották a képviselőválasztást: a szavazás <b>titkos</b> volt, a <b>nők</b> is szavazhattak. A <b>Kisgazdapárt</b> nyert, második a <b>KNEP</b> lett; a szociáldemokraták nem indultak.</p><p>Az államforma <b>királyság</b> maradt, de az antant nem engedélyezte a Habsburg-restaurációt, ezért az államfő a <b>kormányzó</b> lett: 1920. március 1-jén <b>Horthy Miklóst</b> választották meg.</p>',
  terms:[['Kormányzó','a király helyettese, az államfő 1920–1944 között'],['Király nélküli királyság','az államforma királyság, de a trónon nem ül uralkodó']]},
 {h:'A trianoni békeszerződés', html:'<p>A békét <b>1920. június 4-én</b> írták alá a versailles-i Nagy-Trianon-palotában. Magyarország <b>területének mintegy kétharmadát</b> elveszítette, a magyar lakosság jelentős része a határokon kívülre került. A hadsereg létszámát korlátozták, jóvátételt kellett fizetni. Ettől kezdve a <b>revízió</b> (a békeszerződés módosítása) a külpolitika fő célja lett.</p>',
  terms:[['Trianon','az első világháborút lezáró magyar békeszerződés (1920. június 4.)'],['Revízió','a békeszerződés, a határok módosítása']]}],
 check:[
 {q:'Ki lett Magyarország kormányzója 1920. március 1-jén?',o:['Horthy Miklós','Teleki Pál','Bethlen István','IV. Károly'],a:0,f:'A Nemzeti Hadsereg fővezérét választották meg a király helyettesének.'},
 {q:'Miért nem lett a királyság újra uralkodóval?',o:['Az antant nem engedélyezte a Habsburg-restaurációt','A nemzetgyűlés a köztársaságot választotta','Nem volt a Habsburgoknak trónörököse','Horthy visszautasította a királyi címet'],a:0,f:'Ezért lett „király nélküli királyság”, kormányzóval az élén.'},
 {q:'Mikor írták alá a trianoni békeszerződést?',o:['1920. június 4.','1919. november 16.','1921. december 22.','1927. január 1.'],a:0,f:'Magyarország területének mintegy kétharmadát elvesztette.'}],
 sum:['1919. november 16.: Horthy bevonul Budapestre; fehérterror.','1920: választás (titkos, nők is szavaztak); 1920. március 1.: Horthy kormányzó, király nélküli királyság.','1920. június 4.: trianoni béke, területvesztés (kb. kétharmad); cél a revízió.'],
 practice:['ido','kicsoda']},

{id:'l2', t:'A kormányzó, a királykérdés és Bethlen hatalomra jutása', per:'1920–1921',
 goals:['milyen hatásköre volt a kormányzónak','mi történt IV. Károly két visszatérési kísérletekor','hogyan lett Bethlen István miniszterelnök'],
 steps:[
 {h:'A kormányzó', html:'<p>A kormányzó a <b>király helyettese</b> volt, de nem király. <b>Kinevezte a minisztereket</b>, összehívhatta és feloszlathatta az országgyűlést, és <b>főparancsnoka</b> volt a haderőnek. <b>Horthy Miklós</b> a Monarchia egykori tengernagya és a Nemzeti Hadsereg fővezére volt, 1944-ig maradt hivatalában.</p>'},
 {h:'IV. Károly két visszatérési kísérlete', html:'<p>A <b>legitimisták</b> a Habsburg-ház törvényes uralkodóját, <b>IV. Károlyt</b> akarták visszavinni a trónra; a <b>szabad királyválasztók</b> szerint a nemzetgyűlésnek kellett volna új királyt választania. Károly <b>1921. március 26-án</b> Szombathelyre érkezett, de Horthy nem engedett neki. <b>Október 20-án</b> repülővel újra megjelent és Budapest felé indult, de <b>október 23–24-én Budaörsnél</b> a kormányerők megállították. Az antant és a szomszédok beavatkozással fenyegetőztek, ezért a nemzetgyűlés kimondta a <b>Habsburg-ház trónfosztását</b>.</p><blockquote>„IV. Károly király uralkodói jogai megszűntek.”<cite>1921. évi XLVII. törvénycikk, 1. §</cite></blockquote>',
  terms:[['Legitimisták','a Habsburg-ház törvényes jogát hirdető irányzat'],['Szabad királyválasztók','szerintük a nemzetgyűlés választ új királyt'],['Trónfosztás','a Habsburg-ház uralkodói jogainak megszüntetése (1921)']]},
 {h:'Bethlen István miniszterelnök lesz', html:'<p>1921 áprilisában a királypárti <b>Teleki Pál</b> lemondott, helyére <b>gróf Bethlen István</b> került (1921. április 14.). Bethlen erdélyi arisztokrata és nagybirtokos volt, <b>1931-ig</b> maradt miniszterelnök. Fő feladata a <b>konszolidáció</b> (megszilárdítás) volt: a politikai élet, a gazdaság és a kultúra rendezése, valamint a külpolitikai mozgástér megteremtése.</p>',
  terms:[['Konszolidáció','megszilárdulás, a viszonyok rendezése']]}],
 check:[
 {q:'Mi lett IV. Károly második visszatérési kísérletének a következménye?',o:['A nemzetgyűlés kimondta a Habsburg-ház trónfosztását','Károlyt megkoronázták','Horthy lemondott','Köztársaságot kiáltottak ki'],a:0,f:'1921 novemberében megszűntek Károly uralkodói jogai.'},
 {q:'Hol állították meg 1921 októberében IV. Károly híveit?',o:['Budaörsnél','Szombathelynél','Győrnél','Székesfehérvárnál'],a:0,f:'A budaörsi csatában (október 23–24.) a kormányerők győztek.'},
 {q:'Ki volt Magyarország miniszterelnöke 1921 és 1931 között?',o:['Bethlen István','Teleki Pál','Gömbös Gyula','Károlyi Gyula'],a:0,f:'Bethlen 1921. április 14-én vette át a kormányt Teleki Páltól.'}],
 sum:['A kormányzó a király helyettese: kinevezi a minisztereket, feloszlathatja az országgyűlést, főparancsnok.','1921: IV. Károly két visszatérési kísérlete, majd a Habsburg-ház trónfosztása.','1921. április 14.: Bethlen István miniszterelnök (1931-ig); célja a konszolidáció.'],
 practice:['kicsoda','forras1']},

{id:'l3', t:'A politikai konszolidáció', per:'1921–1927',
 goals:['mi volt a Bethlen–Peyer-paktum','hogyan jött létre az Egységes Párt','miért volt a nyílt szavazás a kormánypárt eszköze','mit jelentett a felsőház helyreállítása'],
 steps:[
 {h:'Megegyezés a szociáldemokratákkal', html:'<p>1921 decemberében titkos megegyezés született <b>Bethlen István</b> és a szociáldemokrata <b>Peyer Károly</b> között (<b>Bethlen–Peyer-paktum</b>). A szociáldemokraták vállalták, hogy nem szerveznek tömegsztrájkokat, nem kifogásolják az államformát, és nézeteiket csak a munkásság körében hirdetik; cserébe a kormány nem akadályozza működésüket.</p>',terms:[['Bethlen–Peyer-paktum','1921: a kormány és a szociáldemokraták megegyezése']]},
 {h:'Az Egységes Párt', html:'<p>Bethlen 1922 elején a <b>Kisgazdapártot</b> és a <b>KNEP-et</b> egyesítette: így jött létre az <b>Egységes Párt</b>. A kormánypárt (később Nemzeti Egység Pártja, majd Magyar Élet Pártja) a korszak <b>minden választását megnyerte</b>.</p>',terms:[['Egységes Párt','Bethlen kormánypártja (1922-től)']]},
 {h:'Választójog és nyílt szavazás', html:'<p>A kormány <b>rendelettel szűkítette a választójogot</b> (1922). A <b>titkos szavazás</b> csak Budapesten és a nagyobb (törvényhatósági jogú) városokban maradt meg; vidéken <b>nyíltan</b> kellett szavazni. A 245 képviselői mandátumból <b>199</b> nyílt szavazású körzetben dőlt el, <b>46</b> titkosban (1925. évi XXVI. tc.). Ez biztosította a kormánypárt győzelmét.</p>',terms:[['Nyílt szavazás','a választó nyilvánosan, a szavazat titkossága nélkül szavaz']]},
 {h:'A felsőház helyreállítása', html:'<p>1927-től az országgyűlés ismét <b>kétkamarás</b> lett: helyreállították a <b>felsőházat</b> (arisztokrácia, egyházak, testületek, kinevezett tagok).</p>',terms:[['Felsőház','az országgyűlés második kamarája']]}],
 check:[
 {q:'Mi volt a Bethlen–Peyer-paktum lényege?',o:['A szociáldemokraták korlátok között működhettek, cserébe lemondtak a tömegsztrájkokról és az államforma támadásáról','A szociáldemokraták átvették a kormányzást','A szociáldemokrata pártot betiltották','A szociáldemokraták a király visszatérését követelték'],a:0,f:'A kormány nem akadályozta a párt működését.'},
 {q:'Melyik pártot hozta létre Bethlen a Kisgazdapárt és a KNEP egyesítésével?',o:['Az Egységes Pártot','A Fajvédő Pártot','A Független Kisgazdapártot','A Nemzeti Radikális Pártot'],a:0,f:'Az Egységes Párt a korszak minden választását megnyerte.'},
 {q:'Hol maradt meg a titkos szavazás a Bethlen-korszakban?',o:['Budapesten és a nagyobb városokban','Az egész országban','Csak a falvakban','Sehol'],a:0,f:'Vidéken nyíltan kellett szavazni.'}],
 sum:['1921: Bethlen–Peyer-paktum; 1922: Egységes Párt.','A titkos szavazás csak Budapesten és a nagyobb városokban; vidéken nyílt szavazás (199 a 245 mandátumból).','1927-től felsőház: újra kétkamarás az országgyűlés.'],
 practice:['paktum','szamok']},

{id:'l4', t:'A gazdasági konszolidáció', per:'1921–1927',
 goals:['milyen gazdasági helyzetből indult az ország','mit jelentett a népszövetségi kölcsön','milyen szerepe volt a Magyar Nemzeti Banknak és a pengőnek'],
 steps:[
 {h:'Kiinduló helyzet', html:'<p>A háború után <b>hiperinfláció</b> pusztított, az új határok miatt az ország <b>nyersanyagot, tőkét és piacot vesztett</b>, menekültek érkeztek, és <b>jóvátételt</b> kellett fizetni.</p>',terms:[['Hiperinfláció','elszabadult pénzromlás'],['Jóvátétel','a vesztes állam által a háborús károkért fizetendő kártérítés']]},
 {h:'A népszövetségi kölcsön', html:'<p>Magyarországot <b>1922. szeptember 18-án</b> felvették a <b>Népszövetségbe</b>. 1924-ben nettó <b>250 millió aranykorona</b> népszövetségi kölcsönt kapott, felhasználását népszövetségi főbiztos ellenőrizte. A kölcsön és az adóemelések stabilizálták az államháztartást.</p>',terms:[['Népszövetségi kölcsön','1924: nettó 250 millió aranykorona hitel']]},
 {h:'A jegybank és a pengő', html:'<p>1924-ben megalakult a kormánytól független <b>Magyar Nemzeti Bank</b>: garancia arra, hogy a kormány nem finanszíroz <b>fedezet nélküli pénznyomtatással</b>. Az aranyalapú <b>pengő</b> <b>1927. január 1-jén</b> került forgalomba (1 pengő = 12 500 korona).</p>',terms:[['Pengő','1927. január 1-jétől a magyar pénz; váltópénze a fillér']]},
 {h:'Ipar és mezőgazdaság', html:'<p>A <b>könnyűipart</b> és az <b>építőipart</b> fejlesztették, a gép- és villamossági ipar világszínvonalú termékeket gyártott (Ganz, Egyesült Izzó). A <b>mezőgazdaság stagnált</b>: megszűntek a felvevőpiacok, csökkentek a gabonaárak. Az 1920-as földreform korlátozott maradt, a nagybirtokrendszer fennmaradt.</p>'}],
 check:[
 {q:'Mikor került forgalomba a pengő?',o:['1927. január 1-jén','1924-ben','1920. június 4-én','1931 augusztusában'],a:0,f:'A pengő bevezetéséről 1925-ben törvény született.'},
 {q:'Miért volt fontos a független jegybank létrehozása?',o:['Garantálta, hogy a kormány nem finanszíroz pénznyomtatással, fedezet nélkül','Átvette a miniszterelnök hatáskörét','Eltörölte az adókat','Visszaállította az Osztrák–Magyar Bankot'],a:0,f:'Így megállt a korona elértéktelenedése.'},
 {q:'Mekkora összegű (nettó) népszövetségi kölcsönt kapott Magyarország 1924-ben?',o:['250 millió aranykorona','25 millió aranykorona','2,5 milliárd aranykorona','1 milliárd pengő'],a:0,f:'A kölcsön és az adóemelések stabilizálták az államháztartást.'}],
 sum:['1922. szeptember 18.: Népszövetség; 1924: nettó 250 millió aranykorona kölcsön, főbiztosi ellenőrzés.','1924: független Magyar Nemzeti Bank; 1927. január 1.: pengő.','Ipar fejlődött, a mezőgazdaság stagnált.'],
 practice:['szim','szamok','harom']},

{id:'l5', t:'Klebelsberg és a kulturális konszolidáció', per:'1920–1931',
 goals:['mit jelent a „kultúrfölény”','mit változtatott a népiskolai program','milyen szerepe volt az egyetemeknek és a külföldi magyar intézeteknek'],
 steps:[
 {h:'A kultúrfölény gondolata', html:'<p><b>Klebelsberg Kunó</b> vallás- és közoktatásügyi miniszter (1922–1931) szerint a magyarságnak <b>kulturális és tudományos teljesítményével</b> kell megmutatnia fölényét a szomszéd népekkel szemben (<b>„kultúrfölény”</b>). 1920-ban létrehozták a <b>Vitézi Rendet</b> (cím és föld katonai érdemekért).</p>',terms:[['Kultúrfölény','Klebelsberg elve'],['Vitézi Rend','Horthy 1920-ban alapította']]},
 {h:'Iskolák és nevelés', html:'<p>Az <b>1926-os népiskolai törvény</b> javította a falusi és tanyai gyerekek iskoláztatását: új iskolák és tantermek épültek. A <b>levente-mozgalom</b> a 12–21 éves fiúk számára rendszeres testedzést írt elő. Ösztöndíjak is támogatták a tanulókat.</p>',terms:[['Levente','12–21 éves fiúk testnevelési, katonai jellegű mozgalma']]},
 {h:'Egyetemek és külföldi magyar intézetek', html:'<p>A pozsonyi és a kolozsvári egyetem <b>menekült egyetemként</b> működött tovább (Pécsett, illetve Szegeden), így négy tudományegyetem volt: <b>Budapest, Debrecen, Pécs, Szeged</b>. Külföldön <b>Collegium Hungaricumot</b> alapítottak <b>Bécsben, Berlinben és Rómában</b>.</p>',terms:[['Collegium Hungaricum','külföldi magyar kulturális intézet és kollégium']]}],
 check:[
 {q:'Ki volt a vallás- és közoktatásügyi miniszter 1922 és 1931 között?',o:['Klebelsberg Kunó','Hóman Bálint','Bethlen István','Teleki Pál'],a:0,f:'Nevéhez fűződik a népiskolai program és a collegium hungaricumok alapítása.'},
 {q:'Mit jelent a „kultúrfölény” Klebelsberg elgondolásában?',o:['A magyarságnak kulturális és tudományos teljesítménnyel kell fölényét megmutatnia a szomszédokkal szemben','A katonai fölény kulturális eszközökkel való elérése','A kultúra államosítása','A külföldi kultúra tilalma'],a:0,f:'A „kultúrfölény” a trianoni sokkra adott kulturális válasz volt.'},
 {q:'Melyik városokban alapítottak Collegium Hungaricumot?',o:['Bécsben, Berlinben és Rómában','Párizsban, Londonban és Moszkvában','Prágában, Varsóban és Belgrádban','Bécsben, Párizsban és Washingtonban'],a:0,f:'Az intézetek a külföldi tanulmányokat és a magyar kultúra megismertetését szolgálták.'}],
 sum:['Klebelsberg Kunó (1922–1931): „kultúrfölény”.','1926: népiskolai törvény; levente-mozgalom.','Négy egyetem; Collegium Hungaricum Bécsben, Berlinben, Rómában.'],
 practice:['harom','forras2']},

{id:'l6', t:'Revízió és külpolitika', per:'1920–1931',
 goals:['milyen típusai voltak a revíziós elképzeléseknek','mi volt a kisantant','mikor lett Magyarország a Népszövetség tagja','mit jelentett az olasz barátság és a soproni népszavazás'],
 steps:[
 {h:'A revízió célja és típusai', html:'<p>A Bethlen-kormány külpolitikájának középpontjában a trianoni béke <b>revíziója</b> állt; Bethlen a <b>békés revíziót</b> szorgalmazta. Típusai: <b>etnikai</b>, <b>optimális</b>, <b>teljes (integrális)</b> revízió és a <b>Dunai Konföderáció</b>.</p>',terms:[['Békés revízió','a határok módosítása tárgyalások útján']]},
 {h:'Kisantant és Népszövetség', html:'<p>A magyar revízió ellen jött létre 1920–1921-ben a <b>kisantant</b> (Csehszlovákia, Románia és a Szerb–Horvát–Szlovén Királyság). A kormány <b>teljesítési politikát</b> folytatott, és <b>1922. szeptember 18-án</b> felvették Magyarországot a <b>Népszövetségbe</b>.</p>',terms:[['Kisantant','Csehszlovákia, Románia és a Szerb–Horvát–Szlovén Királyság szövetsége'],['Teljesítési politika','a békeszerződés kötelezettségeinek vállalása']]},
 {h:'Az olasz barátság és Sopron', html:'<p><b>1927. április 5-én</b> Rómában <b>Bethlen István</b> és <b>Mussolini</b> barátsági szerződést írt alá; Olaszország támogatta a magyar revíziót.</p><p><b>1921. december 14–16-án</b> Sopronban és nyolc környékbeli községben népszavazást tartottak, amelyen a szavazók mintegy 65%-a Magyarország mellett döntött. A város ezért kapta a <b>„civitas fidelissima”</b> nevet.</p>',terms:[['Soproni népszavazás','1921. december 14–16.'],['Olasz–magyar barátsági szerződés','1927. április 5., Róma']]}],
 check:[
 {q:'Kik alkották a kisantantot?',o:['Csehszlovákia, Románia és a Szerb–Horvát–Szlovén Királyság','Ausztria, Olaszország és Lengyelország','Franciaország, Anglia és Belgium','Románia, Bulgária és Görögország'],a:0,f:'A kisantant a magyar revízió ellen jött létre 1920–1921-ben.'},
 {q:'Mikor írták alá az olasz–magyar barátsági szerződést?',o:['1927. április 5-én','1921. december 14-én','1922. szeptember 18-án','1938. november 2-án'],a:0,f:'A szerződést Rómában Bethlen István és Mussolini írta alá.'},
 {q:'Mi lett az 1921-es soproni népszavazás eredménye?',o:['Sopron és környéke Magyarországon maradt','Sopron Ausztriához került','Sopron önálló állam lett','A népszavazás eredménytelen volt'],a:0,f:'A szavazók mintegy 65%-a Magyarország mellett döntött.'}],
 sum:['Cél a revízió; Bethlen a békés revízió híve.','1920–21: kisantant; 1922. szeptember 18.: a Népszövetség tagja.','1921. december 14–16.: soproni népszavazás; 1927. április 5.: olasz–magyar szerződés.'],
 practice:['kulp','forras2']},

{id:'l7', t:'A Horthy-kor társadalma', per:'1920–1940',
 goals:['milyen rétegei voltak a társadalomnak','mi jellemezte az úri középosztályt, a kispolgárságot, a parasztságot és a munkásságot','milyen szociális intézkedések születtek'],
 steps:[
 {h:'Az elit és a középosztály', html:'<p>A <b>torlódott társadalomban</b> az agrár- és a polgári társadalom egymás mellett élt. A csúcson az <b>arisztokrácia</b> állt (néhány száz család, ezer hold feletti birtokok), utána a <b>nagypolgárság</b> (Weiss, Hatvany-Deutsch, Dreher, Kornfeld, Richter család). A harmadik réteg az <b>úri (keresztény) középosztály</b>: magasabb rangú hivatalnokok, katonatisztek, orvosok, mérnökök, tanárok. Jellemzője az „N+1” lakásszabály és a cselédszoba.</p>',terms:[['Torlódott társadalom','a régi (agrár-) és az új (polgári) rétegek egymás mellett élnek'],['Úri középosztály','hivatalnokok, tisztek, értelmiségiek rétege']]},
 {h:'Kispolgárság, parasztság, munkásság', html:'<p>A <b>kispolgárság</b> (kisiparosok, kiskereskedők, kisebb hivatalnokok) tisztes szegénységben élt. A <b>parasztság</b> birtoknagyság szerint rétegződött: gazdagparasztok (50–200 hold), középparasztok (10–50 hold), kis- és törpebirtokosok (1–10 hold), valamint a <b>földnélküli agrárproletárok</b> (cselédek, napszámosok, summások, kubikosok). A <b>munkásság</b> főként a városokban élt.</p>',terms:[['Agrárproletár','földnélküli mezőgazdasági bérmunkás']]},
 {h:'Nemzetiségek és szociális intézkedések', html:'<p>A trianoni határok között <b>magyar nemzetállam</b> jött létre; legnagyobb nemzetisége a kb. félmilliós német (sváb) közösség volt. A <b>Népjóléti Minisztérium</b> és a kötelező beteg- és balesetbiztosítás mellett rokkantsági, öregségi, özvegységi és árvasági ellátás is létrejött; 1928-ban megalakult az <b>Országos Társadalombiztosító Intézet</b>.</p>',terms:[['Nemzetállam','az államban egyetlen nemzet van többségben']]}],
 check:[
 {q:'Melyik réteghez tartozott a Weiss, a Dreher vagy a Kornfeld család?',o:['A nagypolgársághoz','Az arisztokráciához','A kispolgársághoz','Az agrárproletárokhoz'],a:0,f:'A nagypolgárság tagjai gazdasági vezetők voltak, de nem arisztokraták.'},
 {q:'Mit jelentett az „N+1” szabály?',o:['A lakásban eggyel több szobának kellett lennie, mint ahányan laktak','Egy családban N+1 gyermek volt','Egy hold földre N+1 munkás jutott','Minden diák után egy pengő támogatás járt'],a:0,f:'Az úri középosztály életmódjának része volt, a cselédszobával együtt.'},
 {q:'Melyik csoportba tartoztak a summások és a kubikosok?',o:['A földnélküli agrárproletárok közé','A gazdagparasztok közé','A szakmunkások közé','Az úri középosztály közé'],a:0,f:'A földnélküli agrárproletárok sokszor nyomorban éltek.'}],
 sum:['Torlódott társadalom: arisztokrácia, nagypolgárság, úri középosztály, kispolgárság, parasztság, munkásság.','Legnagyobb nemzetiség a kb. félmilliós német (sváb).','Szociális intézkedések: Népjóléti Minisztérium, kötelező biztosítás, 1928: OTI.'],
 practice:['tars']},

{id:'l8', t:'Numerus clausus és zsidótörvények', per:'1920–1941',
 goals:['mi az antiszemitizmus és hogyan jelent meg a korszakban','mit mondott ki a numerus clausus (1920)','miben különbözik az első, a második és a harmadik zsidótörvény'],
 steps:[
 {h:'Az antiszemitizmus a Horthy-korszakban', html:'<p>A korszakban erősödött az <b>antiszemitizmus</b>, amely a zsidóságot a többségi társadalomtól elkülönülő csoportnak tekintette. A korabeli antiszemita felfogás a zsidóságot egyszerre azonosította a <b>kapitalizmussal</b> és a <b>kommunizmussal</b> (bűnbakképzés a forradalmak után). Az asszimiláció elutasítása lépett a korábbi beolvadást váró álláspont helyébe. Ez a felfogás előítéleteken alapult, nem igazolható tényeken.</p>',terms:[['Antiszemitizmus','a zsidók elleni előítélet és ellenséges megkülönböztetés'],['Asszimiláció','beolvadás a többségi társadalomba']]},
 {h:'A numerus clausus (1920)', html:'<p>1920-ban fogadták el a <b>numerus clausus</b> (zárt szám) törvényt (1920. évi XXV. tc.): az egyetemi hallgatók arányának az egyes népfajok és nemzetiségek országos arányához kellett igazodnia. A gyakorlatban ez a <b>zsidó származású hallgatók</b> kiszorítását jelentette. A törvényt <b>1928-ban módosították</b>, külföldi tiltakozásra.</p><blockquote>A hallgatók aránya lehetőleg érje el az illető népfaj vagy nemzetiség országos arányát.<cite>1920. évi XXV. törvénycikk (rövidítve, átfogalmazva)</cite></blockquote>',terms:[['Numerus clausus','zárt szám: az egyetemi felvétel korlátozása származási alapon (1920)']]},
 {h:'A zsidótörvények (1938–1941)', html:'<p>Az <b>első zsidótörvény</b> (1938. évi XV. tc., 1938. május 29.) a kamarai tagok és az értelmiségi munkakörök esetében legfeljebb <b>20%-ban</b> engedte a zsidók arányát; a „zsidó” fogalma még felekezeti volt. A <b>második zsidótörvény</b> (1939. évi IV. tc., 1939. május 5.) <b>származási alapon</b> határozta meg, ki számít zsidónak (aki maga, legalább egyik szülője vagy két nagyszülője izraelita felekezetű volt), és az arányt a kamarákban <b>6%-ra</b>, a magánvállalatoknál <b>12%-ra</b> csökkentette. A <b>harmadik törvény</b> (1941. évi XV. tc.) megtiltotta a zsidók és nem zsidók közötti házasságot.</p><blockquote>Nemzsidónak zsidóval házasságot kötni tilos.<cite>1941. évi XV. törvénycikk, 9. §</cite></blockquote>',terms:[['Zsidótörvények','1938, 1939, 1941: a zsidók jogait és megélhetését korlátozó törvények'],['Származási elv','a zsidóságot nem vallás, hanem származás alapján határozzák meg (1939-től)']]}],
 check:[
 {q:'Mikor vezették be a numerus clausust?',o:['1920-ban','1938-ban','1927-ben','1931-ben'],a:0,f:'1928-ban módosították.'},
 {q:'Hány százalékos arányt engedett az első zsidótörvény (1938)?',o:['20%','6%','12%','50%'],a:0,f:'A második törvény (1939) a kamarákban 6%-ot, a magánvállalatoknál 12%-ot engedett.'},
 {q:'Miben tért el a második zsidótörvény az elsőtől?',o:['Származási alapon határozta meg, ki zsidó, és szigorúbb arányokat írt elő','Eltörölte a korlátozásokat','Csak az egyetemekre vonatkozott','Csak a vallást vette figyelembe'],a:0,f:'Az első törvény még a vallási hovatartozásra épült.'}],
 sum:['1920: numerus clausus (1928-ban módosították).','1938. évi XV. tc.: 20%; 1939. évi IV. tc.: származási elv, 6% (kamarák) és 12% (magánvállalatok).','1941. évi XV. tc.: házassági tilalom zsidók és nem zsidók között.'],
 practice:['forras3','szamok']},

{id:'l9', t:'A válság, a jobbratolódás és a revíziós sikerek', per:'1929–1941',
 goals:['mi okozta Bethlen bukását','kik alkották a radikális jobboldalt','mi volt a győri program','hogyan jutott Magyarország területi nyereséghez 1938–1941 között'],
 steps:[
 {h:'A világválság és Bethlen bukása', html:'<p>A <b>világgazdasági válság</b> (1929–1933) súlyosan érintette a mezőgazdasági országot: csökkentek a gabonaárak, nőtt a munkanélküliség. Megerősödött a <b>radikális jobboldal</b>. <b>1931 augusztusában</b> Bethlen István lemondott; utóda <b>Károlyi Gyula</b> (1931–1932) volt. Horthy <b>1932. október 1-jén</b> <b>Gömbös Gyulát</b> nevezte ki miniszterelnökké.</p>',terms:[['Világgazdasági válság','1929-től a termelés és a kereskedelem összeomlása, tömeges munkanélküliség']]},
 {h:'A radikális jobboldal', html:'<p>A radikális jobboldal vezetője <b>Gömbös Gyula</b> volt (Fajvédő Párt); mellette a német mintára szerveződő <b>nyilasok</b> (jelképük a nyilaskereszt) rohamosztagot szerveztek. Legismertebb vezetőjük <b>Szálasi Ferenc</b>, ideológiájuk a <b>hungarizmus</b> (nacionalista, antiszemita, totalitárius).</p>',terms:[['Nyilasok','magyar nemzetiszocialista mozgalmak'],['Hungarizmus','Szálasi Ferenc ideológiája']]},
 {h:'Darányi, Imrédy, Teleki', html:'<p><b>Darányi Kálmán</b> (1936–1938) <b>1938. március 5-én</b> Győrben meghirdette a <b>győri programot</b>: egymilliárd pengőt szántak a hadsereg fejlesztésére. <b>Imrédy Béla</b> (1938–1939) idején fogadták el az első zsidótörvényt. <b>Teleki Pál</b> (1939–1941) idején jött a második zsidótörvény.</p>',terms:[['Győri program','1938. március 5.: egymilliárd pengős fegyverkezési program']]},
 {h:'A revíziós sikerek', html:'<p>Az <b>első bécsi döntéssel</b> (1938. november 2.) Magyarország visszakapta a <b>Felvidék és Kárpátalja déli, magyarlakta részét</b>. 1939 márciusában magyar csapatok vonultak be <b>Kárpátaljára</b>, 1940. augusztus 30-án a <b>második bécsi döntés</b> Észak-Erdélyt juttatta Magyarországnak, 1941 áprilisában a magyar hadsereg a Délvidék egy részét szállta meg. A sikerek a Németországhoz fűződő függés erősödésével jártak együtt.</p>',terms:[['Bécsi döntés','német–olasz döntőbíráskodás a határvitákban (1938, 1940)'],['Anschluss','Ausztria Németországhoz csatolása (1938. március 12.)']]}],
 check:[
 {q:'Mikor mondott le Bethlen István a miniszterelnökségről?',o:['1931 augusztusában','1927 januárjában','1932 októberében','1938 márciusában'],a:0,f:'A világgazdasági válság idején mondott le; utóda Károlyi Gyula lett.'},
 {q:'Mit hirdetett meg a győri program (1938. március 5.)?',o:['Egymilliárd pengős fegyverkezési programot','A földreform kiterjesztését','A pengő bevezetését','A zsidótörvények eltörlését'],a:0,f:'A programot Darányi Kálmán miniszterelnök hirdette meg Győrben.'},
 {q:'Mit juttatott Magyarországnak az első bécsi döntés (1938. november 2.)?',o:['A Felvidék és Kárpátalja déli, magyarlakta részét','Észak-Erdélyt','A Délvidéket','Burgenlandot'],a:0,f:'A döntést Németország és Olaszország hozta meg Bécsben.'}],
 sum:['1931. augusztus: Bethlen lemond; 1932. október 1.: Gömbös miniszterelnök.','A radikális jobboldal: Gömbös (Fajvédő Párt), nyilasok (Szálasi, hungarizmus).','1938. március 5.: győri program; 1938. november 2.: első bécsi döntés; 1940. augusztus 30.: második bécsi döntés.'],
 practice:['ok','ido']}
];

/* ---------- gyakorló pályák ---------- */
function mk(items,opts){return items.map(x=>({q:x[0],o:opts,a:x[1],f:x[2]}))}
const WHO=mk([
 ['Államfő 1920 és 1944 között, kormányzói címmel.',0,'Horthy Miklós.'],
 ['A Nemzeti Hadsereg fővezéreként 1919. november 16-án bevonult Budapestre.',0,'Horthy Miklós.'],
 ['Miniszterelnök 1921 és 1931 között.',1,'Bethlen István.'],
 ['Az Egységes Párt megszervezője.',1,'Bethlen István 1922-ben egyesítette a Kisgazdapártot és a KNEP-et.'],
 ['Rómában aláírta az 1927-es barátsági szerződést Mussolinival.',1,'Bethlen István.'],
 ['A szociáldemokraták vezetője, a Bethlennel kötött 1921-es paktum másik fele.',2,'Peyer Károly.'],
 ['Vallás- és közoktatásügyi miniszter 1922 és 1931 között.',3,'Klebelsberg Kunó.'],
 ['Nevéhez fűződik a „kultúrfölény” gondolata és a népiskolai program.',3,'Klebelsberg Kunó.'],
 ['A Fajvédő Párt vezetője, 1932-től haláláig miniszterelnök.',4,'Gömbös Gyula.']
].map(x=>['Kiről szól a leírás: „'+x[0]+'”?',x[1],x[2]]),['Horthy Miklós','Bethlen István','Peyer Károly','Klebelsberg Kunó','Gömbös Gyula']);

const PAKTUM=mk([
 ['Nem szerveznek tömegsztrájkokat.',0,'A szociáldemokraták vállalták.'],
 ['Nem kifogásolják az államformát.',0,'A szociáldemokraták vállalták.'],
 ['Nézeteiket csak a munkásság körében hirdetik.',0,'A szociáldemokraták vállalták.'],
 ['Nem akadályozza a párt működését.',1,'A kormány vállalta.'],
 ['Megszünteti az üldözést.',1,'A kormány vállalta.'],
 ['Szabadon engedi a politikai foglyokat.',1,'A kormány vállalta.']
].map(x=>['Ki vállalta a Bethlen–Peyer-paktumban (1921): „'+x[0]+'”?',x[1],x[2]]),['A szociáldemokraták vállalták','A kormány vállalta']);

const TARS=mk([
 ['Néhány száz család, ezer hold feletti birtokok.',0,'Az arisztokrácia.'],
 ['A Weiss, Hatvany-Deutsch, Dreher, Kornfeld és Richter család.',1,'A nagypolgárság példái.'],
 ['Magasabb rangú hivatalnokok, katonatisztek, orvosok, mérnökök, tanárok.',2,'Az úri (keresztény) középosztály.'],
 ['Az „N+1” szabály: eggyel több szoba, mint ahányan laktak, cselédszobával.',2,'Az úri középosztály életmódja.'],
 ['Kisiparosok, kiskereskedők, kisebb hivatalnokok; tisztes szegénység.',3,'A kispolgárság.'],
 ['Birtoknagyság szerint rétegződött: 50–200 hold, 10–50 hold, 1–10 hold.',4,'A parasztság.'],
 ['Cselédek, napszámosok, summások, kubikosok: földnélküli agrárproletárok.',4,'A parasztság legszegényebb rétege.']
].map(x=>['Melyik társadalmi réteghez tartozik a leírás: „'+x[0]+'”?',x[1],x[2]]),['Arisztokrácia','Nagypolgárság','Úri (keresztény) középosztály','Kispolgárság','Parasztság és munkásság']);

const KULP=mk([
 ['Csehszlovákia, Románia és a Szerb–Horvát–Szlovén Királyság szövetsége.',0,'A kisantant, 1920–1921.'],
 ['A magyar revízió és a Habsburg-restauráció ellen jött létre.',0,'A kisantant.'],
 ['Magyarországot 1922. szeptember 18-án vették fel.',1,'A Népszövetség.'],
 ['Főbiztosa ellenőrizte a kölcsön felhasználását.',1,'A Népszövetség.'],
 ['1927. április 5-én írták alá Rómában.',2,'Az olasz–magyar barátsági szerződés.'],
 ['1921. december 14–16-án Sopron és nyolc község szavazott.',3,'A soproni népszavazás.'],
 ['Ezért kapta Sopron a „civitas fidelissima” nevet.',3,'A soproni népszavazás.'],
 ['A trianoni határok módosítása; típusai: etnikai, optimális, teljes, Dunai Konföderáció.',4,'A revízió fogalma.']
].map(x=>['Melyik fogalomról szól a leírás: „'+x[0]+'”?',x[1],x[2]]),['Kisantant','Népszövetség','Olasz–magyar barátsági szerződés','Soproni népszavazás','Revízió']);

const HARQ=[
 {q:'Melyik intézkedés garantálta, hogy a kormány nem finanszíroz pénznyomtatással?',o:['A független Magyar Nemzeti Bank létrehozása','A felsőház helyreállítása','A Vitézi Rend alapítása','A numerus clausus módosítása'],a:0,f:'A független jegybank megállította a korona elértéktelenedését.'},
 {q:'Melyik politikai intézkedés biztosította a kormánypárt győzelmét vidéken?',o:['A nyílt szavazás','A titkos szavazás kiterjesztése','A nők választójoga','A felsőház megszüntetése'],a:0,f:'Vidéken nyíltan kellett szavazni.'},
 {q:'Melyik intézmények szolgálták a magyar kultúra külföldi megismertetését és az ösztöndíjakat?',o:['A Collegium Hungaricumok','A kisantant követségei','A levente-egyesületek','A Vitézi Rend'],a:0,f:'Bécsben, Berlinben és Rómában működtek.'},
 {q:'Melyik a kulturális konszolidáció eleme?',o:['Az 1926-os népiskolai törvény','A pengő bevezetése','A Bethlen–Peyer-paktum','Az Egységes Párt megalakulása'],a:0,f:'Klebelsberg iskolaépítési programja.'},
 {q:'Melyik a gazdasági konszolidáció eleme?',o:['A népszövetségi kölcsön','A felsőház helyreállítása','A levente-mozgalom','A soproni népszavazás'],a:0,f:'1924: nettó 250 millió aranykorona.'},
 {q:'Melyik a politikai konszolidáció eleme?',o:['Az Egységes Párt megalakítása','A Magyar Nemzeti Bank alapítása','A Collegium Hungaricumok alapítása','A pengő bevezetése'],a:0,f:'1922: a Kisgazdapárt és a KNEP egyesítése.'}];

const SIMQ=[
 {q:'Mi zárta le 1921 novemberében a királykérdést?',o:['A nemzetgyűlés kimondta a Habsburg-ház trónfosztását','IV. Károlyt megkoronázták','Horthy lett a király','Köztársaságot hirdettek'],a:0,f:'1921. évi XLVII. tc.'},
 {q:'Melyik lépés fékezte meg az inflációt és rendezte az államháztartást?',o:['A népszövetségi kölcsön és a független jegybank (1924)','A pengő bevezetése 1927-ben','A felsőház helyreállítása','A győri program'],a:0,f:'A kölcsön és az adóemelések stabilizálták az államháztartást.'},
 {q:'Miért volt fontos az 1922-es felvétel a Népszövetségbe?',o:['Megnyitotta az utat a nemzetközi kölcsön felé és véget vetett az elszigeteltségnek','Eltörölte a trianoni határokat','Visszaállította a Habsburg-házat','Megszüntette a jóvátételt'],a:0,f:'A kölcsönt a Népszövetség közvetítésével kapta az ország.'},
 {q:'Mi változott a törvényhozásban 1927-től?',o:['Újra kétkamarás lett az országgyűlés','Megszűnt az országgyűlés','A kormányzó vette át a törvényhozást','Általános és titkos választójog lépett életbe'],a:0,f:'Helyreállították a felsőházat.'},
 {q:'Melyik ország támogatta a magyar revíziót az 1927-es szerződéssel?',o:['Olaszország','Csehszlovákia','Románia','Jugoszlávia'],a:0,f:'Mussolini Olaszországa.'}];

const SZAMOK=[
 {q:'A 245 országgyűlési mandátumból 199 nyílt szavazású körzetben dőlt el. Hány mandátum jutott titkos szavazású körzetre?',o:['46','54','36','199'],a:0,f:'245 − 199 = 46.'},
 {q:'A mandátumok körülbelül hány százaléka dőlt el nyílt szavazású körzetben (199 a 245-ből)?',o:['Kb. 81%','Kb. 60%','Kb. 50%','Kb. 95%'],a:0,f:'199 ÷ 245 ≈ 0,81.'},
 {q:'Az első zsidótörvény 20%-os korlátja és a második zsidótörvény 6%-os kamarai korlátja között hány százalékpont a különbség?',o:['14','26','6','20'],a:0,f:'20 − 6 = 14 százalékpont. (A második törvény a magánvállalatoknál 12%-ot engedett.)'},
 {q:'Egy kamara 500 tagot számlál. Legfeljebb hány tag lehetett zsidónak minősülő az 1938-as, 20%-os korlát szerint?',o:['100','20','50','250'],a:0,f:'500 × 0,20 = 100 fő.'},
 {q:'Egy 500 tagú kamarában legfeljebb hány zsidónak minősülő tag lehetett az 1939-es, 6%-os korlát szerint?',o:['30','60','6','100'],a:0,f:'500 × 0,06 = 30 fő.'},
 {q:'1927. január 1-jén 1 pengő 12 500 koronával volt egyenértékű. Hány koronát ért 8 pengő?',o:['100 000','25 000','62 500','12 508'],a:0,f:'8 × 12 500 = 100 000 korona.'}];

const FORRAS1=[
 {src:['IV. Károly király uralkodói jogai megszűntek.','1921. évi XLVII. törvénycikk, 1. §'],q:'Mit mondott ki a törvény?',o:['Megszűntek IV. Károly uralkodói jogai (trónfosztás)','IV. Károlyt visszavezették a trónra','Horthy lemondott a kormányzóságról','A királyságot köztársaságra cserélték'],a:0,f:'1921 novemberében szüntette meg a nemzetgyűlés a Habsburg-ház uralkodói jogait.'},
 {src:['IV. Károly király uralkodói jogai megszűntek.','1921. évi XLVII. törvénycikk, 1. §'],q:'Melyik eseménysorozat után született a törvény?',o:['IV. Károly két visszatérési kísérlete után (1921)','Az őszirózsás forradalom után','A trianoni béke aláírása után','A pengő bevezetése után'],a:0,f:'A második kísérletet Budaörsnél fegyverrel állították meg.'}];
const FORRAS2=[
 {src:['A magyarság művelődési fölényét a környező keleteurópai népekkel szemben meg kell őrizni.','Klebelsberg Kunó gondolatmenete nyomán (átfogalmazva)'],q:'Melyik fogalom foglalja össze Klebelsberg kultúrpolitikájának alapgondolatát?',o:['Kultúrfölény','Teljesítési politika','Nyílt szavazás','Békés revízió'],a:0,f:'A „kultúrfölény” a trianoni veszteségre adott kulturális válasz.'},
 {src:['A magyarság művelődési fölényét a környező keleteurópai népekkel szemben meg kell őrizni.','Klebelsberg Kunó gondolatmenete nyomán (átfogalmazva)'],q:'Melyik intézkedés illeszkedik ehhez a gondolathoz?',o:['A népiskolai program és a Collegium Hungaricumok','A numerus clausus bevezetése','A győri program','A felsőház helyreállítása'],a:0,f:'Iskolaépítés, egyetemek megtartása, külföldi magyar intézetek.'},
 {src:['A Magyar Királyság és az Olasz Királyság között állandó béke és örökös barátság fog fennállani.','Az 1927. április 5-i olasz–magyar barátsági szerződés 1. cikke'],q:'Kik írták alá a szerződést Rómában?',o:['Bethlen István és Mussolini','Horthy Miklós és III. Viktor Emánuel','Gömbös Gyula és Hitler','Teleki Pál és Mussolini'],a:0,f:'A szerződés Olaszországot a magyar revízió támogatójává tette.'}];
const FORRAS3=[
 {src:['A hallgatók aránya lehetőleg érje el az illető népfaj vagy nemzetiség országos arányát.','1920. évi XXV. törvénycikk (rövidítve, átfogalmazva)'],q:'Melyik kifejezést használta a törvény a zsidók említése helyett?',o:['Népfaj és nemzetiség','Felekezet és vallás','Foglalkozás és vagyon','Lakóhely és életkor'],a:0,f:'A törvény nem nevezte meg a zsidókat, a gyakorlatban mégis őket sújtotta.'},
 {src:['Ügyvédi, mérnöki, orvosi kamarák tagjaiul a 4. § első bekezdése alá eső személyeket csak olyan arányban lehet felvenni, hogy számuk az összes tagok számának húsz százalékát ne haladja meg.','1938. évi XV. törvénycikk, 7. §'],q:'Melyik törvényről van szó?',o:['Az első zsidótörvényről','A második zsidótörvényről','A numerus claususról','A népiskolai törvényről'],a:0,f:'Az 1938. évi XV. tc. 1938. május 29-én lépett hatályba.'},
 {src:['Ügyvédi, mérnöki, orvosi kamarák tagjaiul a 4. § első bekezdése alá eső személyeket csak olyan arányban lehet felvenni, hogy számuk az összes tagok számának húsz százalékát ne haladja meg.','1938. évi XV. törvénycikk, 7. §'],q:'Hogyan változott ez az arány a kamarákban a második zsidótörvényben (1939)?',o:['6%-ra csökkent','50%-ra nőtt','Nem változott','Megszűnt'],a:0,f:'A második törvény a kamarákban 6%-ot, a magánvállalatoknál 12%-ot engedett.'},
 {src:['Nemzsidónak zsidóval házasságot kötni tilos.','1941. évi XV. törvénycikk, 9. §'],q:'Melyik törvény tartalmazza a szabályt?',o:['A harmadik zsidótörvény (1941)','Az első zsidótörvény (1938)','A numerus clausus (1920)','A második zsidótörvény (1939)'],a:0,f:'A harmadik zsidótörvény a házassági jogot módosította.'}];
const OKQ=[
 {q:'Miért ellenezte az antant és a kisantant IV. Károly visszatérését?',o:['A Habsburg-restaurációtól tartottak','Mert Károly nem volt katolikus','Mert Magyarország köztársaság akart lenni','Mert Horthy lemondott'],a:0,f:'Katonai beavatkozással fenyegetőztek.'},
 {q:'Miért volt szükség 1924-ben népszövetségi kölcsönre?',o:['A háború utáni infláció és az államháztartási hiány megfékezésére','A fegyverkezés finanszírozására','A földreform kártalanításaira','A pengő nyomdai költségeire'],a:0,f:'A kölcsön és az adóemelések stabilizálták az államháztartást.'},
 {q:'Mit eredményezett a vidéki nyílt szavazás?',o:['A kormánypárt győzelmét és az ellenzék háttérbe szorulását','A szociáldemokraták győzelmét','A választójog kiterjesztését a nőkre','A titkos szavazás bevezetését'],a:0,f:'Biztosította a kormánypárt győzelmét.'},
 {q:'Miért nem oldotta meg a szegényparasztság helyzetét az 1920-as földreform?',o:['Korlátozott földosztás volt, a nagybirtokrendszer fennmaradt','Nem osztottak földet senkinek','Csak a nagybirtokosok kaptak földet','A földeket Ausztriának adták'],a:0,f:'A földkérdés megoldatlan maradt.'},
 {q:'Miért támogatta Olaszország a magyar revíziót?',o:['Mindkét ország területi követelésekkel lépett fel Jugoszláviával szemben','Mert Magyarország Olaszországhoz csatlakozott','Mert Olaszország a Habsburgokat akarta visszahozni','Mert Magyarország megszerezte Dél-Tirolt'],a:0,f:'Ezt rögzítette az 1927-es barátsági szerződés.'},
 {q:'Mi volt a világgazdasági válság politikai hatása Magyarországon?',o:['Megerősödött a radikális jobboldal, Bethlen lemondott','Megszűnt az Egységes Párt','A szociáldemokraták átvették a hatalmat','Visszatért IV. Károly'],a:0,f:'1932-ben Gömbös Gyula lett a miniszterelnök.'},
 {q:'Mit ígértek a nyilasok a gazdasági válság megoldására?',o:['A zsidók vagyonának elvételét és szétosztását','A pengő leértékelését','A felsőház megszüntetését','A népszövetségi kölcsön visszafizetését'],a:0,f:'Programjuk antiszemita volt, a német nemzetiszocializmus mintáját követték.'}];

window.IDO=[
 {t:'Horthy Miklós bevonul Budapestre',y:'1919. november 16.'},
 {t:'Aláírják a trianoni békeszerződést',y:'1920. június 4.'},
 {t:'Bethlen István lesz a miniszterelnök',y:'1921. április 14.'},
 {t:'Magyarországot felveszik a Népszövetségbe',y:'1922. szeptember 18.'},
 {t:'Népszövetségi kölcsön, a Magyar Nemzeti Bank megalakulása',y:'1924'},
 {t:'Bevezetik a pengőt',y:'1927. január 1.'},
 {t:'Bethlen lemond, Károlyi Gyula a miniszterelnök',y:'1931. augusztus'},
 {t:'Az első zsidótörvény',y:'1938. május 29.'}];

window.TERMS=[
 ['Ellenforradalmi rendszer','Az 1918–1919-es forradalmak elutasítására épülő rendszer.'],['Fehérterror','Az ellenforradalmi különítmények erőszakos fellépése 1919–1920-ban.'],['Kormányzó','A király helyettese, államfő 1920–1944 között: Horthy Miklós.'],['Király nélküli királyság','Az államforma királyság, de a trónon nem ül uralkodó.'],['Trianon','1920. június 4.: békeszerződés; az ország területének kb. kétharmada elveszett.'],['Revízió','A trianoni béke, a határok módosítása.'],['Kisantant','Csehszlovákia, Románia és a Szerb–Horvát–Szlovén Királyság szövetsége a revízió ellen.'],['Legitimisták','A Habsburg-ház törvényes jogát hirdető irányzat.'],['Trónfosztás','1921: a Habsburg-ház uralkodói jogai megszűntek.'],['Bethlen–Peyer-paktum','1921: a kormány és a szociáldemokraták megegyezése.'],['Egységes Párt','Bethlen kormánypártja 1922-től.'],['Nyílt szavazás','Vidéken a választók nyíltan szavaztak.'],['Felsőház','1927-től ismét kétkamarás országgyűlés.'],['Népszövetség','Nemzetközi szervezet; Magyarországot 1922. szeptember 18-án vették fel.'],['Népszövetségi kölcsön','1924: nettó 250 millió aranykorona hitel.'],['Magyar Nemzeti Bank','1924-ben alapított, a kormánytól független jegybank.'],['Pengő','1927. január 1-jétől a magyar pénz.'],['Kultúrfölény','Klebelsberg Kunó elve.'],['Numerus clausus','Zárt szám: az egyetemi felvétel korlátozása (1920).'],['Úri középosztály','Hivatalnokok, tisztek, értelmiségiek „keresztény” rétege.'],['Nyilasok','Magyar nemzetiszocialista mozgalmak; vezetőjük Szálasi Ferenc.'],['Győri program','1938. március 5.: egymilliárd pengős fegyverkezési program.'],['Zsidótörvények','1938. évi XV., 1939. évi IV., 1941. évi XV. tc.'],['Első bécsi döntés','1938. november 2.: a Felvidék déli és Kárpátalja déli része Magyarországhoz került.']];

window.LEVELS={
 kicsoda:{t:'Ki volt ő?',g:'Horthy, Bethlen, Peyer, Klebelsberg, Gömbös',type:'quiz',items:WHO},
 ido:{t:'Idősor-rakó',g:'Állítsd időrendbe a fordulópontokat',type:'order',items:window.IDO},
 szamok:{t:'Számok és arányok',g:'Szavazás, aránykorlátok, pengő',type:'quiz',items:SZAMOK},
 paktum:{t:'Bethlen–Peyer-paktum',g:'Ki mit vállalt?',type:'quiz',items:PAKTUM},
 harom:{t:'A konszolidáció három síkja',g:'Politikai, gazdasági, kulturális',type:'quiz',items:HARQ},
 szim:{t:'Válságból konszolidáció',g:'Mi oldotta meg a problémákat?',type:'quiz',items:SIMQ},
 tars:{t:'Társadalmi rétegek',g:'Ki melyik réteghez tartozik?',type:'quiz',items:TARS},
 kulp:{t:'Revízió és külpolitika',g:'Kisantant, Népszövetség, Sopron',type:'quiz',items:KULP},
 forras1:{t:'Forrásnyomozó: trónfosztás',g:'Törvényszöveg elemzése',type:'quiz',items:FORRAS1},
 forras2:{t:'Forrásnyomozó: Klebelsberg és Róma',g:'Idézetek elemzése',type:'quiz',items:FORRAS2},
 forras3:{t:'Forrásnyomozó: törvények',g:'Numerus clausus, zsidótörvények',type:'quiz',items:FORRAS3},
 ok:{t:'Ok és következmény',g:'Miért történt, és mi lett belőle?',type:'quiz',items:OKQ},
 fogalom:{t:'Fogalomkártyák',g:window.TERMS.length+' kulcsfogalom',type:'flash',items:window.TERMS}
};

/* ---- kurzusregiszter: több témakör is lehet ---- */
window.COURSES=[{id:'horthy',title:'A Horthy-korszak',sub:'Történelem 11–12. · 1919–1941',period:window.PERIOD,lessons:window.LESSONS,levels:window.LEVELS,ido:window.IDO,terms:window.TERMS,finalPools:['ok','szamok','harom','szim']}];
