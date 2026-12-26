'use strict';
const one = s => document.querySelector(s);
const all = s => Array.from(document.querySelectorAll(s));
const menu = one('.toggle'), nav = one('nav');
function showNav(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=event=>{
  showNav(!nav.classList.contains('open'));
  if(!event.detail && nav.classList.contains('open'))nav.querySelector('a').focus();
};
document.addEventListener('click',e=>{if (!menu.contains(e.target)) showNav(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && nav.classList.contains('open')){showNav(false);menu.focus()}
});

window.addEventListener('pageshow',()=>showNav(false));
document.addEventListener('focusin',e=>{
 if(!nav.contains(e.target)&&!menu.contains(e.target))showNav(false);
});
if(document.body.classList.contains('page-home')){
 const oldPaths={'#bakes':'products/index.html','#about':'about-us/index.html','#faq':'faqs/index.html','#contact':'contact-us/index.html','#gallery':'gallery/index.html','#planner':'order-planner/index.html'};
 if(Object.hasOwn(oldPaths,location.hash))location.replace(oldPaths[location.hash]);
}

if(location.protocol==='https:' || location.protocol==='http:'){
 const root=new URL('.',document.currentScript.src);
 const address=new URL(location.pathname,location.origin).href.replace(/index\.html$/,'');
 const canonical=document.createElement('link');
 canonical.rel='canonical';canonical.href=address;document.head.append(canonical);
 for(const [property,content] of [['og:url',address],['og:image',new URL('assets/shop/9-3.webp',root).href]]){
  const meta=document.createElement('meta');meta.setAttribute('property',property);meta.content=content;document.head.append(meta);
 }
}
