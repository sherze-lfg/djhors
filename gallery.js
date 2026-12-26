'use strict';
all('dialog').forEach(d=>{
  d.querySelector('.close').onclick=()=>d.close();
  d.addEventListener('click',e=>{
    if (e.target!==d) return;
    const r=d.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
  });
});

const photos=[["bouquets","Cupcake bouquets","Pastel roses and bright sunflowers piped onto cupcakes, arranged in two bouquets.","Mother’s Day · May 2026"],["christmas","Christmas cakes","D’ Jhor’s Christmas poster featuring four decorated cakes.","Holiday collection · December 2026"],["storefront","The bakeshop","Burgundy and gold D’ Jhor storefront on Villena Street, Cadiz City.","Villena Street · December 2026"],["contact","Contact notice","The bakeshop asks customers to call 4930-165 for inquiries because Facebook replies are limited.","Phone inquiries · February 2026"]];
const gallery=one('#gallery');
let current=0;
function viewPhoto(i){
  current=(i+photos.length)%photos.length;
  const [src,name,alt,season]=photos[current];
  one('#full').src='../assets/'+src+'.jpg';
  one('#full').alt=alt;
  one('#caption').textContent=name;
  one('#season').textContent=season;
  all('.thumbs button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===current)));
  if(!gallery.open)gallery.showModal();
}
all('[data-photo]').forEach(b=>b.onclick=()=>viewPhoto(+b.dataset.photo));
gallery.onkeydown=e=>{
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();viewPhoto(current+(e.key==='ArrowLeft'?-1:1))}
};
enableSwipe(gallery.querySelector('figure')||one('#full'),step=>viewPhoto(current+step),false);
