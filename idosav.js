/* A leckék időszaka (kezdő és záró év) az idősávokhoz, valamint a képek kivágása.
   Kr. e. évszám: negatív. Hónapra pontos időszak: ho(év, kezdő hónap) és hv(év, záró hónap). A null jelentése: napjaink.
   A „század”, „évezred” jellegű megjelöléseket kerek évszámokra fordítottuk; ezek csak a sáv rajzolásához kellenek,
   a tanuló a lecke eredeti, szöveges időszakát olvassa. */
(function(){
const ho=(e,h)=>e+(h-1)/12,hv=(e,h)=>e+h/12;
window.EVEK={
 o1:[-3000,500],o2:[-7000,-300],o3:[-800,-1],o4:[-800,600],
 b1:[-3100,-1500],b2:[-700,-400],b3:[-510,14],b4:[100,962],
 m1:[-2000,200],m2:[1,1000],m3:[600,800],
 k1:[200,1500],k2:[300,1500],k3:[700,1500],k4:[1000,1500],
 v1:[-1000,1000],v2:[970,1083],v3:[1038,1196],v4:[1205,1285],
 w1:[1301,1382],w2:[1382,1456],w3:[1458,1490],w4:[1000,1500],
 e1:[1814,1850],e2:[1780,1850],e3:[1850,1914],
 r1:[1825,1848],r2:[1825,1840],r3:[1840,1848],
 s1:[ho(1848,2),hv(1848,8)],s2:[ho(1848,9),hv(1849,3)],s3:[ho(1849,2),hv(1849,10)],
 n1:[1851,1870],n2:[1834,1871],n3:[1850,1900],n4:[1873,1883],n5:[1854,1905],n6:[1867,1914],n7:[1890,1907],n8:[1824,1907],n9:[1890,1910],
 d1:[1849,1859],d2:[1849,1865],d3:[1865,1867],d4:[1849,1914],d5:[1867,1914],d6:[1867,1914],d7:[1867,1914],
 h1:[1904,1914],h2:[1914,1918],h3:[1914,1918],h4:[1919,1922],h5:[1914,1918],h6:[1918,1919],h7:[1919,1920],h8:[1920,1921],
 xii21:[1917,1939],xii22:[1919,1939],xii23:[1919,1939],
 xii24:[1920,1931],xii25:[1920,1938],xii26:[1929,1939],
 xii27:[1939,1941],xii28:[1942,1945],xii29:[1939,1944],xii30:[1933,1945],xii31:[1944,1945],xii32:[1939,1946],
 xii33:[1944,1961],xii34:[1945,1962],xii35:[1945,1965],
 xii1:[1944,1947],xii2:[1947,1949],xii3:[1949,1955],
 xii4:[ho(1956,2),hv(1956,10)],xii5:[ho(1956,10),hv(1956,11)],
 xii6:[1956,1979],xii7:[1956,1983],
 xii8:[1962,1975],xii9:[1967,1989],xii10:[1989,1999],
 xii11:[1970,1989],xii12:[1990,1998],xii13:[1987,2000],
 xii14:[1990,null],xii15:[1990,null],
 xii16:[1998,null],xii17:[2012,null],xii18:[1951,null],
 xii19:[1920,null],xii20:[1920,null]};
/* négyzetes leckeképek kivágása (vízszintes és függőleges hely); ami nincs itt, középre igazodik */
window.FOKUSZ={o1:'50% 40%',b1:'50% 15%',b3:'50% 0%',b4:'58% 50%',m2:'50% 0%',k2:'20% 0%',k3:'80% 50%',v1:'85% 50%',v2:'50% 0%',v3:'50% 25%',
 w2:'50% 0%',w3:'50% 20%',r2:'50% 3%',s1:'50% 40%',s2:'75% 50%',n5:'50% 0%',n6:'50% 0%',n7:'65% 50%',d1:'50% 3%',d3:'75% 50%',d5:'50% 10%',
 e3:'60% 50%',h1:'50% 45%',h7:'15% 50%',xii3:'50% 15%',xii6:'85% 50%',xii8:'50% 55%',xii9:'20% 50%',xii12:'50% 25%',xii17:'50% 85%',xii19:'72% 50%',
 xii21:'50% 15%',xii23:'50% 15%',xii24:'50% 15%',xii26:'50% 60%',xii31:'20% 50%',xii33:'50% 30%',xii35:'60% 50%'};
/* témakörök fejléce: melyik lecke borítóképe, és mekkora magasságban vágjuk ki */
window.FEJLEC={okor:['o4','50% 40%'],allamok:['b2','50% 25%'],monoteista:['m3','50% 55%'],kozepkor:['k4','50% 50%'],arpadkor:['v1','50% 45%'],fenykor:['w4','50% 40%'],
 iparosodas:['e1','50% 65%'],reformkor:['r3','50% 40%'],szabadsagharc:['s3','50% 35%'],nemzetallamok:['n2','50% 55%'],dualizmus:['d7','50% 60%'],nagyhaboru:['h5','50% 45%'],
 kethaboru:['xii22','50% 65%'],horthykor:['xii25','50% 50%'],vilaghaboru2:['xii28','50% 55%'],hideghaboru:['xii34','50% 20%'],szovjetizalas:['xii2','50% 35%'],
 forradalom56:['xii5','50% 25%'],kadarkor:['xii7','50% 60%'],ketpolus:['xii10','50% 65%'],rendszervaltas:['xii11','50% 40%'],globalis:['xii14','50% 65%'],
 magyar21:['xii18','50% 55%'],magyarsag:['xii19','50% 60%']};
})();
