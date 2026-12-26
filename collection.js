'use strict';
const filters=all('[data-filter]'), tiles=all('[data-category]'),viewer=one('#viewer');
let shown=tiles, current=0;
function filterBy(filter){
 filters.forEach(b=>b.setAttribute('aria-pressed',String(filter===b)));
 const key=filter.dataset.filter;
 tiles.forEach(t=>t.hidden=key!=='all'&&t.dataset.category!==key);
 shown=tiles.filter(t=>!t.hidden);
 one('#total').textContent=shown.length+' '+(viewer?'photos':'products');
}
filters.forEach(b=>b.onclick=()=>filterBy(b));
const query=new URLSearchParams(location.search);
const matchFilter=filters.find(b=>b.dataset.filter===query.get('category'));
if(matchFilter)filterBy(matchFilter);
if(viewer){
 const display=i=>{
  current=(i+shown.length)%shown.length;
  const slide=shown[current], caption=slide.querySelector('img').alt;
  one('#large').src=slide.dataset.full;
  one('#large').alt=caption;
  one('#name').textContent=caption;
  one('#index').textContent=(current+1)+' / '+shown.length;
  one('#original').href=slide.dataset.source;
  one('#original').textContent=slide.dataset.source.includes('www.foodyas.com')?'View on FoodYas':'View on Instagram';
  one('#next').disabled=one('#prev').disabled=shown.length===1;
  if(!viewer.open)viewer.showModal();
 };
 tiles.forEach(t=>t.onclick=()=>display(shown.indexOf(t)));
 one('.close').onclick=()=>viewer.close();
 viewer.onclick=e=>{if(e.target===viewer)viewer.close()};
 viewer.onkeydown=e=>{
  if(e.key==='ArrowRight')display(current+1);
  if(e.key==='ArrowLeft')display(current-1);
 };
 enableSwipe(viewer.querySelector("figure"),step=>display(current+step),false);
 one('#prev').onclick=()=>display(current-1);
 one('#next').onclick=()=>display(current+1);
 const first=shown.findIndex(t=>t.dataset.open===query.get('photo'));
 if(first>=0)display(first);
 viewer.onclose=()=>{if(query.has('photo') && location.protocol!=='file:')history.replaceState(null,'',location.pathname)};
}
