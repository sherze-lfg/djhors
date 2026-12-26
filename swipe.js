'use strict';
// Touch, stylus and mouse use the same horizontal gesture. Leave scrolling and zoom to the browser.
function enableSwipe(region, step, keyboard=true){
  let down=null, suppress=false;
  region.classList.add('swipe-area');
  region.addEventListener('dragstart',e=>e.preventDefault());
  region.addEventListener('pointerdown',e=>{
    suppress=false;
    if(!e.isPrimary || e.button!==0){down=null;return}
    down={id:e.pointerId,x:e.clientX,y:e.clientY};
    if(e.target.setPointerCapture)e.target.setPointerCapture(e.pointerId);
  });
  region.addEventListener('pointercancel',()=>{down=null});
  region.addEventListener('lostpointercapture',e=>{
    if(down && down.id===e.pointerId)down=null;
  });
  region.addEventListener('pointerup',e=>{
    if(!down || down.id!==e.pointerId)return;
    const dx=e.clientX-down.x,dy=e.clientY-down.y;
    down=null;
    if(Math.abs(dx)<40 || Math.abs(dx)<Math.abs(dy)*1.4)return;
    suppress=true;
    step(dx<0?1:-1);
  });
  region.addEventListener('click',e=>{
    if(suppress && e.detail!==0){e.preventDefault();e.stopImmediatePropagation()}
    suppress=false;
  },true);
  if(keyboard)region.addEventListener('keydown',e=>{
    if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
      e.preventDefault();
      step(e.key==='ArrowRight'?1:-1);
    }
  });
}
const reviewSection=one('.quotes');
if(reviewSection){
 const quotes=all('.quotes blockquote'),dots=all('.reviewnav button'),pictures=all('.review-art img');
 let currentReview=0;
 const showReview=i=>{
  currentReview=(i+quotes.length)%quotes.length;
  quotes.forEach((item,n)=>{
   const visible=n===currentReview;
   item.hidden=!visible;
   dots[n].setAttribute('aria-pressed',String(visible));
   if(pictures[n])pictures[n].hidden=!visible;
  });
 };
 dots.forEach((dot,i)=>dot.onclick=()=>showReview(i));
 enableSwipe(reviewSection,step=>showReview(currentReview+step));
}
const reviewFilters=all('[data-platform]');
reviewFilters.forEach(button=>button.onclick=()=>{
 reviewFilters.forEach(el=>el.setAttribute('aria-pressed',String(el===button)));
 const rows=all('[data-review]');
 rows.forEach(row=>row.hidden=button.dataset.platform!=='All' && row.dataset.review!==button.dataset.platform);
 const count=rows.filter(row=>!row.hidden).length;
 one('#review-count').textContent=count+' '+(count===1?'review':'reviews');
});
