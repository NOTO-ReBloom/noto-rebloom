const one = q=>document.querySelector(q);
const menu=one('.menu'), nav=one('#links');
function setMenu(visible){
  menu.setAttribute('aria-expanded',visible);
  nav.classList.toggle('shown',visible);
  document.body.classList.toggle('menu-open',visible);
  menu.textContent=visible?'閉じる　×':'メニュー　☰';
}
menu.onclick=()=>setMenu(!nav.classList.contains('shown'));
document.addEventListener('click',e=>{if(!menu.contains(e.target)) setMenu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('shown')){setMenu(false);menu.focus()}});
function reveal(){
  let el=document.getElementById(location.hash.slice(1));
  if(!el)return;
  const target=el;
  while(el){if(el.tagName==="DETAILS"){el.open=true;el.hidden=false;}el=el.parentElement}
  requestAnimationFrame(()=>target.scrollIntoView());
}
addEventListener('hashchange',reveal);
addEventListener('DOMContentLoaded',()=>{
  if(!document.body.classList.contains('page-diagnosis'))reveal();
  if(one('.latest')) for(const item of window.RB_CONTENT.journal.slice(0,3)){
    const link=document.createElement('a');
    link.href=item.href;
    const time=document.createElement('time');
    time.textContent=item.date.replaceAll('-','.');
    link.append(time,item.title);
    one('.latest').append(link);
  }
});
addEventListener('scroll',()=>one('#meter').style.width=100*scrollY/(document.documentElement.scrollHeight-innerHeight||1)+'%',{passive:true});
document.querySelectorAll('.partners a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)reveal()}));
if(one('.cover')){
 const photos=[
  ['group','洲巻の田んぼに集まった参加者とスタッフ'],
  ['child','一緒に泥だらけになった子どもと学生スタッフ'],
  ['game','田んぼの中で競技を楽しむ子どもたち'],
  ['cup-making','競技のあと、レンゲカップを作る参加者たち'],
  ['cup','家に持ち帰るRe:Bloomレンゲカップ']
 ];
 const modal=one('#lightbox'), image=one('#photo'), full=one('#full-photo');
 let slide=0;
 const number=()=>String(slide+1).padStart(2,'0')+' / '+String(photos.length).padStart(2,'0');
 function sync(){
   full.src=image.src;
   full.alt=image.alt;
   modal.querySelector('figcaption').textContent=image.alt;
   modal.querySelector('span').textContent=number();
 }
 function change(dir){
   slide=(slide+dir+photos.length)%photos.length;
   const [key,label]=photos[slide];
   image.src='assets/event-2026/'+key+'.webp';
   image.alt=label;
   one('.cover aside span').textContent=number();
   if(modal.open) sync();
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
     (modal.open?full:image).animate([{opacity:.6},{opacity:1}],{duration:300});
 }
 for(const selector of ['.cover aside','#lightbox>div']){
   one(selector).querySelectorAll('button').forEach((el,i)=>el.onclick=()=>change(i?1:-1));
 }
 one('.expand-photo').onclick=()=>{sync();modal.showModal()};
 one('.dismiss').onclick=()=>modal.close();
 modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
 modal.addEventListener('keydown',e=>{
   if(e.key==='ArrowRight')change(1);
   if(e.key==='ArrowLeft')change(-1);
 });
 for(const el of [one('.daylight'),full]){
   let start;
   el.addEventListener('pointerdown',e=>{if(e.isPrimary)start=[e.clientX,e.clientY]});
   el.addEventListener('pointercancel',()=>{start=null});
   el.addEventListener('pointerup',e=>{
     if(!start||!e.isPrimary)return;
     const dx=e.clientX-start[0],dy=e.clientY-start[1];
     start=null;
     if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.5){
       change(dx<0?1:-1);
       const absorb=ev=>{ev.preventDefault();ev.stopImmediatePropagation()};
       el.addEventListener('click',absorb,{once:true,capture:true});
       setTimeout(()=>el.removeEventListener('click',absorb,true),400);
     }
   });
 }
}
const search=one('.find input');
if(search)search.oninput=()=>{
 let n=0;
 const term=search.value.trim().normalize('NFKC');
 document.querySelectorAll('.faq-list details').forEach(d=>{
   d.hidden=!d.textContent.normalize('NFKC').includes(term); if(!d.hidden)n++;
 });
 one('.count').textContent=term?(n?n+'件の質問':'一致する質問はありません。別の言葉で検索してください。'):'';
};
document.querySelectorAll('.copy').forEach(b=>b.onclick=async()=>{
 const node=b.previousElementSibling;
 try {await navigator.clipboard.writeText(node.innerText); b.textContent='コピーしました'}
 catch{getSelection().selectAllChildren(node);b.textContent='選択した文字をコピーしてください'}
});
const expand=one('.expand');
if(expand){
 const updateFaq=()=>{
   const all=expand.getAttribute('aria-expanded')==='true';
   expand.hidden=!!search.value.trim();
   if(!expand.hidden) document.querySelectorAll('.faq-list details').forEach((d,i)=>d.hidden=!all&&i>=4);
   expand.textContent=all?'4件に戻す　−':'全18件を表示　＋';
 };
 expand.onclick=()=>{
   const all=expand.getAttribute('aria-expanded')==='true';
   expand.setAttribute('aria-expanded',!all);
   updateFaq();
   if(all)one('#faq').scrollIntoView();
 };
 search.addEventListener('input',updateFaq);
 if(location.hash.startsWith('#index-q'))expand.setAttribute('aria-expanded','true');
 updateFaq();
}
