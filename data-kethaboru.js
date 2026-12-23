/* Témakör: A két világháború között (12. évfolyam tanmenete; OH 11. évf. V. fejezet, 17–19. lecke) – ELSŐ VÁLTOZAT; szöveg és képek: OH-TOR11TB, térképek: Történelmi atlasz (OH) */
window.COURSES=window.COURSES||[];
(function(){
const q=(t,o,f,src)=>{const x={q:t,o:o,a:0,f:f};if(src)x.src=src;return x};

const LESSONS=[
{id:'xii21',t:'A kommunista Szovjetunió',per:'1917–1939',
 goals:['mi volt a hadikommunizmus, és miért váltotta fel a NEP','hogyan jött létre a Szovjetunió','mit jelentett a tervgazdálkodás és a kollektivizálás','milyen eszközökkel tartotta fenn hatalmát a sztálini diktatúra','hogyan működött a Gulag és a személyi kultusz'],
 steps:[
 {h:'A hadikommunizmus és a NEP',html:'<p>A bolsevikok a polgárháború idején államosították az ipart és a kereskedelmet, a parasztoktól elvették terményeiket. A piaci viszonyok kizárásán alapuló rendszer a <b>hadikommunizmus</b>. A termelés összeomlott, az emberek éheztek, <b>1921 márciusában</b> Kronstadtban fellázadtak a matrózok. A lázadást a Vörös Hadsereg verte le.</p><p>Lenin a hatalom megtartása érdekében bevezette az <b>új gazdaságpolitikát (NEP)</b>: korlátozottan visszaállt a piac és a pénzforgalom, a parasztok eladhatták a beszolgáltatáson felül megmaradt terményeiket.</p>',
  terms:[['Hadikommunizmus','a piaci viszonyokat kizáró, központi termelésirányításon és elosztáson alapuló rendszer'],['NEP','új gazdaságpolitika: a piaci viszonyok korlátozott visszaállítása (1921-től)'],['Beszolgáltatás','a termények kötelező átadása az államnak']]},
 {h:'A Szovjetunió létrejötte',html:'<p>A bolsevikok a volt cári birodalom nagy részét megszerezték, és <b>1922-ben</b> létrehozták a <b>Szovjetuniót</b>. Nem lett része Finnország, a három balti állam és Lengyelország. A főváros <b>Moszkva</b> lett.</p><p>Az alkotmány elvileg biztosította a tagállamok kiválását, a valóságban a központi akarat érvényesült. A hatalmi ágak csak látszólag különültek el: egyetlen párt létezett, és ez irányította az állam minden szintjét. Ez a <b>totális diktatúra</b>.</p>',
  terms:[['Szovjetunió','az 1922-ben létrehozott, kommunista párt által irányított szövetségi állam'],['Totális diktatúra','olyan rendszer, amelyben az állam és az egyetlen párt a társadalmi élet egészét ellenőrzi']]},
 {h:'A tervgazdálkodás',html:'<p>A Szovjetunió elzárta magát a külföldi tőkétől, a technológiától és a piac ösztönző hatásától. A fejlesztést a mezőgazdaság, a könnyűipar és az életszínvonal rovására hajtották végre. Elsőbbséget kapott a <b>nehézipar</b>, mert erős hadsereget akartak.</p><p>A központ <b>ötéves terveket</b> írt elő. A túlzott célokat az üzemek sokszor csak papíron teljesítették. A túlteljesítésre a <b>sztahanovista mozgalom</b> ösztönzött (1935). Az ipar valóban gyorsan nőtt, de ennek éhezés, nyomor és félelem volt az ára.</p>',
  terms:[['Tervgazdálkodás','a központ által előírt, időarányos tervek szerint működő gazdaság'],['Ötéves terv','öt évre előírt gazdasági célkitűzések rendszere'],['Sztahanovista mozgalom','munkaverseny a terv túlteljesítéséért']]},
 {h:'A kollektivizálás',html:'<p>A parasztokat termelőszövetkezetekbe, <b>kolhozokba</b> kényszerítették: ez a <b>kollektivizálás</b>. A támadás a jómódú parasztokkal, a <b>kulákokkal</b> kezdődött: vagyonukat elkobozták, őket munkatáborba hurcolták.</p><p>Az állam akkor is exportálta a gabonát, amikor milliók éheztek. Ukrajnában a <b>holodomor</b> (éhínség) több millió, egyes becslések szerint közel hétmillió áldozatot követelt. A parasztság mint önálló tulajdonosi réteg megszűnt, sokan ipari munkássá váltak.</p>',
  terms:[['Kollektivizálás','a parasztok kényszerű bevonása termelőszövetkezetekbe'],['Kolhoz','szovjet termelőszövetkezet'],['Kulák','a jómódú paraszt megbélyegző elnevezése'],['Holodomor','az ukrajnai éhínség az 1930-as évek elején']]},
 {h:'A sztálini terror',html:'<p>Lenin halála (<b>1924</b>) után többéves hatalmi harcban <b>Sztálin</b> szerezte meg a vezetést. Vetélytársait félreállította, a társadalmat megfélemlítette.</p><p>A <b>koncepciós perekben</b> politikai célok szerint választották ki a vádlottakat, és az ítélet előre eldőlt. A tisztogatások elérték a pártot, majd <b>1937–1938-ban</b> a Vörös Hadsereg vezetőit is.</p><p>Emberek millióit zárták munkatáborokba. A táborok rendszere, a <b>Gulag</b> gazdasági célokat is szolgált: a foglyok bányákban, út- és vasútépítkezéseken dolgoztak, és tömegesen pusztultak el.</p>',
  terms:[['Koncepciós per','politikai célból, hamis vádak alapján lefolytatott per'],['Gulag','a szovjet kényszermunkatáborok rendszere'],['Tisztogatás','a megbízhatatlannak tartott párttagok és tisztségviselők eltávolítása, gyakran kivégzése']]},
 {h:'Személyi kultusz és propaganda',html:'<p>Kialakult Sztálin <b>személyi kultusza</b>: képei, szobrai elárasztották az országot, tudományos mű sem jelenhetett meg a rá való hivatkozás nélkül. A kegyvesztetteket a fényképekről is eltávolították.</p><p>Az <b>1919-ben</b> alapított <b>Komintern</b> a világforradalmat kívánta előkészíteni, később azonban a szovjet hatalmi érdekeket szolgálta. A meghívott nyugati értelmiségieknek megszépített képet mutattak az országról.</p>',
  terms:[['Személyi kultusz','a vezető túlzó, vallásos jellegű tisztelete'],['Komintern','a kommunista pártok nemzetközi szervezete (Kommunista Internacionálé, 1919)']]}],
 check:[
 q('Miért vezette be Lenin a NEP-et?',['A hatalom megtartása érdekében, az ellátás javítására','A külföldi hitelezők követelésére, a cári adósságok rendezésére','A parasztság végleges felszámolására','A világforradalom győzelme miatt'],'Az éhezés és a lázadások a bolsevik hatalmat veszélyeztették.'),
 q('Mit nevezünk kollektivizálásnak?',['A parasztok kényszerű szövetkezetbe vonását','A gyárak magánkézbe adását','A nagybirtok szétosztását a parasztok között','A munkások nyugati kivándorlását'],'A szövetkezetek neve kolhoz volt.'),
 q('Mi volt a Gulag?',['A kényszermunkatáborok rendszere','A kommunista pártok világszervezete','Az ötéves tervek hivatala','A Vörös Hadsereg vezérkara'],'A táborok gazdasági tervszámokat is teljesítettek.')],
 sum:['1921: kronstadti lázadás, a NEP bevezetése.','1922: a Szovjetunió létrejötte.','1924: Lenin halála, majd Sztálin hatalomra jutása.','Tervgazdálkodás: ötéves tervek, a nehézipar elsőbbsége.','Kollektivizálás: kolhozok, a kulákok üldözése, holodomor.','Terror: koncepciós perek, tisztogatások, Gulag, személyi kultusz.'],
 practice:[]},
{id:'xii22',t:'A Nyugat és a gazdasági világválság',per:'1919–1939',
 goals:['hogyan állt helyre az európai gazdaság a háború után','mit jelentett a megbékélés Németországgal','hogyan alakult a gyarmatok és a mandátumterületek sorsa','mi okozta az 1929-es világválságot','hogyan kezelte a válságot Roosevelt'],
 steps:[
 {h:'A gazdaság helyreállítása',html:'<p>A háborúban az európai győztesek eladósodtak, a világ pénzügyi központja Londonból <b>New Yorkba</b> került át. Németország nem tudta fizetni a jóvátételt, ezért a franciák <b>1923-ban</b> megszállták a <b>Ruhr-vidéket</b>. A németek passzív ellenállása és a költségek miatt az akció kudarcot vallott.</p><p>Az <b>1924-es Dawes-terv</b> amerikai kölcsönnel segítette a német gazdaságot. Németország így jóvátételt fizethetett a briteknek és a franciáknak, ők pedig törleszthették amerikai adósságaikat.</p>',
  terms:[['Jóvátétel','a háborúban vesztes állam által fizetett kártérítés'],['Dawes-terv','a német gazdaságot amerikai hitellel támogató terv (1924)'],['Infláció','az árszínvonal tartós emelkedése, a pénz értékvesztése']]},
 {h:'Megbékélés Németországgal',html:'<p>A <b>weimari köztársaság</b> kivédte a szélsőbal és a szélsőjobb hatalomátvételi kísérleteit. 1919 januárjában a kommunista <b>Spartacus-csoport</b> felkelését verték le.</p><p>1922-ben <b>Rapallóban</b> megegyezés született Szovjet-Oroszországgal. <b>Briand</b> francia és <b>Stresemann</b> német külügyminiszter kidolgozta a <b>locarnói szerződést (1925)</b>, amely Németországnak csak a nyugati határait garantálta. Németország <b>1926-ban</b> a Népszövetség tagja lett.</p><p>Az <b>1928-as Kellogg–Briand-paktum</b> elítélte a háborút, a <b>Young-terv</b> csökkentette a jóvátételt.</p>',
  terms:[['Weimari köztársaság','a német demokratikus állam 1919 és 1933 között'],['Locarnói szerződés','Németország nyugati határait garantáló egyezmény (1925)'],['Kellogg–Briand-paktum','a háborút a viták megoldásának eszközeként elítélő nyilatkozat (1928)']]},
 {h:'Gyarmatok és mandátumok',html:'<p>A győztesek megszerezték a volt német gyarmatokat és az Oszmán Birodalom arab területeit. Ezek elvileg a Népszövetség felügyelete alá kerültek, valójában gyarmatként kezelt <b>mandátumterületek</b> lettek. Irakban és Szíriában felkelések törtek ki.</p><p>A <b>Balfour-nyilatkozatban (1917. november 2.)</b> a brit kormány támogatta a zsidó „nemzeti otthon” létrehozását <b>Palesztinában</b>. A brit mandátum területén nőtt a zsidó bevándorlás, és állandósultak az arab–zsidó összecsapások.</p>',
  terms:[['Mandátumterület','a Népszövetség nevében, egy nagyhatalom által igazgatott terület'],['Cionizmus','a zsidó állam létrehozásáért küzdő mozgalom'],['Balfour-nyilatkozat','a palesztinai zsidó nemzeti otthont támogató brit nyilatkozat (1917)']]},
 {h:'A válság kitörése',html:'<p>Az 1920-as években az Egyesült Államok gazdasága gyorsan nőtt, a fogyasztás azonban nem tartott lépést a termeléssel: <b>túltermelés</b> alakult ki. <b>1929-ben</b> a New York-i tőzsdén pánik tört ki, a részvények elértéktelenedtek.</p><p>Ez láncreakciót indított el: bankok mentek csődbe, leállt a hitelezés, a vállalatok visszafogták a termelést, és elbocsátották a munkásokat. Csökkent a vásárlóerő, ezért tovább szűkült a piac. A válság átterjedt az iparra, a mezőgazdaságra és minden kontinensre.</p>',
  terms:[['Túltermelés','több árut állítanak elő, mint amennyit a piac fel tud venni'],['Tőzsdekrach','a részvények árfolyamának hirtelen összeomlása'],['Konjunktúra','gazdasági fellendülés']]},
 {h:'Társadalmi és politikai hatások',html:'<p>Milliók váltak <b>munkanélkülivé</b>, miközben az eladhatatlan gabonát a tengerbe szórták, vagy kávéval fűtötték a mozdonyokat. A középrétegek is bizonytalanná váltak. Megrendült a bizalom a polgári demokráciában, erősödött a szélsőjobb és a szélsőbal.</p><p>A legsúlyosabban az <b>Egyesült Államokat</b> és <b>Németországot</b> érintette. A kormányok kezdetben csökkentették a kiadásokat, és védővámokat vezettek be, ez azonban mélyítette a válságot.</p>',
  terms:[['Védővám','a hazai termelőket védő, a behozatalt drágító vám']]},
 {h:'Keynes és a New Deal',html:'<p><b>Keynes</b> brit közgazdász szerint az államnak növelnie kell a kiadásait, hogy beinduljon a termelés és a fogyasztás.</p><p><b>Franklin D. Rooseveltet</b> 1932-ben választották elnökké. Programja a <b>New Deal</b>: megmentették a bankokat, közmunkákat indítottak (utak, gátak, a Tennessee folyó szabályozása), bevezették a minimálbért és a társadalombiztosítást. A válság a <b>demokrácia megőrzésével</b> enyhült, de az igazi fellendülést a háborús hadiipar hozta. Az állami beavatkozás új modellje a <b>jóléti állam</b> felé mutatott.</p>',
  terms:[['New Deal','Roosevelt állami beavatkozásra épülő válságkezelő programja'],['Jóléti állam','olyan állam, amely széles körű szociális ellátást nyújt, és ösztönzi a fogyasztást'],['Közmunkaprogram','az állam által szervezett munkahelyteremtő beruházások']]}],
 check:[
 q('Mi volt a Dawes-terv lényege?',['Amerikai hitellel talpra állítani a német gazdaságot','A Ruhr-vidék végleges átadása a francia államnak jóvátételként','A jóvátétel azonnali eltörlése','A volt német gyarmatok visszaadása'],'Így a jóvátétel fizetése is folytatódhatott.'),
 q('Mi jellemezte az 1929-es válságot?',['Túltermelési válság volt, amely minden ágazatra kiterjedt','Áruhiány okozta, és csak az amerikai mezőgazdaságot érintette','A nyersanyaghiány okozta','Kizárólag Európában pusztított'],'A pénzpiacokról indult, majd világválsággá vált.'),
 q('Mit hirdetett Roosevelt?',['Állami beavatkozást a gazdaságba','A magántulajdon eltörlését','Az állami kiadások csökkentését','A választások felfüggesztését'],'Programjának neve: New Deal.')],
 sum:['1923: a Ruhr-vidék megszállása; 1924: Dawes-terv.','1925: Locarno; 1926: Németország a Népszövetségben; 1928: Kellogg–Briand-paktum.','Mandátumrendszer: brit és francia uralom a Közel-Keleten.','1929: New York-i tőzsdekrach, túltermelési válság.','Tömeges munkanélküliség, a szélsőségek erősödése.','1932–1933: Roosevelt és a New Deal.'],
 practice:[]},
{id:'xii23',t:'A nemzetiszocialista Németország',per:'1919–1939',
 goals:['mik voltak a nemzetiszocialista ideológia alapjai','hogyan került hatalomra Hitler','hogyan épült ki a náci totális állam','milyen külpolitikai lépések vezettek a háború felé','mit jelentett az engedmények politikája'],
 steps:[
 {h:'A nemzetiszocializmus',html:'<p>A háborúból hazatért, kilátástalan helyzetű emberek közül sokan csatlakoztak szélsőjobboldali szervezetekhez. Közülük emelkedett ki az <b>NSDAP</b>, vezetője <b>Adolf Hitler</b>. 1923-as müncheni <b>sörpuccsuk</b> megbukott; Hitler a börtönben írta a <b>Mein Kampf</b> című könyvét.</p><p>Az ideológia alapja a <b>fajelmélet</b>, amely tudományosan megalapozatlanul felsőbbrendű és alsóbbrendű népekre osztotta az embereket. Központi eleme volt az <b>antiszemitizmus</b>, a versailles-i béke felülvizsgálata és a keleti <b>élettér</b> megszerzése. A demokráciát a vezér egyszemélyi hatalmával akarták felváltani.</p>',
  terms:[['Nemzetiszocializmus','fajelméletre és vezérelvre épülő német szélsőjobboldali ideológia'],['Fajelmélet','az embereket felső- és alsóbbrendű „fajokra” osztó áltudományos nézet'],['Antiszemitizmus','zsidóellenesség'],['Élettér','a németség számára keleten megszerzendő terület a náci ideológiában']]},
 {h:'Út a hatalomig',html:'<p>A párt fegyveres osztaga, az <b>SA</b> erőszakkal félemlítette meg az ellenfeleket, a propaganda pedig a rádiót és a filmet is felhasználta.</p><p>A <b>gazdasági világválság</b> tömegeket vitt a szélsőségekhez: 1932-ben a szavazók többsége a náci vagy a kommunista pártot választotta. <b>Hindenburg</b> elnök <b>1933. január 30-án</b> kancellárrá nevezte ki Hitlert, aki így alkotmányosan, koalíciós kormány élén került hatalomra.</p>',
  terms:[['SA','rohamosztag, az NSDAP fegyveres szervezete'],['Kancellár','a német kormányfő'],['Demagógia','az érzelmekre ható, megalapozatlan ígéretekkel élő népámítás']]},
 {h:'A totális állam kiépítése',html:'<p>A <b>Reichstag felgyújtása</b> után a kommunistákat kizárták a választásokból. A nácik 1933 márciusában 43,9%-ot értek el, majd a <b>felhatalmazási törvény</b> lehetővé tette a rendeleti kormányzást. A többi pártot és a szakszervezeteket megszüntették.</p><p><b>1934-ben</b> a „hosszú kések éjszakáján” az <b>SS</b> és a <b>Gestapo</b> leszámolt az SA vezetőivel. Hindenburg halála után Hitler <b>Führer</b> és kancellár lett.</p><p>Az <b>1935-ös nürnbergi törvények</b> megfosztották jogaiktól a zsidókat. <b>1938. november 9–10-én</b> országos pogromra került sor: ez a <b>kristályéjszaka</b>.</p>',
  terms:[['Felhatalmazási törvény','a kormány számára törvényhozás nélküli kormányzást lehetővé tevő törvény (1933)'],['SS','védőosztag, a náci állam fegyveres terrorszervezete'],['Gestapo','a náci titkos államrendőrség'],['Nürnbergi törvények','a zsidókat jogaiktól megfosztó faji törvények (1935)'],['Kristályéjszaka','az 1938. november 9–10-i németországi pogrom']]},
 {h:'Gazdaság és propaganda',html:'<p>A nácik megtartották a magántulajdont, de növelték az állam irányító szerepét. Közmunkákat indítottak, autópályákat építettek, majd <b>fegyverkezni</b> kezdtek. A munkanélküliség gyorsan csökkent, az államadósság viszont egyre nőtt, amiből a háború látszott kiútnak.</p><p>A lakosságot gyermekkortól náci szervezetekbe kényszerítették, a sajtót és a művészetet a propaganda szolgálatába állították.</p>',
  terms:[['Propaganda','a tömegek tudatos politikai befolyásolása']]},
 {h:'A versailles-i rendszer felbontása',html:'<ul><li><b>1933</b>: kilépés a Népszövetségből.</li><li><b>1935</b>: hadkötelezettség bevezetése; a Saar-vidék népszavazással visszatér.</li><li><b>1936</b>: bevonulás a fegyvermentes Rajna-vidékre.</li></ul><p>A nyugati hatalmak a háború elkerülése érdekében az <b>engedmények politikáját</b> követték. A <b>stresai</b> nyilatkozat (1935) ellenére a britek flottaegyezményt kötöttek Németországgal.</p><p>Az olaszok elfoglalták <b>Abesszíniát</b>, majd <b>1936-ban</b> létrejött a <b>Berlin–Róma-tengely</b>. Németország és Japán megkötötte az <b>antikomintern paktumot</b>. A spanyol polgárháborúban (<b>1936–1939</b>) Hitler és Mussolini <b>Franco</b> tábornokot, a Szovjetunió a köztársaságiakat támogatta.</p>',
  terms:[['Engedmények politikája','a nyugati hatalmak engedékeny magatartása Hitlerrel szemben a háború elkerülésére'],['Berlin–Róma-tengely','a német–olasz szövetség (1936)'],['Antikomintern paktum','német–japán, majd olasz szerződés a Komintern ellen (1936–1937)'],['Népfront','a kommunisták, szociáldemokraták és polgári pártok összefogása a fasizmus ellen']]},
 {h:'Az Anschluss és München',html:'<p><b>1938 márciusában</b> a német csapatok bevonultak <b>Ausztriába</b> (<b>Anschluss</b>). Ezután Hitler a hárommilliós német kisebbség által lakott <b>Szudéta-vidéket</b> követelte Csehszlovákiától.</p><p><b>1938 szeptemberében</b> a <b>müncheni konferencián</b> Nagy-Britannia, Franciaország és Olaszország átengedte a területet, Csehszlovákia bevonása nélkül.</p><p><b>1939 márciusában</b> Szlovákia német támogatással függetlenné vált, Csehország pedig <b>Cseh–Morva Protektorátus</b> néven német uralom alá került. Az engedmények politikája megbukott.</p>',
  terms:[['Anschluss','Ausztria csatlakoztatása Németországhoz (1938)'],['Müncheni egyezmény','a Szudéta-vidék átengedése Németországnak (1938)'],['Protektorátus','névleg önálló, valójában idegen hatalom által irányított terület']]}],
 check:[
 q('Hogyan lett Hitler kancellár?',['Hindenburg elnök nevezte ki','A sörpuccs győzelme után','Közvetlen népszavazáson','A hadsereg államcsínyével'],'1933. január 30-án koalíciós kormány élére került.'),
 q('Mit mondtak ki a nürnbergi törvények?',['A zsidók jogfosztását','A pártok egyenlőségét','A Saar-vidék visszatérését','A jóvátétel fizetését'],'1935-ben fogadták el őket.'),
 q('Mit döntöttek el Münchenben 1938-ban?',['A Szudéta-vidék Németországhoz kerül','Ausztria megőrzi függetlenségét','A Rajna-vidék fegyvermentes marad','Lengyelország felosztását'],'Az érintett Csehszlovákiát nem vonták be a döntésbe.')],
 sum:['1923: sörpuccs; ideológia: fajelmélet, antiszemitizmus, élettér.','1933. január 30.: Hitler kancellár; felhatalmazási törvény.','1935: nürnbergi törvények; 1938. november: kristályéjszaka.','1936: Rajna-vidék, Berlin–Róma-tengely; 1936–1939: spanyol polgárháború.','1938: Anschluss, müncheni egyezmény.','1939. március: Cseh–Morva Protektorátus.'],
 practice:[]}
];

const LEVELS={
 xiiI_ido:{t:'Idősor-rakó',g:'A két világháború közötti kor',type:'order',items:[
  {t:'A Komintern megalakulása',y:'1919'},{t:'A kronstadti lázadás',y:'1921'},{t:'A Szovjetunió létrejötte',y:'1922'},{t:'A Ruhr-vidék megszállása',y:'1923'},{t:'A Dawes-terv',y:'1924'},{t:'A locarnói szerződés',y:'1925'},{t:'Németország belép a Népszövetségbe',y:'1926'},{t:'A Kellogg–Briand-paktum',y:'1928'},{t:'A New York-i tőzsdekrach',y:'1929'},{t:'Roosevelt megválasztása',y:'1932'},{t:'Hitler kancellár lesz',y:'1933'},{t:'A nürnbergi törvények',y:'1935'},{t:'Bevonulás a Rajna-vidékre',y:'1936'},{t:'Az Anschluss',y:'1938'},{t:'A Cseh–Morva Protektorátus létrejötte',y:'1939'}]},
 xiiI_kicsoda:{t:'Ki volt ő?',g:'A korszak szereplői',type:'quiz',items:[
  q('Ki vezette be a NEP-et?',['Lenin','Sztálin','Trockij','Jezsov'],'A döntést ideológiai vitákkal is igazolták.'),
  q('Kit távolítottak el egy Lenin-fotóról, miután szembekerült Sztálinnal?',['Trockijt','Sztahanovot','Visinszkijt','Gorkijt'],'A bolsevik párt második embere volt.'),
  q('Melyik bányász nevéhez kötődik a szovjet munkaverseny?',['Sztahanovéhoz','Jezsovéhoz','Visinszkijéhez','Dzerzsinszkijéhez'],'Teljesítményét valójában több ember közös munkája adta.'),
  q('Melyik két külügyminiszter hozta létre a locarnói szerződést?',['Briand és Stresemann','Kellogg és Balfour','Laval és MacDonald','Dawes és Young'],'A francia–német közeledés jelképei voltak.'),
  q('Melyik közgazdász sürgette az állami beavatkozást?',['Keynes','Dawes','Ford','Rothschild'],'A kiadások növelésével akarta élénkíteni a gazdaságot.'),
  q('Melyik elnök hirdette meg a New Dealt?',['Franklin D. Roosevelt','Theodore Roosevelt elnök','Herbert Hoover','Harry S. Truman'],'Rádióbeszédeivel közvetlenül szólt a lakossághoz.'),
  q('Melyik elnök nevezte ki Hitlert kancellárrá?',['Hindenburg','Ebert','Stresemann','Hácha'],'Halála után Hitler az elnöki hatalmat is megszerezte.'),
  q('Ki győzött a spanyol polgárháborúban?',['Franco tábornok','A köztársasági kormány','Mussolini','A nemzetközi brigádok'],'Győzelme után évtizedekig tartó diktatúra következett.')]},
 xiiI_szamok:{t:'Számok és adatok',g:'Évszámok, arányok',type:'quiz',items:[
  q('Mikor jött létre a Szovjetunió?',['1922-ben','1917-ben','1924-ben','1929-ben'],'A polgárháború győzelme után alapították.'),
  q('Mikor halt meg Lenin?',['1924-ben','1921-ben','1929-ben','1934-ben'],'Petrográdot ezután nevezték el Leningrádnak.'),
  q('Meddig kellett volna Németországnak fizetnie a Young-terv szerint?',['1988-ig','1933-ig','1945-ig','1960-ig'],'Az összeg 114 milliárd márka volt.'),
  q('Mikor tört ki a tőzsdepánik New Yorkban?',['1929-ben','1923-ban','1932-ben','1936-ban'],'Ezzel vette kezdetét a világválság.'),
  q('Hány munkanélküli volt az Egyesült Államokban 1932-ben az atlasz szerint?',['13 millió','5,5 millió','2,7 millió','1,2 millió'],'Németországban több mint 5,5 millió embert tartottak nyilván.'),
  q('Hány százalékot kapott az NSDAP 1933 márciusában?',['43,9%-ot','14,3%-ot','51,2%-ot','67,8%-ot'],'A választás a Reichstag felgyújtása után zajlott.'),
  q('Mekkora német kisebbség élt a Szudéta-vidéken?',['Hárommilliós','Háromszázezres','Egymilliós','Tízmilliós'],'Hitler erre hivatkozva követelte a területet.'),
  q('Meddig tartott a spanyol polgárháború?',['1936-tól 1939-ig','1931-től 1933-ig','1934-től 1936-ig','1938-tól 1941-ig'],'Franco felkelésével kezdődött.')]},
 xiiI_ok:{t:'Ok és következmény',g:'Miért történt, és mi lett belőle?',type:'quiz',items:[
  q('Miért kapott elsőbbséget a nehézipar a Szovjetunióban?',['Erős hadsereget akartak létrehozni','A lakosság fogyasztását kívánták növelni','A külföldi befektetők ezt követelték','A mezőgazdaság már túltermelt'],'Külső támadástól tartottak, és a világforradalmat is támogatni akarták.'),
  q('Miért volt szükség a parasztság átirányítására az iparba?',['Az új gyárak sok munkást igényeltek','A földek terméketlenné váltak','A parasztok önként kérték','A Népszövetség előírta'],'Az iparosítás külterjes szakaszban volt.'),
  q('Miért látszott a Szovjetunió válságállónak 1929 után?',['El volt zárva a világgazdaságtól','Jelentős amerikai hitelt kapott','Bevezette a szabad piacot','Gyarmatokkal rendelkezett'],'A világ nem ismerte a szovjet lakosság valós helyzetét.'),
  q('Miért mélyítették a válságot a hagyományos intézkedések?',['Tovább szűkítették a vásárlóerőt és a piacot','Túl sok új munkahelyet teremtettek','Eltörölték a vámokat','Államosították a gyárakat'],'A kiadások csökkentése és a védővámok ártottak a keresletnek.'),
  q('Miért erősödtek a szélsőséges pártok a válság idején?',['Megrendült a bizalom a demokráciában','Betiltották a mérsékelt pártokat','Emelkedett az életszínvonal','Eltörölték a választójogot'],'A szélsőségek egyszerű megoldást ígértek.'),
  q('Miért számolt le Hitler az SA vezetőivel?',['Hatalmát veszélyeztették','A köztársaság visszaállítását akarták','Kiegyeztek a Szovjetunióval','Elutasították az antiszemitizmust'],'A lépéssel a hadsereg vezetőinek támogatását is megszerezte.'),
  q('Miért engedtek a nyugati hatalmak Münchenben?',['El akarták kerülni a háborút','Szövetségesük volt Hitler','Csehszlovákia kérte a döntést','A Népszövetség kötelezte őket'],'Azt remélték, hogy ez Hitler utolsó követelése.')]},
 xiiI_szim:{t:'Döntési helyzetek',g:'Mérlegeld a helyzetet!',type:'quiz',items:[
  q('1921 tavaszán a bolsevik vezetést lázadások fenyegetik. Melyik lépés javíthatja az ellátást?',['A termények részleges piaci értékesítésének engedélyezése','A beszolgáltatás növelése és az összes piac végleges bezárása','A pénz teljes megszüntetése','A kereskedelem betiltása'],'Ez volt a NEP egyik lényeges eleme.'),
  q('1933-ban amerikai elnökként a betétesek megrohanják a bankokat. Mit teszel Roosevelt példáját követve?',['Átmeneti bankzárlatot hirdetsz','Megtiltod a munkanélküli-segélyt','Csökkented az állami beruházásokat','Bezáratod a gyárakat'],'A négynapos zárlat után csak az ellenőrzött bankok nyithattak ki.'),
  q('1936-ban francia politikus vagy. Melyik szerződésekre hivatkozva tiltakozhatsz a Rajna-vidéki bevonulás ellen?',['A versailles-i és a locarnói szerződésre','A rapallói szerződésre és a Dawes-tervre','A Balfour-nyilatkozatra','Az antikomintern paktumra'],'A terület fegyvermentes övezet volt.'),
  q('1938-ban csehszlovák diplomataként értékeled Münchent. Mi a legfőbb kifogásod?',['Országom nélkül döntöttek a területéről','A döntés túl sokáig váratott magára','A Szovjetunió kapta a területet','Németország nem írta alá az egyezményt'],'Az egyezményt Hitler, Daladier, Mussolini és Chamberlain írta alá.')]},
 xii21_par:{t:'Párosító: a Szovjetunió',g:'Mi mihez tartozik?',type:'pair',items:[
  ['Kronstadt','Matrózlázadás, 1921'],['NEP','Részleges piaci viszonyok'],['Kolhoz','Termelőszövetkezet'],['Kulák','Jómódú paraszt'],['Holodomor','Ukrajnai éhínség'],['Gulag','Munkatáborok rendszere'],['Komintern','Kommunista pártok világszervezete'],['Sztahanov','Munkaverseny']]},
 xii22_par:{t:'Párosító: a Nyugat és a válság',g:'Mi mihez tartozik?',type:'pair',items:[
  ['Rapallo','Német–szovjet-orosz szerződés'],['Locarno','A német nyugati határok garantálása'],['Dawes-terv','Amerikai hitel Németországnak'],['Balfour-nyilatkozat','Zsidó nemzeti otthon'],['Wall Street, 1929','Tőzsdepánik'],['Keynes','Az állami beavatkozás elmélete'],['New Deal','Roosevelt programja'],['Mandátum','Népszövetségi felügyelet alatti terület']]},
 xii23_par:{t:'Párosító: a náci Németország',g:'Mi mihez tartozik?',type:'pair',items:[
  ['Mein Kampf','Hitler programadó könyve'],['SA','Rohamosztag'],['Gestapo','Titkos államrendőrség'],['Führer','Vezér'],['Anschluss','Ausztria bekebelezése'],['München, 1938','A Szudéta-vidék átengedése'],['Condor Légió','Német alakulat Spanyolországban'],['Abesszínia','Olasz hódítás Afrikában']]},
 xii21_igaz:{t:'Igaz vagy hamis? A Szovjetunió',g:'Döntsd el, igaz-e az állítás',type:'tf',items:[
  ['A NEP teljesen megszüntette a piaci viszonyokat.',false,'Éppen részlegesen visszaállította őket.'],
  ['A Szovjetunióban csak egyetlen párt működhetett.',true,'A párt az állami élet minden szintjét irányította.'],
  ['A parasztok többsége önként lépett be a kolhozokba.',false,'Az önkéntesség többnyire erőszakot takart.'],
  ['A szovjet állam az éhínség idején is exportált gabonát.',true,'A bevételt az iparosításra fordították.'],
  ['A tisztogatások elkerülték a Vörös Hadsereget.',false,'1937–1938-ban a magasabb parancsnokok többségét kivégezték.'],
  ['Finnország és a balti államok nem lettek a Szovjetunió részei 1922-ben.',true,'Megőrizték függetlenségüket.']]},
 xii22_igaz:{t:'Igaz vagy hamis? A Nyugat és a válság',g:'Döntsd el, igaz-e az állítás',type:'tf',items:[
  ['A locarnói szerződés Németország keleti határait is garantálta.',false,'Csak a nyugati határokra vonatkozott.'],
  ['A mandátumterületek a gyakorlatban gyarmatként működtek.',true,'A Népszövetség ellenőrzése névleges volt.'],
  ['A világválság a tőzsdéről indult ki.',true,'Ezután terjedt át az iparra és a mezőgazdaságra.'],
  ['A válság csak a legszegényebbeket érintette.',false,'A középrétegek helyzete is romlott.'],
  ['Roosevelt felszámolta az amerikai demokráciát.',false,'A válságkezelés demokratikus keretek között zajlott.'],
  ['Keynes a kiadások visszafogását javasolta a válság idején.',false,'Az állami kiadások növelését javasolta.']]},
 xii23_igaz:{t:'Igaz vagy hamis? A náci Németország',g:'Döntsd el, igaz-e az állítás',type:'tf',items:[
  ['Hitler fegyveres puccsal szerezte meg a hatalmat 1933-ban.',false,'Alkotmányosan nevezték ki; a puccs 1923-ban megbukott.'],
  ['A felhatalmazási törvény rendeleti kormányzást tett lehetővé.',true,'Ezzel kiiktatta a törvényhozást.'],
  ['A nácik megszüntették a magántulajdont.',false,'Megtartották, de erősítették az állami irányítást.'],
  ['A Saar-vidék lakói Németország mellett szavaztak.',true,'Mintegy 477 ezren döntöttek így 1935-ben.'],
  ['Mussolini kezdettől fogva támogatta az Anschlusst.',false,'Az 1930-as évek közepén még beavatkozással fenyegetett.'],
  ['Csehszlovákia részt vett a müncheni döntés meghozatalában.',false,'A négy nagyhatalom nélküle állapodott meg.']]},
 xii21_kitolt:{t:'Lyukas szöveg: a Szovjetunió',g:'Egészítsd ki a mondatokat',type:'cloze',items:[
  {t:'A polgárháború alatt kialakult [[hadikommunizmust]] 1921-ben a [[NEP]] váltotta fel.'},
  {t:'A parasztokat [[kolhozokba]] kényszerítették, a jómódú [[kulákokat]] munkatáborba hurcolták.'},
  {t:'A gazdaságot [[ötéves]] tervek irányították, elsőbbséget a [[nehézipar]] kapott.'},
  {t:'Lenin halála után [[Sztálin]] lett az ország vezetője, akit [[személyi]] kultusz övezett.'}]},
 xii22_kitolt:{t:'Lyukas szöveg: a Nyugat és a válság',g:'Egészítsd ki a mondatokat',type:'cloze',items:[
  {t:'A franciák 1923-ban megszállták a [[Ruhr-vidéket]], hogy kikényszerítsék a [[jóvátétel]] fizetését.'},
  {t:'Az 1925-ös [[locarnói]] szerződés után Németország belépett a [[Népszövetségbe]].'},
  {t:'1929-ben a [[New York-i]] tőzsdén pánik tört ki; az ok a [[túltermelés]] volt.'},
  {t:'[[Roosevelt]] elnök programja, a [[New Deal]] közmunkákkal csökkentette a munkanélküliséget.'}]},
 xii23_kitolt:{t:'Lyukas szöveg: a náci Németország',g:'Egészítsd ki a mondatokat',type:'cloze',items:[
  {t:'Hitlert 1933. január 30-án [[Hindenburg]] elnök nevezte ki [[kancellárrá]].'},
  {t:'Az 1935-ös [[nürnbergi]] törvények a zsidókat fosztották meg jogaiktól, az 1938-as pogrom neve [[kristályéjszaka]].'},
  {t:'1938 márciusában [[Ausztriát]], szeptemberben a [[Szudéta-vidéket]] szerezte meg Németország.'},
  {t:'A német–olasz szövetség neve [[Berlin–Róma-tengely]], Japánnal az [[antikomintern]] paktum jött létre.'}]},
 xii21_csop:{t:'Melyik gazdaságpolitikára jellemző?',g:'Rendezd a jellemzőket',type:'sort',cats:['Hadikommunizmus','NEP','Sztálini tervgazdálkodás'],items:[
  ['A pénz és a piac kikapcsolása',0],['A termények elvétele a parasztoktól',0],['Kialakulása a polgárháború idején',0],['A felesleg piaci értékesítése',1],['A pénzforgalom részleges visszaállítása',1],['Lenin irányváltása 1921-ben',1],['Ötéves tervek',2],['Kolhozok szervezése',2],['Sztahanovista munkaverseny',2]]},
 xii22_csop:{t:'Melyik témához tartozik?',g:'Rendezd a fogalmakat',type:'sort',cats:['Megbékélés Németországgal','Közel-Kelet','New Deal'],items:[
  ['Locarnói szerződés',0],['Young-terv',0],['Briand és Stresemann',0],['Brit mandátum Palesztinában',1],['Balfour-nyilatkozat',1],['Fejszál iraki uralma',1],['A bankok megmentése',2],['A Tennessee szabályozása',2],['Minimálbér',2]]},
 xii23_csop:{t:'Melyik évhez kapcsolódik?',g:'Rendezd az eseményeket',type:'sort',cats:['1933','1935–1936','1938–1939'],items:[
  ['Hitler kancellári kinevezése',0],['A felhatalmazási törvény',0],['Kilépés a Népszövetségből',0],['Nürnbergi törvények',1],['Bevonulás a Rajna-vidékre',1],['Berlin–Róma-tengely',1],['Anschluss',2],['Müncheni egyezmény',2],['Cseh–Morva Protektorátus',2]]},
 xii21_forras:{t:'Forrásnyomozó: a Szovjetunió',g:'Olvasd el a forrást, és válaszolj',type:'quiz',items:[
  q('Mi ellen irányultak a követelések?',['A bolsevik egypárti hatalom gyakorlata ellen','A cári rendszer visszaállítása ellen','A német megszállás ellen','A NEP bevezetése ellen'],'A matrózok politikai és gazdasági szabadságot kértek.',['Titkos szavazással újraválasztandó szovjetek. Sajtó- és szólásszabadság. […] A paraszti földművelés és állattartás szabadsága.','A kronstadti matrózok követelései, 1921']),
  q('Mi jellemzi az ügyész beszédét?',['A vádlottakat embertelen jelzőkkel bélyegzi meg','Tárgyilagosan sorolja fel a perben szereplő bizonyítékokat','Enyhítő körülményeket említ','Felmentést kér'],'A koncepciós per a nyilvánosság megfélemlítését is szolgálta.',['Népünk egyet követel: tiporjátok el az átkozott férgeket!','Visinszkij, a Szovjetunió főügyésze']),
  q('Miért ítélték el a villamosvezetőt?',['Mert elmondta, mit látott','Mert ellopott egy teherautót','Mert nem ment be dolgozni','Mert külföldre szökött'],'A rendszer a tanúk elhallgattatására is törekedett.',['A nyomozó megkérdezte tőle, mit látott? Ő becsületesen bevallotta (darwini kiválasztás). Szovjetellenes agitáció: tíz év.','Alexander Szolzsenyicin: A Gulag szigetcsoport, 1973'])]},
 xii22_forras:{t:'Forrásnyomozó: a Nyugat és a válság',g:'Olvasd el a forrást, és válaszolj',type:'quiz',items:[
  q('Mire hatalmazta fel az alkotmány az elnököt?',['Rendkívüli helyzetben alapjogok felfüggesztésére','A köztársaság megszüntetésére és királyság kikiáltására','Új alkotmány kiadására','A választások végleges eltörlésére'],'A 48. cikk később a demokrácia felszámolását is megkönnyítette.',['E célból átmenetileg teljesen vagy részben érvényen kívül lehet helyezni [az alkotmányban megállapított] alapjogokat.','A weimari alkotmány 48. cikkéből']),
  q('Melyik határokról van szó a szövegben?',['A német–belga és a német–francia határról','A német–lengyel és a német–csehszlovák határról','A német–csehszlovák határról','Az osztrák–német határról'],'A keleti határokra nem vonatkozott garancia.',['[…] garantálják a Németország és Belgium, valamint a Németország és Franciaország közötti határokon alapuló területi status quo fenntartását […]','A locarnói szerződésből, 1925']),
  q('Mit szemléltet Keynes példázata?',['A munkahelyteremtés önmagában is élénkíti a gazdaságot','Az állam ne költsön válság idején','A bankjegyeket ki kell vonni a forgalomból','A bányászat a legfontosabb ágazat'],'A többletjövedelem növeli a keresletet.',['[…] nem lenne munkanélküliség, és a visszahatások révén a társadalom reális jövedelme és tőkevagyona is valószínűleg jelentősen nagyobb lenne.','Keynes']),
  q('Mit tart Roosevelt a legfőbb feladatnak?',['A termelés és a fogyasztás összehangolását','A termelés korlátlan növelését állami gyárakban','A termelés korlátlan növelését','A magántulajdon eltörlését'],'A túltermelési válságra adott választ.',['A mi feladatunk jelenleg nem új erőforrások feltárása és felhasználása vagy több áru termelése.','Roosevelt választási beszédéből, 1932'])]},
 xii23_forras:{t:'Forrásnyomozó: a náci Németország',g:'Olvasd el a forrást, és válaszolj',type:'quiz',items:[
  q('Mi a rendelkezés következménye?',['A zsidók elveszítik politikai jogaikat','Minden lakos szavazati jogot kap','A zsidók kötelező katonai szolgálatot teljesítenek','A hivatalnokokat választják'],'A jogfosztás származási alapon történt.',['Zsidó nem lehet birodalmi állampolgár. Nincs szavazati joga politikai ügyekben, nem lehet hivatalnok.','A nürnbergi törvényekből, 1935']),
  q('Kik állapodtak meg a szudétanémet területről?',['Négy nagyhatalom, Csehszlovákia nélkül','Németország és Csehszlovákia, közvetlen tárgyaláson','A Népszövetség tagállamai','Németország és a Szovjetunió'],'Az érintett államnak végre kellett hajtania a döntést.',['Németország, az Egyesült Királyság, Franciaország és Olaszország […] megegyezett az elcsatolás következő feltételeiben és módozataiban […].','A müncheni egyezmény, 1938. szeptember 29.']),
  q('Kit tettek felelőssé a kiürítés rendjéért?',['A csehszlovák kormányt','A német hadsereget','A brit kormányt','A Népszövetséget'],'A kiürítésnek október 10-ig kellett befejeződnie.',['[…] a csehszlovák kormány felelős azért, hogy a kiürítés a fent említett berendezések megrongálása nélkül menjen végbe.','A müncheni egyezmény, 1938. szeptember 29.'])]},

 m_fogalom:{t:'Fogalomkártyák',g:'Kulcsfogalmak',type:'flash',items:[]}
};

/* fogalomkártyák: a leckék fogalmaiból */
const TERMS=[];LESSONS.forEach(l=>l.steps.forEach(s=>(s.terms||[]).forEach(t=>TERMS.push([t[0],t[1].charAt(0).toUpperCase()+t[1].slice(1)+'.']))));

/* ---- képek ---- */
const I=(f,cap)=>({src:'img/'+f+'.webp',cap:cap});
const IMG=(l,s,a)=>{LESSONS[l].steps[s].imgs=a};
LESSONS[0].cover='img/xii21_kronstadt.webp';
IMG(0,0,[I('xii21_hadikom','A hadikommunizmus vázlata'),I('xii21_kronstadt','Plakát a kronstadti matrózlázadásról: „Kronstadt igazsága”'),I('xii21_nep','A NEP okai és következményei')]);
IMG(0,1,[I('xii21_allam','A Szovjetunió államszervezete'),I('xii21_celok','A bolsevikok céljai, lehetőségei és módszerei')]);
IMG(0,2,[I('xii21_ipar','A szovjet ipar alakulása, 1913–1937'),I('xii21_t26','Szovjet T–26-os páncélos'),I('xii21_sztahanov','Sztahanov szovjet bányász')]);
IMG(0,3,[I('xii21_gabona','A parasztoktól elvett gabona elszállítása Ukrajnában'),I('xii21_ehseg','Gyerekek az ukrajnai éhínség idején'),I('xii21_holodomor','Népességcsökkenés a holodomor következtében, 1929–1933')]);
IMG(0,4,[I('xii21_lenin','Sztálin és Lenin'),I('xii21_csatorna','Kényszermunkások építik a fehér-tengeri csatornát'),I('xii21_gulag','A Gulag-táborok területi elhelyezkedése'),I('xii21_gulagszam','A Gulag-táborokban fogva tartottak létszáma')]);
IMG(0,5,[I('xii21_kultusz1','Sztálint dicsőítő plakát'),I('xii21_kultusz2','Sztálin munkások között egy propagandaplakáton'),I('xii21_kultusz3','Sztálin-ábrázolás a személyi kultusz idejéből'),I('xii21_jezsov','Sztálin és Jezsov; a kivégzett belügyi népbiztost később eltávolították a képről'),I('xii21_trockij','Lenin beszédet mond; Trockij a második változatról eltűnt'),I('xii21_komintern','A Kommunista Internacionálé plakátja')]);
LESSONS[1].cover='img/xii22_tozsde.webp';
IMG(1,0,[I('xii22_dawes','A Dawes-terv vázlata'),I('xii22_termeles','A nagyhatalmak ipari termelése, 1913–1925'),I('xii22_reszarany','Részesedés a világ ipari termeléséből, 1913–1938')]);
IMG(1,1,[I('xii22_briand','Briand (balra) és Stresemann (jobbra)'),I('xii22_jovatetel','A német jóvátétel alakulása'),I('xii22_karik','A német jóvátétel egy német karikaturista szemével')]);
IMG(1,2,[I('a_58a','Gyarmatok és mandátumterületek az 1920-as években (Történelmi atlasz, 58a)'),I('xii22_gyarmat','A gyarmatosítás utolsó hulláma'),I('xii22_mandatum','A palesztinai brit mandátum'),I('xii22_weizmann','Háim Weizmann és Fejszál emír találkozója')]);
IMG(1,3,[I('xii22_tozsde','A New York-i tőzsde az 1929-es pánik napjaiban'),I('xii22_dowjones','A Dow Jones-index, 1928–1930'),I('xii22_ordogi','A válság okai és „ördögi köre”'),I('xii22_kiterj','A válság kiterjedése')]);
IMG(1,4,[I('a_58b','A nagy gazdasági világválság, 1929–1933 (Történelmi atlasz, 58b)'),I('xii22_iparindex','Az ipari termelés indexe a válság idején'),I('xii22_munkanelk','A munkanélküliség alakulása néhány országban'),I('xii22_kave','Kávéval fűtött mozdony'),I('xii22_ford','Henry Ford és fia az első kocsival és a tízmilliomodik T-modellel'),I('xii22_auto100','100 dollárért eladó autó New Yorkban')]);
IMG(1,5,[I('xii22_keynes','Keynes elméletének vázlata'),I('xii22_gat','A Columbia folyó gátja')]);
LESSONS[2].cover='img/xii23_reichstag.webp';
IMG(2,0,[I('xii23_epit','Náci választási plakát, 1932: „Építünk!”')]);
IMG(2,1,[I('xii23_sa','Az SA utcai felvonulása'),I('xii23_remeny','Náci választási plakát, 1932: „Utolsó reményünk: Hitler”'),I('xii23_partok','A német pártok erőviszonyai, 1919–1933'),I('xii23_okok','A nácik hatalomra kerülésének okai')]);
IMG(2,2,[I('xii23_reichstag','Ég a Reichstag, 1933'),I('xii23_sa1934','Az SA tagjai Berlinben, 1934. június 30.'),I('xii23_zsinagoga','Egy berlini zsinagóga a kristályéjszaka után'),I('xii23_diktatura','A totális diktatúrák jellemzői')]);
IMG(2,3,[I('xii23_munkanelk','A munkanélküliség Németországban, 1929–1937'),I('xii23_vw','A népautó, a Volkswagen'),I('xii23_hadikiad','A nagyhatalmak nemzeti jövedelmei és hadikiadásai')]);
IMG(2,4,[I('xii23_eloretores','A náci előretörés 1933–1935 között'),I('xii23_saar','A Saar-vidéki szavazás eredménye, 1935'),I('xii23_olasz','Az olasz külpolitika a harmincas években'),I('xii23_spanyol','A spanyol polgárháború'),I('xii23_guernica','Guernica a német bombázás után')]);
IMG(2,5,[I('a_60c','A náci Németország területi terjeszkedése, 1935–1942 (Történelmi atlasz, 60c)'),I('xii23_terkep38','Németország előretörése 1937–1938-ban'),I('xii23_csszk','Csehszlovákia felbomlása')]);

/* ---- képfelismerés ---- */
const QI=(t,o,f,img)=>Object.assign(q(t,o,f),{img:'img/'+img+'.webp'});
LEVELS.xii21_kep={t:'Kép- és ábraelemzés: a Szovjetunió',g:'Válaszolj a képek alapján',type:'quiz',items:[
 QI('Melyik eseményhez kapcsolódik a plakát?',['A kronstadti matrózlázadáshoz','A téli palota ostromához','A Komintern alapításához','A Szovjetunió létrejöttéhez'],'Felirata: „Kronstadt igazsága”.','xii21_kronstadt'),
 QI('Ki volt a képen látható bányász?',['Sztahanov','Trockij','Jezsov','Visinszkij'],'Nevéhez a munkaverseny-mozgalom kötődik.','xii21_sztahanov'),
 QI('Kit távolítottak el a második képről?',['Jezsovot','Trockijt','Lenint','Sztahanovot'],'A belügyi népbiztos kegyvesztett lett, és kivégezték.','xii21_jezsov'),
 QI('Melyik termelési ág nőtt a leggyorsabban a grafikon szerint?',['A termelési eszközök gyártása','A fogyasztási eszközök gyártása','A mezőgazdaság','A kereskedelem'],'A nehézipar elsőbbséget kapott a könnyűiparral szemben.','xii21_ipar'),
 QI('Kik építették a képen látható csatornát?',['Kényszermunkások','Önkéntes sztahanovisták','Amerikai vállalkozók','Hadifogoly németek'],'A fehér-tengeri csatornán a Gulag foglyai dolgoztak.','xii21_csatorna'),
 QI('Mire példa a plakát?',['A személyi kultuszra','A NEP népszerűsítésére','A cári uralom dicséretére','A kollektivizálás bírálatára'],'Sztálint a nép vezéreként ábrázolja.','xii21_kultusz1'),
 QI('Melyik területet sújtotta leginkább az éhínség?',['Ukrajnát','A Baltikumot','Szibériát','Moszkva környékét'],'A legsötétebb szín 25% feletti népességcsökkenést jelöl.','xii21_holodomor')]};
LEVELS.xii22_kep={t:'Kép- és ábraelemzés: a Nyugat és a válság',g:'Válaszolj a képek alapján',type:'quiz',items:[
 QI('Melyik két politikus látható a képen?',['Briand és Stresemann','Dawes és Young','Laval és MacDonald','Roosevelt és Keynes'],'A francia–német közeledés kezdeményezői voltak.','xii22_briand'),
 QI('Hol készült a kép 1929-ben?',['A New York-i tőzsdénél','A londoni tőzsdénél','A berlini Reichstagnál','A genfi Népszövetségnél'],'A tömeg a tőzsdepánik hírére gyűlt össze.','xii22_tozsde'),
 QI('Miért fűtöttek kávéval mozdonyt?',['Nem lehetett eladni a felesleget','Hiány volt fából és szénből a háború miatt','A kávé olcsóbb és jobb tüzelő volt a szénnél','A környezetet akarták védeni'],'A túltermelési válság jelképes képe.','xii22_kave'),
 QI('Miért kínálták olcsón az autót?',['Tulajdonosa készpénzhez akart jutni a válság miatt','Hibás volt a motorja, és javítása többe került volna','Betiltották az autózást','Új modell jelent meg'],'Az 1000 dollárt érő autó 100 dollárért sem kelt el.','xii22_auto100'),
 QI('Melyik országban volt a legmagasabb a munkanélküliség 1932-ben?',['Németországban','Nagy-Britanniában','Franciaországban','Magyarországon'],'A csúcsponton 30% körüli volt az arány.','xii22_munkanelk'),
 QI('Melyik nagyhatalom ipari termelése zuhant a legmélyebbre 1920-ra?',['Oroszországé','Az Egyesült Államoké','Nagy-Britanniáé','Franciaországé'],'A polgárháború és a hadikommunizmus következménye volt.','xii22_termeles'),
 QI('Kivel találkozott Fejszál emír a képen?',['Háim Weizmannal','Lord Balfourral','Reza kánnal','Walter Rothschilddal'],'A cionista vezető gesztusként arab viseletet öltött.','xii22_weizmann')]};
LEVELS.xii23_kep={t:'Kép- és ábraelemzés: a náci Németország',g:'Válaszolj a képek alapján',type:'quiz',items:[
 QI('Melyik épület ég a képen?',['A Reichstag','A bécsi parlament','A müncheni városháza','Egy berlini zsinagóga'],'Az eseményt a kommunisták kizárására használták fel.','xii23_reichstag'),
 QI('Melyik helyzetre épít az 1932-es plakát?',['A válság okozta kilátástalanságra','A háborús győzelem örömére','A gazdasági fellendülésre','A gyarmatok megszerzésére'],'Felirata: „Utolsó reményünk: Hitler”.','xii23_remeny'),
 QI('Melyik esemény után készült a kép?',['A kristályéjszaka után','A Reichstag felgyújtása után','A sörpuccs után','Guernica bombázása után'],'Országszerte zsinagógákat és üzleteket romboltak le.','xii23_zsinagoga'),
 QI('Hogyan alakult a német munkanélküliség 1932 után?',['Gyorsan csökkent','Tovább emelkedett','Változatlan maradt','Hullámzott'],'Közmunkák és fegyverkezés állt a háttérben.','xii23_munkanelk'),
 QI('Melyik város romjai láthatók?',['Guernicáé','Madridé','Prágáé','Varsóé'],'A baszk várost német repülők bombázták.','xii23_guernica'),
 QI('Hogyan döntött a Saar-vidék lakossága?',['Németországhoz kíván tartozni','Franciaországhoz kíván tartozni','A Népszövetséghez kíván tartozni','Önálló állam kíván lenni'],'Mintegy 477 ezren szavaztak így.','xii23_saar'),
 QI('Melyik ország fordította nemzeti jövedelmének legnagyobb hányadát hadikiadásra?',['Japán','Németország','Az Egyesült Államok','Nagy-Britannia'],'28%-ot, míg az Egyesült Államok csak 1,5%-ot.','xii23_hadikiad')]};

/* ---- térkép ---- */
LEVELS.xii21_terkep={t:'Térkép: a Gulag világa',g:'Koppints a megnevezett városra',type:'map',map:{img:'img/xii21_gulag.webp',W:1300,H:779,pts:{'Leningrád':[272,212],'Moszkva':[257,295],'Sztálingrád':[215,421],'Vorkuta':[536,290],'Norilszk':[685,307],'Magadan':[1123,321],'Karaganda':[452,547],'Vlagyivosztok':[1123,637]}},items:[
 {n:'Leningrád',f:'A volt főváros, Petrográd neve 1924-től.'},
 {n:'Moszkva',f:'A Szovjetunió fővárosa.'},
 {n:'Sztálingrád',f:'A Volga menti iparváros, amelyet Sztálinról neveztek el.'},
 {n:'Vorkuta',f:'A sarkvidéki szénbányáknál kényszermunkások dolgoztak.'},
 {n:'Norilszk',f:'Sarkvidéki bányászati központ, a Gulag egyik táborközpontja.'},
 {n:'Magadan',f:'A hírhedt Kolima-vidék táborainak kikötője.'},
 {n:'Karaganda',f:'Kazahsztáni táborközpont és bányavidék.'},
 {n:'Vlagyivosztok',f:'A Szovjetunió csendes-óceáni kikötője.'}]};
LEVELS.xii22_terkep={t:'Térkép: gyarmatok és mandátumok',g:'Koppints a megnevezett területre',type:'map',map:{img:'img/a_58a.webp',W:1300,H:801,pts:{'India':[906,356],'Irak':[742,306],'Belga Kongó':[657,503],'Líbia':[630,335],'Indokína':[1058,394],'Francia Nyugat-Afrika':[541,394],'Ausztrália':[1149,628],'Kanada':[210,164]}},items:[
 {n:'India',f:'A brit birodalom legnépesebb gyarmata.'},
 {n:'Irak',f:'Brit mandátumterület, élére Fejszál került.'},
 {n:'Belga Kongó',f:'Belgium közép-afrikai gyarmata.'},
 {n:'Líbia',f:'Olaszország észak-afrikai gyarmata.'},
 {n:'Indokína',f:'Franciaország délkelet-ázsiai gyarmata.'},
 {n:'Francia Nyugat-Afrika',f:'Franciaország kiterjedt afrikai birtoka.'},
 {n:'Ausztrália',f:'A Brit Nemzetközösség tagja.'},
 {n:'Kanada',f:'A Brit Nemzetközösség észak-amerikai tagja.'}]};
LEVELS.xiiI_terkep={t:'Térkép: a gazdasági világválság',g:'Koppints a megnevezett helyre',type:'map',map:{img:'img/a_58b.webp',W:1300,H:832,pts:{'New York':[1182,190],'London':[310,310],'Berlin':[555,319],'Párizs':[336,399],'Budapest':[655,458],'Róma':[516,630],'Szovjetunió':[1011,311]}},items:[
 {n:'New York',f:'Tőzsdéjén kezdődött a válság 1929-ben.'},
 {n:'London',f:'A világ pénzügyi központja volt az első világháborúig.'},
 {n:'Berlin',f:'Németországban több mint 5,5 millió munkanélküli volt 1932-ben.'},
 {n:'Párizs',f:'Franciaországban viszonylag alacsony maradt a munkanélküliség.'},
 {n:'Budapest',f:'Magyarországon mintegy 180 ezer munkanélkülit jelöl a térkép.'},
 {n:'Róma',f:'Olaszországban 1,1 millióan voltak munka nélkül.'},
 {n:'Szovjetunió',f:'Ipari termelése nőtt, mert elzárkózott a világgazdaságtól.'}]};
LEVELS.xii23_terkep={t:'Térkép: a náci terjeszkedés',g:'Koppints a megnevezett területre',type:'map',map:{img:'img/a_60c.webp',W:1300,H:858,pts:{'Saar-vidék':[196,545],'Rajna-vidék':[168,425],'Ausztria':[538,734],'Szudéta-vidék':[508,468],'Cseh–Morva Protektorátus':[594,541],'Memel-vidék':[918,34],'München':[410,664]}},items:[
 {n:'Saar-vidék',f:'1935-ben népszavazással tért vissza Németországhoz.'},
 {n:'Rajna-vidék',f:'A fegyvermentes övezetbe 1936-ban vonultak be a német csapatok.'},
 {n:'Ausztria',f:'1938 márciusában történt meg az Anschluss.'},
 {n:'Szudéta-vidék',f:'A müncheni egyezménnyel került Németországhoz 1938-ban.'},
 {n:'Cseh–Morva Protektorátus',f:'1939 márciusában jött létre a megszállt Csehországból.'},
 {n:'Memel-vidék',f:'Németország 1939-ben szerezte meg Litvániától.'},
 {n:'München',f:'Az 1938. szeptemberi konferencia helyszíne.'}]};
LEVELS.xiiI_terkepolv={t:'Térkép- és ábraolvasás',g:'Válaszolj a térképek és ábrák alapján',type:'quiz',items:[
 QI('Melyik országban nőtt az ipari termelés a válság idején?',['A Szovjetunióban','Németországban','Franciaországban','Lengyelországban'],'A térkép kb. 180%-os értéket jelöl.','a_58b'),
 QI('Hány munkanélküli volt Németországban 1932-ben?',['5 575 000','2 745 000','1 000 000','880 000'],'Az oszlop színe 20% feletti arányt jelez.','a_58b'),
 QI('Melyik állam birtokolta Holland Indiát?',['Hollandia','Nagy-Britannia','Portugália','Japán'],'A mai Indonézia területe.','a_58a'),
 QI('Kinek a mandátuma volt Szíria és Libanon?',['Franciaországé','Nagy-Britanniáé','Olaszországé','Németországé'],'Palesztina és Irak brit igazgatás alá tartozott.','xii22_mandatum'),
 QI('Mikor vált függetlenné Szlovákia a térkép szerint?',['1939. március 14-én','1938. szeptember 30-án','1938. november 2-án','1938. március 12-én'],'Másnap a németek bevonultak Csehországba.','xii23_csszk'),
 QI('Melyik terület került 1938-ban Németországhoz?',['Ausztria','A Saar-vidék','A Memel-vidék','Elzász'],'A Saar-vidék 1935-ben, a Memel-vidék 1939-ben, Elzász 1940-ben került oda.','a_60c'),
 QI('Honnan indult Franco támadása a térkép szerint?',['Marokkóból','Portugáliából','Franciaországból','Katalóniából'],'A csapatok a Gibraltári-szoroson keltek át.','xii23_spanyol')]};

LESSONS[0].practice=['xii21_par','xii21_kep','xii21_terkep','xii21_igaz','xii21_kitolt','xii21_csop','xii21_forras'];
LESSONS[1].practice=['xii22_par','xii22_kep','xii22_terkep','xiiI_terkep','xii22_igaz','xii22_kitolt','xii22_csop','xii22_forras'];
LESSONS[2].practice=['xii23_par','xii23_kep','xii23_terkep','xii23_igaz','xii23_kitolt','xii23_csop','xii23_forras','xiiI_kicsoda','xiiI_ido','xiiI_szamok','xiiI_ok','xiiI_szim','xiiI_terkepolv'];

LEVELS.m_fogalom.items=TERMS;
window.COURSES.push({id:'kethaboru',grade:12,title:'A két világháború között',sub:'Történelem 12. · Szovjetunió, gazdasági világválság, náci Németország',period:{title:'A két világháború közötti korszak',sub:'12. évfolyam · 1919–1939'},lessons:LESSONS,levels:LEVELS,ido:LEVELS.xiiI_ido.items,terms:TERMS,finalPools:['xiiI_ok','xiiI_kicsoda','xiiI_szamok']});
})();
