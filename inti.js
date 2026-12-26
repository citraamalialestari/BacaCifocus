/* Inti: penyimpanan, suara, waktu baca */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KUNCI='bcf_data';
const AWAL={ui:'id',nama:'',belajar:['en'],aktif:'en',lv:0,target:10,nfakta:8,font:19,huruf:'serif',kertas:'putih',laju:.9,suara:{},kata:{},catatan:[],fav:[],selesai:{},menit:{},harian:null,lanjut:null,posisi:{},faktaKe:0,siap:0,bukuku:[],dirayakan:{},lihat:{},ulang:{},bab:{},babTambah:'',jawab:{}};
let D=(()=>{try{return Object.assign({},AWAL,JSON.parse(localStorage.getItem(KUNCI)||'{}'))}catch(e){return Object.assign({},AWAL)}})();
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(D))}catch(e){}};
const tgl=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const TK=Object.fromEntries(TEKS.map(x=>[x.id,x])),FK=Object.fromEntries(FAKTA.map(x=>[x.id,x]));
const LVN=['','A1','A2','B1','B2','C1','C2'];
/* bacaan B2 ke atas hanya ada dalam bahasa Inggris */
const boleh=x=>!x.hanya||x.hanya===D.aktif,cocokLv=x=>boleh(x)&&(!D.lv||(D.lv===4?x.lv>=3:x.lv<=D.lv)),urutLv=x=>D.lv===4&&x.lv>3?x.lv-10:x.lv;
const FRASA={};TEKS.forEach(x=>(x.frasa||[]).forEach(f=>FRASA[f.f.toLowerCase()]=f));const NK=Object.fromEntries(NAIK.map(x=>[x.id,x]));
/* ---- buku (IndexedDB) ---- */
const DB={buka(){return this.p||(this.p=new Promise((ok,no)=>{const r=indexedDB.open('bcf_buku',1);r.onupgradeneeded=()=>r.result.createObjectStore('b');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}))},
 async jalan(m,f){const d=await this.buka();return new Promise((ok,no)=>{const x=d.transaction('b',m),r=f(x.objectStore('b'));x.oncomplete=()=>ok(r.result);x.onerror=()=>no(x.error)})},
 ambil(k){return this.jalan('readonly',s=>s.get(k))},taruh(k,v){return this.jalan('readwrite',s=>s.put(v,k))},buang(k){return this.jalan('readwrite',s=>s.delete(k))}};
/* ---- suara ---- */
const synth=window.speechSynthesis;let SV=[];
const ANEH=/albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|\bfred\b|junior|ralph|kathy|deranged|hysterical|pipe|princess|eddy|\bflo\b|grandma|grandpa|\breed\b|rocko|\bsandy\b|shelley/i;
function muatSuara(){if(synth){const v=synth.getVoices().filter(x=>/^(en|de|fr)/i.test(x.lang)&&!ANEH.test(x.name));if(v.length)SV=v}}
if(synth){muatSuara();synth.addEventListener&&synth.addEventListener('voiceschanged',muatSuara)}
const suaraUtk=l=>SV.filter(v=>v.lang.toLowerCase().startsWith(l));
function pilihSuara(l){const v=suaraUtk(l);const m=v.find(x=>x.voiceURI===D.suara[l]);if(m)return m;const u={en:/en.gb/i,de:/de.de/i,fr:/fr.fr/i}[l];const n=x=>(/enhanced|premium|siri/i.test(x.name)?4:0)+(u.test(x.lang)?2:0)+(x.localService?1:0);return v.sort((a,b)=>n(b)-n(a))[0]}
let bicaraKe=0;
function diam(){bicaraKe++;if(synth)synth.cancel()}
function ucap(s,l,selesai){if(!synth){pesan(t('tanpasuara'));return}diam();const id=bicaraKe;const u=new SpeechSynthesisUtterance(s);const v=pilihSuara(l);if(v)u.voice=v;else if(SV.length)pesan(t('tanpasuara'));u.lang=v?v.lang:{en:'en-GB',de:'de-DE',fr:'fr-FR'}[l];u.rate=D.laju;u.onend=()=>{if(id===bicaraKe&&selesai)selesai()};window._u=u;setTimeout(()=>{if(id===bicaraKe)synth.speak(u)},40)}
/* ---- waktu baca: hanya dihitung saat layar baca terbuka dan masih ada gerakan ---- */
let gerak=Date.now(),SESI=null;
['pointerdown','scroll','touchmove','keydown'].forEach(e=>addEventListener(e,()=>gerak=Date.now(),{passive:true,capture:true}));
const menitHari=(d=tgl())=>Math.floor((D.menit[d]||0)/60);
function detak(){if(document.hidden||!document.body.dataset.baca)return;if(Date.now()-gerak>90000&&!(synth&&synth.speaking))return;const k=tgl();D.menit[k]=(D.menit[k]||0)+5;
 if(SESI){SESI.sisa-=5;tampilSesi();if(SESI.sisa<=0){const n=SESI.total;SESI=null;tampilSesi();rayakan('sesibes','sesibes2',{n},'bangga','bendera')}}
 if(!D.dirayakan[k]&&menitHari()>=D.target){D.dirayakan={[k]:1};if(!document.querySelector('.raya'))rayakan('hebat','hebat2',{},'cinta','topi')}simpan()}
setInterval(detak,5000);
/* ---- kata tersimpan, diulang dengan jarak yang makin jauh ---- */
const JARAK=[0,1,3,7,16,35];
const kunciKata=(w,l)=>l+':'+w.toLowerCase();
function simpanKata(w,l,arti,kal){const k=kunciKata(w,l);if(D.kata[k])delete D.kata[k];else D.kata[k]={w,l,a:arti,k:kal||'',n:0,j:Date.now(),t:Date.now()};simpan();return!!D.kata[k]}
const jatuhTempo=()=>Object.entries(D.kata).filter(([,v])=>v.j<=Date.now()).sort((a,b)=>a[1].j-b[1].j);
/* "Masih ingat?": fakta yang sudah dilihat dan catatan muncul lagi setelah beberapa hari */
const HARI=864e5,JEDA=[3,7,16,35,70];
function bahanIngat(){const s=Date.now(),a=[];const cek=(k,t)=>{const u=D.ulang[k];if(u?u.j<=s:s-t>=2.5*HARI)a.push([k,u?u.j:t])};
 D.catatan.forEach(c=>cek('c:'+c.t,c.t));for(const f in D.lihat)if(FK[f])cek('f:'+f,D.lihat[f]);
 return a.sort((x,y)=>(y[0][0]==='c')-(x[0][0]==='c')||(D.fav.includes(y[0].slice(2))-D.fav.includes(x[0].slice(2)))||x[1]-y[1]).map(x=>x[0]).slice(0,3)}
function nilaiIngat(k,ok){const n=ok?Math.min(4,((D.ulang[k]||{}).n??-1)+1):0;D.ulang[k]={n,j:Date.now()+(ok?JEDA[n]:2)*HARI-HARI/6};simpan()}
/* ---- cerita bersambung dan seri ---- */
const BAB=TEKS.filter(x=>x.jenis==='serial');
const SERI=[...new Set(TEKS.filter(x=>x.jenis==='seri').map(x=>x.asal))].map(id=>({id,isi:TEKS.filter(x=>x.jenis==='seri'&&x.asal===id)}));
const babKini=()=>BAB.findIndex(x=>!D.selesai[x.id]);
const babDibaca=()=>D.bab[tgl()]||0;
const babTerbuka=()=>babDibaca()===0||(babDibaca()===1&&D.babTambah===tgl());
const lanjutSeri=s=>s.isi.find(x=>!D.selesai[x.id]);
/* arti dihitung saat ditampilkan supaya ikut bahasa menu */
function artiKata(w,l,cad){const f=l==='en'&&FRASA[w.toLowerCase()];if(f)return[f[D.ui]];const b=cariKata(w,l);if(b){const s=[...new Set(b.map(r=>r[D.ui]||r.id).filter(Boolean))].filter(x=>D.ui!==l||x.toLowerCase()!==w.toLowerCase());if(s.length)return s.slice(0,4)}return cad?[cad]:null}
