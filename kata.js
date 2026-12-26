/* Mesin kamus: mencari arti sebuah kata yang diketuk */
const K_IDX={en:new Map(),de:new Map(),fr:new Map()},K_BARIS=[];
(function(){const L=['en','de','fr','id'];
 const art=/^(der|die|das|le|la|les|l'|un|une|s'|se|sich)_?/;
 KAMUS_MENTAH.trim().split('\n').forEach(b=>{const c=b.split('|');if(c.length<4)return;const r={};
  L.forEach((l,i)=>{const s=c[i].trim();if(l==='id'){r.id=s;return}if(s==='-'){r[l]='';return}
   const f=s.split(' ');r[l]=f[0].replace(/_/g,' ');
   f.forEach(w=>{let k=w;if(w.includes('_')){const m=w.replace(/^(der|die|das|le|la|les|se|sich)_/,'');if(m===w||m.includes('_'))return;k=m}
    else if(l==='fr'&&/^(l|s|d)'/.test(w)&&w!=="aujourd'hui")k=w.replace(/^.'/,'');
    k=k.toLowerCase();const a=K_IDX[l].get(k)||[];if(!a.includes(K_BARIS.length))a.push(K_BARIS.length);K_IDX[l].set(k,a)})});
  K_BARIS.push(r)})})();
function kPangkas(w,l){const o=[];const x=(re,g)=>{if(re.test(w))o.push(w.replace(re,g))};
 if(l==='en'){x(/'s$/,'');x(/ies$/,'y');x(/ied$/,'y');x(/es$/,'');x(/s$/,'');x(/ed$/,'');x(/ed$/,'e');x(/(.)\1ed$/,'$1');x(/ing$/,'');x(/ing$/,'e');x(/(.)\1ing$/,'$1');x(/er$/,'');x(/er$/,'e');x(/est$/,'');x(/est$/,'e');x(/ly$/,'')}
 if(l==='de'){for(const e of['e','en','er','es','em','n','s','st','t','te','ten','est'])if(w.length-e.length>2&&w.endsWith(e)){const p=w.slice(0,-e.length);o.push(p,p+'en',p+'n')}
  if(/^ge.+t$/.test(w))o.push(w.slice(2,-1)+'en')}
 if(l==='fr'){x(/s$/,'');x(/x$/,'');x(/e$/,'');x(/es$/,'');x(/aux$/,'al');x(/(é|ée|és|ées|e|es|ent|ait|aient|ais|ez|a|ant|èrent|ons)$/,'er');x(/(i|ie|is|it|ies|issait|issent)$/,'ir')}
 return o}
/* hasil: daftar baris makna (paling banyak 4) */
function cariKata(w,l){const k=w.toLowerCase().replace(/’/g,"'");let a=K_IDX[l].get(k);if(!a)for(const p of kPangkas(k,l)){a=K_IDX[l].get(p);if(a)break}
 if(l==='de'&&!a&&k.includes('ß'))a=K_IDX.de.get(k.replace(/ß/g,'ss'));
 return a?a.slice(0,4).map(i=>K_BARIS[i]):null}
/* potong kalimat jadi kata dan tanda baca */
function potong(s,l){const o=[];let i=0;const re=/[\p{L}\p{M}]+(?:['’][\p{L}\p{M}]+)*/gu;let m;
 while((m=re.exec(s))){if(m.index>i)o.push([s.slice(i,m.index),0]);let w=m[0];
  if(l==='fr'&&/['’]/.test(w)&&!/^aujourd/i.test(w)){const p=w.match(/[^'’]+['’]?/g);p.forEach(x=>o.push([x,1]))}else o.push([w,1]);i=m.index+m[0].length}
 if(i<s.length)o.push([s.slice(i),0]);return o}
