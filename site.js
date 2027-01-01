const get=id=>document.getElementById(id),menu=get('menu'),nav=get('nav'),dialog=document.querySelector('dialog');
function toggle(open){menu.setAttribute('aria-expanded',String(open));nav.classList.toggle('open',open)}
menu.onclick=()=>toggle(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){toggle(false);menu.focus()}});
function update(){
 const links=[...nav.children];
 const current=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=innerHeight*.3).sort((a,b)=>document.querySelector(b.hash).offsetTop-document.querySelector(a.hash).offsetTop)[0];
 links.forEach(a=>a===current?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'))
}
addEventListener('scroll',update,{passive:true});update();
const info=['Выберите до трёх профессий. Испытания и ранги открывают рецепты и таланты.','Зарегистрируйте загородный участок до 100 × 100 блоков. Ключ открывает двери гостям, остальные права настраивает владелец.','Склеп и Бастион рассчитаны на группы из 2–4 игроков. Победа приносит предмет и осколки для улучшения экипировки.','Продавайте вещи на общем рынке, размещайте заказы и передавайте посылки лично или через почтовый ящик.'];
document.querySelectorAll('[data-id]').forEach(btn=>btn.onclick=()=>{
 get('scene').src=btn.firstChild.src;get('detail').textContent=btn.textContent;get('text').textContent=info[btn.dataset.id];dialog.showModal()
});
get('close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog&&!dialog.matches(':hover'))dialog.close()};
get('copy').onclick=async()=>{const h=get('host'),r=get('result');try{await navigator.clipboard.writeText(h.textContent);r.textContent='Адрес скопирован'}catch{getSelection().selectAllChildren(h);r.textContent='Адрес выделен. Выберите «Копировать».'}};

const castlePhoto=document.getElementById('castle-photo');
if(castlePhoto){
 const reveal=()=>{castlePhoto.src=castlePhoto.dataset.src;};
 if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(entries=>{
   if(entries.some(entry=>entry.isIntersecting)){observer.disconnect();reveal();}
  },{rootMargin:'280px'});
  observer.observe(castlePhoto);
 }else reveal();
}
