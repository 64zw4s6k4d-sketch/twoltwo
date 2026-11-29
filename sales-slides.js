/* Original sales slide images. Optional manifest keeps the site working before assets are uploaded. */
(() => {
 'use strict';
 const root='./assets/';
 const slides={
  6:{alt:'社内で起こる情報漏洩の主なリスク（営業資料6ページ）',caption:'情報漏洩の主なリスク'},
  7:{alt:'社内のデータ移動を管理する構想（営業資料7ページ）',caption:'情報保護の構想図。図は目指す管理範囲を示すもので、すべての通信・感染・コピーを検知または遮断できることを保証しません。'},
  8:{alt:'社内での業務効率化の活用イメージ（営業資料8ページ）',caption:'業務効率化の活用イメージ。定期自動実行には実行基盤との接続が必要です。'},
  9:{alt:'導入効果 ― 業務効率の向上。短期・中期・長期の目標（営業資料9ページ）',caption:'導入効果の目標 ― 業務効率の向上'},
  10:{alt:'導入効果 ― コスト削減。短期・中期・長期の目標（営業資料10ページ）',caption:'導入効果の目標 ― コスト削減'},
  11:{alt:'IF作成支援システムの開発実績（営業資料11ページ）',caption:'IF作成支援システム。専門家による実用性評価はIFの検証に基づきます。'}
 };
 const make=(n)=>{
  const figure=document.createElement('figure');
  figure.className='sales-original-slide';figure.lang='ja';figure.dataset.salesPage=String(n);
  const link=document.createElement('a');link.href=root+'sales-slide-'+String(n).padStart(2,'0')+'.webp';
  link.target='_blank';link.rel='noopener noreferrer';
  link.setAttribute('aria-label',slides[n].alt+'（拡大表示、新しいタブ）');
  const img=document.createElement('img');img.src=link.href;img.alt=slides[n].alt;img.width=1920;img.height=1081;img.loading='lazy';img.decoding='async';
  img.addEventListener('error',()=>figure.remove(),{once:true});
  const caption=document.createElement('figcaption');caption.textContent=slides[n].caption+' ／ 画像を押すと拡大表示';
  link.append(img);figure.append(link,caption);return figure;
 };
 fetch(root+'sales-slide-manifest.json',{cache:'no-cache'}).then(r=>r.ok?r.json():null).then(data=>{
  if(!Array.isArray(data?.pages))return;
  const available=new Set(data.pages.filter(n=>Object.hasOwn(slides,n)));
  const risk=document.querySelector('#sales-risk .sales-risk-head');
  if(risk)for(const n of [6,7])if(available.has(n))risk.before(make(n));
  const use=document.querySelector('[data-i18n="sales.useTitle"]');
  if(use&&available.has(8))use.after(make(8));
  const caseFlow=document.querySelector('.sales-case-flow');
  if(caseFlow&&available.has(11))caseFlow.before(make(11));
  const effect=[...document.querySelectorAll('.onboarding-flow[data-policy-lang="ja"] .sales-effect-slide')];
  effect.forEach((block,i)=>{
   const n=9+i;if(!available.has(n))return;
   const figure=make(n);block.before(figure);
   // Keep all original HTML content readable and accessible, even on narrow screens.
   const details=document.createElement('details');details.className='sales-slide-text';
   const summary=document.createElement('summary');summary.textContent='スライドの内容をテキストで読む';
   figure.after(details);details.append(summary,block);
   const img=figure.querySelector('img');img.addEventListener('error',()=>{details.before(block);details.remove()},{once:true});
  });
 }).catch(()=>{/* Existing localized content stays visible when assets are unavailable. */});
})();
