/* Buku asli dari domain publik. Nama repositori GITenberg sudah dicek satu per satu. */
const BUKU=[
['en',11,"Alice's Adventures in Wonderland",'Lewis Carroll','1832–1898','Alice-s-Adventures-in-Wonderland_11','B2'],
['en',55,'The Wonderful Wizard of Oz','L. Frank Baum','1856–1919','The-Wonderful-Wizard-of-Oz_55','B1+'],
['en',1661,'The Adventures of Sherlock Holmes','Arthur Conan Doyle','1859–1930','The-Adventures-of-Sherlock-Holmes_1661','B2+'],
['en',46,'A Christmas Carol','Charles Dickens','1812–1870','A-Christmas-Carol_46','C1'],
['en',35,'The Time Machine','H. G. Wells','1866–1946','The-Time-Machine_35','B2+'],
['de',35794,'Märchen und Erzählungen für Anfänger','H. A. Guerber','1859–1929','M-rchen-und-Erz-hlungen-f-r-Anf-nger.-Erster-Teil_35794','A2+',1],
['de',24571,'Der Struwwelpeter','Heinrich Hoffmann','1809–1894','Der-Struwwelpeteroder-lustige-Geschichten-und-drollige-Bilder_24571','B1'],
['de',17161,'Max und Moritz','Wilhelm Busch','1832–1908','Max-und-Moritz--Eine-Bubengeschichte-in-sieben-Streichen_17161','B1+'],
['de',6638,'Märchen-Almanach 1826','Wilhelm Hauff','1802–1827','M-rchen-Almanach-auf-das-Jahr-1826_6638','B2+'],
['de',22367,'Die Verwandlung','Franz Kafka','1883–1924','Die-Verwandlung_22367','C1'],
['fr',18873,'Contes et légendes','H. A. Guerber','1859–1929','Contes-et-l-gendes1re-Partie_18873','A2+',1],
['fr',17941,'Fables de La Fontaine','Jean de La Fontaine','1621–1695','Fables-de-La-FontaineTome-Premier_17941','B2+'],
['fr',800,'Le tour du monde en quatre-vingts jours','Jules Verne','1828–1905','Le-tour-du-monde-en-quatre-vingts-jours_800','B2'],
['fr',32854,'Arsène Lupin, gentleman-cambrioleur','Maurice Leblanc','1864–1941','Ars-ne-Lupin-gentleman-cambrioleur_32854','B2'],
['fr',4650,'Candide','Voltaire','1694–1778','Candide_4650','B2+'],
].map(x=>({id:'g'+x[1],l:x[0],no:x[1],judul:x[2],oleh:x[3],th:x[4],repo:x[5],lv:x[6],pemula:x[7]}));
const semuaBuku=()=>BUKU.concat(D.bukuku);
const bukuId=id=>semuaBuku().find(b=>b.id===id);
function dekode(buf){const u=new Uint8Array(buf);try{return new TextDecoder('utf-8',{fatal:true}).decode(u)}catch(e){return new TextDecoder('windows-1252').decode(u)}}
/* buang kepala dan ekor berkas, satukan baris jadi paragraf, bagi jadi halaman */
function rapikan(s){s=s.replace(/\r\n?/g,'\n').replace(/^\uFEFF/,'');
 let m=/\*\*\*\s*START OF (THE|THIS) PROJECT GUTENBERG[\s\S]*?\*\*\*[^\n]*\n/i.exec(s)||/\*END\*?\s*THE SMALL PRINT[^\n]*\n/i.exec(s);if(m)s=s.slice(m.index+m[0].length);
 m=/\n[^\n]*(\*\*\*\s*END OF (THE|THIS) PROJECT GUTENBERG|End of (the )?Project Gutenberg)/i.exec(s);if(m)s=s.slice(0,m.index);
 const par=s.split(/\n\s*\n+/).map(p=>{const b=p.split('\n').map(x=>x.trim()).filter(Boolean);if(!b.length)return'';const pend=b.length>2&&b.every(x=>x.length<58)&&b.length<60;return(pend?b.join('\n'):b.join(' ')).replace(/_([^_]+)_/g,'$1').replace(/\s*\[(Illustration|Abbildung)[^\]]*\]\s*/gi,'').trim()}).filter(x=>x&&!/^(\*\s*)+$/.test(x)&&!/^(produced by|e-text prepared)/i.test(x));
 return bagi(par)}
function bagi(par){const o=[];let h=[],n=0;for(const p of par){for(const q of p.length>1800?p.match(/[\s\S]{1,1400}(?:[.!?»”"“]\s|$)|[\s\S]{1,1400}/g):[p]){const b=/^(chapter|kapitel|chapitre|stave|[ivxl]+\.?$)/i.test(q)&&q.length<90;if(h.length&&(n+q.length>1500||(b&&n>300))){o.push(h);h=[];n=0}h.push(q.trim());n+=q.length}}if(h.length)o.push(h);return o}
async function unduhBuku(b){const d=`https://raw.githubusercontent.com/GITenberg/${b.repo}/master/`;let buf=null;
 for(const f of[`${b.no}-0.txt`,`${b.no}-8.txt`,`${b.no}.txt`]){let r;try{r=await fetch(d+f)}catch(e){throw e}if(r.ok){buf=await r.arrayBuffer();break}}
 if(!buf){const r=await fetch(`https://api.github.com/repos/GITenberg/${b.repo}/contents/`);if(!r.ok)throw 0;const x=(await r.json()).find(y=>/^\d+.*\.txt$/.test(y.name)||/\d\.txt$/.test(y.name));if(!x)throw 0;buf=await(await fetch(x.download_url)).arrayBuffer()}
 const h=rapikan(dekode(buf));if(h.length<2)throw 0;await DB.taruh(b.id,h);b.n=h.length;D.posisi[b.id]=D.posisi[b.id]||0;D.unduh=Object.assign({},D.unduh,{[b.id]:h.length});simpan()}
/* ---- baca .epub tanpa pustaka tambahan ---- */
async function isiZip(buf){const v=new DataView(buf),u=new Uint8Array(buf);let e=buf.byteLength-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;if(e<0)throw 0;const n=v.getUint16(e+10,true);let p=v.getUint32(e+16,true);const f={};
 for(let i=0;i<n;i++){const m=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),nl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),kl=v.getUint16(p+32,true),off=v.getUint32(p+42,true);const nm=new TextDecoder().decode(u.subarray(p+46,p+46+nl));f[nm]={m,cs,off};p+=46+nl+xl+kl}
 return{nama:Object.keys(f),async teks(nm){const x=f[nm];if(!x)throw 0;const s=x.off+30+v.getUint16(x.off+26,true)+v.getUint16(x.off+28,true);const d=u.subarray(s,s+x.cs);if(!x.m)return new TextDecoder().decode(d);const r=new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw')));return r.text()}}}
async function bacaEpub(buf){const z=await isiZip(buf);const P=new DOMParser();const c=P.parseFromString(await z.teks('META-INF/container.xml'),'text/xml');const op=c.getElementsByTagName('rootfile')[0].getAttribute('full-path');const o=P.parseFromString(await z.teks(op),'text/xml');const dir=op.includes('/')?op.replace(/[^/]+$/,''):'';
 const el=n=>[...o.getElementsByTagName('*')].filter(x=>x.localName===n);const mf={};el('item').forEach(i=>mf[i.getAttribute('id')]=i.getAttribute('href'));const par=[];
 for(const i of el('itemref')){const h=mf[i.getAttribute('idref')];if(!h)continue;let s;try{s=await z.teks(new URL(dir+h,'http://x/').pathname.slice(1).replace(/%20/g,' '))}catch(e){continue}
  const d=P.parseFromString(s,'text/html');d.querySelectorAll('script,style,nav').forEach(x=>x.remove());d.querySelectorAll('p,h1,h2,h3,h4,li,blockquote').forEach(x=>{if(x.querySelector('p,li'))return;const y=x.textContent.replace(/\s+/g,' ').trim();if(y)par.push(y)})}
 if(!par.length)throw 0;const g=n=>(el(n)[0]||{}).textContent;return{judul:(g('title')||'').trim(),oleh:(g('creator')||'').trim(),l:(g('language')||'').slice(0,2).toLowerCase(),hal:bagi(par)}}
async function bacaFile(f){const buf=await f.arrayBuffer();const u=new Uint8Array(buf,0,Math.min(2,buf.byteLength));if(u[0]===80&&u[1]===75){const r=await bacaEpub(buf);if(!r.judul)r.judul=f.name.replace(/\.\w+$/,'');return r}
 const s=dekode(buf);if(/\u0000/.test(s.slice(0,2000)))throw 0;const h=rapikan(s);if(!h.length)throw 0;const j=/^Title:\s*(.+)$/mi.exec(s),a=/^Author:\s*(.+)$/mi.exec(s),l=/^Language:\s*(\w+)/mi.exec(s);return{judul:j?j[1].trim():f.name.replace(/\.\w+$/,''),oleh:a?a[1].trim():'',l:l?{english:'en',german:'de',french:'fr'}[l[1].toLowerCase()]||'':'',hal:h}}
/* ---- arti online, hanya kalau tombolnya ditekan ---- */
const SIMPAN_ARTI={};
async function artiOnline(s,l){const k=l+D.ui+s;if(SIMPAN_ARTI[k])return SIMPAN_ARTI[k];const r=await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(s.slice(0,450))}&langpair=${l}|${D.ui}`);const j=await r.json();if(String(j.responseStatus)!=='200')throw 0;return SIMPAN_ARTI[k]=j.responseData.translatedText}
