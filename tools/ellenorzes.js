/* Tartalomellenőrző. Futtatás a tároló gyökerében: node tools/ellenorzes.js
   Frissíti a kepmeret.js fájlt, és hibakóddal lép ki, ha hibát talál. */
const fs=require('fs'),vm=require('vm');
const html=fs.readFileSync('index.html','utf8'),ctx={window:{}};vm.createContext(ctx);
[...html.matchAll(/<script src="((?:data-|essze|idosav)[^"]+)"/g)].forEach(m=>vm.runInContext(fs.readFileSync(m[1],'utf8'),ctx));
const CS=ctx.window.COURSES,E=ctx.window.ESSZE,hiba=[],ids={},mb={};let mcq=0,hosszu=0,db=0;
const sw=fs.readFileSync('sw.js','utf8');
[...html.matchAll(/<script src="([^"]+)"/g)].forEach(m=>{if(!sw.includes("'"+m[1]+"'"))hiba.push('Hiányzik az sw.js listájából: '+m[1])});
for(const c of CS){
 if(!html.includes(c.id+":'#"))hiba.push('Nincs témakörszín a KOR táblában: '+c.id);
 const q=(hol,x)=>{db++;if(!x.o||!(x.a in x.o))return hiba.push('Hibás megoldás: '+hol+' – '+x.q);if(new Set(x.o).size<x.o.length)hiba.push('Ismétlődő válasz: '+hol+' – '+x.q);if(x.o.length<3)return;mcq++;if(x.o.every((s,i)=>i===x.a||s.length<x.o[x.a].length))hosszu++};
 for(const l of c.lessons){if(ids[l.id])hiba.push('Ismétlődő leckeazonosító: '+l.id);ids[l.id]=1;if(!E[l.id])hiba.push('Nincs esszéfeladat: '+l.id);
  /* az idősáv évei egyezzenek a lecke szövegesen megadott időszakával */
  const ev=ctx.window.EVEK[l.id],n=[...l.per.matchAll(/\b(\d{3,4})(?![\d-]|\. évezred)/g)].map(m=>+m[1]).filter(x=>x>99);
  if(!ev)hiba.push('Nincs időszak az idosav.js fájlban: '+l.id);
  else{const v=ev[1]===null?9999:ev[1];if(!(ev[0]<v))hiba.push('Hibás időszak: '+l.id);n.forEach(y=>{const k=/Kr\. e\. ?$/.test(l.per.slice(0,l.per.indexOf(y)))?-y:y;if(k<Math.floor(ev[0])||k>Math.ceil(v))hiba.push('Az idősáv nem fedi a lecke időszakát: '+l.id+' – '+y)})}
  l.practice.forEach(p=>{if(!c.levels[p])hiba.push('Nincs ilyen pálya: '+c.id+'/'+p)});l.check.forEach(x=>q(c.id+'/'+l.id,x))}
 for(const [k,v] of Object.entries(c.levels)){const hol=c.id+'/'+k;
  if(v.type==='quiz')v.items.forEach(x=>q(hol,x));
  if(v.type==='cloze')v.items.forEach(x=>{const a=[...x.t.matchAll(/\[\[(.+?)\]\]/g)].map(m=>m[1]);if(a.length+(x.x||[]).length<2)hiba.push('Egyetlen szó a szókészletben: '+hol+' – '+x.t);if((x.x||[]).some(w=>a.includes(w)))hiba.push('Az elterelő szó azonos a megoldással: '+hol+' – '+x.t)});
  if(v.type==='map')v.items.forEach(x=>{const p=v.map.pts[x.n];if(!p||p[0]<0||p[1]<0||p[0]>v.map.W||p[1]>v.map.H)hiba.push('Hibás térképpont: '+hol+' – '+x.n)})}
 const F=ctx.window.FEJLEC[c.id];if(!F||!c.lessons.some(l=>l.id===F[0]))hiba.push('Nincs fejléckép az idosav.js fájlban: '+c.id);
 const kep=[...new Set(JSON.stringify([c.lessons,c.levels]).match(/img\/[^"\\]+\.(?:webp|png|jpe?g|svg)/g)||[])];
 let b=0;kep.forEach(f=>{if(fs.existsSync(f))b+=fs.statSync(f).size;else hiba.push('Hiányzó kép: '+f)});mb[c.id]=+(b/1e6).toFixed(1)}
[...sw.matchAll(/'((?:fonts|img)\/[^']+)'/g)].forEach(m=>{if(!fs.existsSync(m[1]))hiba.push('Az sw.js nem létező fájlra hivatkozik: '+m[1])});
Object.keys(E).forEach(k=>{if(!ids[k])hiba.push('Esszé ismeretlen leckéhez: '+k)});
fs.writeFileSync('kepmeret.js','/* A tools/ellenorzes.js állítja elő: a témakörök képeinek mérete MB-ban */\nwindow.KEPMB='+JSON.stringify(mb)+';\n');
const ar=hosszu/mcq*100;if(ar>30)hiba.push('A helyes válasz túl gyakran a leghosszabb: '+ar.toFixed(1)+'%');
console.log(CS.length+' témakör, '+Object.keys(ids).length+' lecke, '+db+' kérdés. A helyes válasz a leghosszabb: '+ar.toFixed(1)+'% (véletlenszerűen 25%).');
if(hiba.length){console.error(hiba.join('\n'));process.exit(1)}console.log('Nincs hiba.');
