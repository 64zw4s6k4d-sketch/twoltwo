(() => {
'use strict';
const gallery=document.getElementById('local-llm-sales-gallery');
if(!gallery)return;
const names=['業務効率化','情報セキュリティ','社内で起こる情報漏洩の主なリスク','社内のデータ移動を全て管理する構想','業務効率化の活用イメージ'];
const heights=[1153,1151,1153,1151,1150];
fetch('./assets/local-llm-slides.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(data=>{
if(!Array.isArray(data?.slides))return;
const figures=[];
for(let n=1;n<=5;n++){
 if(!data.slides.includes(n))continue;
 const url='./assets/local-llm-slide-'+String(n).padStart(2,'0')+'.webp';
 const figure=document.createElement('figure');
 const link=document.createElement('a');
 link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.setAttribute('aria-label',names[n-1]+'（拡大表示）');
 const img=document.createElement('img');
 img.width=2048;img.height=heights[n-1];img.alt=names[n-1];img.loading='lazy';img.decoding='async';
 img.addEventListener('error',()=>{figure.remove();if(!gallery.querySelector('figure'))gallery.hidden=true},{once:true});
 link.append(img);figure.append(link);figures.push(figure);img.src=url;
}
if(!figures.length)return;
const note=document.createElement('p');note.className='local-llm-slide-note';
const messages={ja:'※ 資料には開発構想を含みます。実際の対応範囲は導入環境・連携システムによって異なります。',en:'The original Japanese slides include proposed capabilities. Actual scope depends on the deployment environment and integrations.',th:'สไลด์ภาษาญี่ปุ่นมีแนวคิดที่อยู่ระหว่างพัฒนา ขอบเขตจริงขึ้นกับสภาพแวดล้อมและระบบที่เชื่อมต่อ'};
const translate=()=>{note.textContent=messages[document.documentElement.lang]||messages.ja};
translate();new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
gallery.append(...figures,note);gallery.hidden=false;
}).catch(()=>{});
})();