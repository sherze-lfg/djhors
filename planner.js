'use strict';
const form=one('#plan-form'),result=one('#result'),date=one('#date'),product=one('#product');
const chosen=new URLSearchParams(location.search).get('product');
const categories=['cakes','cupcakes','breads','seasonal'];
const entry=Array.from(product.options).find(o=>o.dataset.id===chosen);
product.selectedIndex=entry?entry.index:Math.max(0,categories.indexOf(chosen));
date.min=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Manila',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
function editing(){
  form.hidden=false; result.hidden=true; one('#feedback').textContent='';
}
form.onsubmit=e=>{
  e.preventDefault();
  const day=new Date(date.value+'T12:00:00').toLocaleDateString('en-PH',{dateStyle:'long'});
  const qty=one('#qty').value.trim();
  one('#summary').textContent=['Hello D’ Jhor! I’d like to ask about '+product.value.toLowerCase()+' for '+day+'.',qty?'Guests or quantity: '+qty:'',one('#notes').value.trim(),'Could you confirm availability, price, and pickup or delivery options? Thank you!'].filter(Boolean).join('\n');
  form.hidden=true;result.hidden=false;one('#copy').focus();result.scrollIntoView({block:'nearest'});
};
one('#edit').onclick=()=>{editing();product.focus()};
one('#copy').onclick=async()=>{
  try{
    await navigator.clipboard.writeText(one('#summary').textContent);
    one('#feedback').textContent='Note copied. Call or visit to place your order.';
  }catch{
    const r=document.createRange();r.selectNodeContents(one('#summary'));
    const sel=window.getSelection();sel.removeAllRanges();sel.addRange(r);
    one('#feedback').textContent='Your note is selected. Use Copy on your device.';
  }
};
