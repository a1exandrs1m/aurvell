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
const info=['Выберите ремесло и начните смену. В кузнице можно работать с медью, а в лаборатории — изучать рецепты зелий.','Присмотритесь к домам на улицах города. Сведения о доступном жилье и его стоимости ищите в игровом меню недвижимости.','Концепт будущих приключений. Открытие подземелий для игроков пока не подтверждено.','Сравнивайте цены у торговцев, продавайте товары и проверяйте баланс в кошельке персонажа.'];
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
