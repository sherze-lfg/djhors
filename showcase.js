'use strict';
const scenes=all('.scenes img'),slides=all('.carousel-controls button');
const slideCopy=[
 ['A sweeter slice of Cadiz since 1998.','View Products','products/index.html'],
 ['A bouquet you can share, cupcake by cupcake.','See Cupcakes','products/index.html?category=cupcakes'],
 ['Something warm for merienda.','See Our Bakes','products/index.html?category=breads'],
 ['Beside Janel’s on Villena Street.','Visit Us','contact-us/index.html']
];
let active=0;
function showSlide(i){
 active=(i+scenes.length)%scenes.length;
 scenes.forEach((image,j)=>{
  image.classList.toggle('active',active===j);
  image.setAttribute('aria-hidden',String(active!==j));
  slides[j].setAttribute('aria-pressed',String(active===j));
 });
 const [desc,title,url]=slideCopy[active];
 one('#slide-copy').textContent=desc;
 one('#slide-link').textContent=title;
 one('#slide-link').href=url;
}
slides.forEach((btn,i)=>btn.onclick=()=>showSlide(i));
enableSwipe(one('.showcase'),step=>showSlide(active+step));
const rail=one('.page-home .shelf'), featured=all('.page-home .shelf article');
const selectors=all('.feature-nav button');
function nearestCard(){
 return featured.reduce((best,card,i)=>Math.abs(card.offsetLeft-featured[0].offsetLeft-rail.scrollLeft)<Math.abs(featured[best].offsetLeft-featured[0].offsetLeft-rail.scrollLeft)?i:best,0);
}
function jump(i){
 const item=featured[(i+featured.length)%featured.length];
 rail.scrollTo({left:item.offsetLeft-featured[0].offsetLeft,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
selectors.forEach((b,i)=>b.onclick=()=>jump(i));
rail.addEventListener('scroll',()=>{
 const focus=nearestCard();
 selectors.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===focus)));
},{passive:true});
one('.feature-nav').addEventListener('keydown',e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();jump(nearestCard()+(e.key==='ArrowLeft'?-1:1))}
});
