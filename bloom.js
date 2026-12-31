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
 const slides=[['group','洲巻の田んぼに集まった参加者とスタッフ'],['child','泥だらけで遊ぶ子どもと学生'],['game','競技を楽しむ参加者']];
 let i=0;
 document.querySelectorAll('.cover button').forEach((button,n)=>button.onclick=()=>{
  i=(i+(n?1:2))%3;
  one('#photo').src='assets/event-2026/'+slides[i][0]+'.webp';
  one('#photo').alt=slides[i][1];
  one('.cover aside span').textContent='0'+(i+1)+' / 03';
 });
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
