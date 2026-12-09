/* Eget material: lägg till egna rader i inköpslistan (sparas i webbläsaren) */
(function(){
const KEY='sk_eget',SI=99;
let C=[];try{C=JSON.parse(localStorage.getItem(KEY)||'[]')||[];}catch(e){C=[];}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(C));}catch(e){}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function addRows(){
  const tb=document.querySelector('#res tbody'),gt=$('gt');if(!tb||!gt||!C.length)return;
  const anchor=gt.parentNode;let h='';
  h+=`<tr class="sec"><td colspan="3">Eget material</td><td class="n" id="st${SI}"></td></tr>`;
  const frag=document.createElement('tbody');
  C.forEach((c,k)=>{
    const idx=ROWS.length,qs=nf(c.q)+' '+c.u;
    ROWS.push({si:SI,sec:'Eget material',name:c.n,qty:qs,note:'eget',q:c.q,len:1,mode:c.u==='m²'?'m²':c.u==='m'?'m':'st',key:'eget|'+k,p:c.p});
    h+=`<tr class="egen"><td>${esc(c.n)}<small>eget</small></td><td class="n">${esc(qs)}</td><td><input class="pr" type="number" step="any" min="0" data-eg="${k}" value="${c.p}" aria-label="Pris för ${esc(c.n)}"><small class="u">kr/${esc(c.u)}</small><button type="button" class="own" data-del="${k}" title="Ta bort raden" aria-label="Ta bort ${esc(c.n)}">✕</button></td><td class="n" id="rt${idx}"></td></tr>`;
  });
  frag.innerHTML=h;
  while(frag.firstChild)tb.insertBefore(frag.firstChild,anchor);
}
const orig=renderRes;
renderRes=function(sec){orig(sec);if(C.length){addRows();totals();try{renderCut();renderCats();}catch(e){}}};
function rerender(){try{calc();}catch(e){console.error(e);}}
document.addEventListener('DOMContentLoaded',init);
function init(){
  const res=$('res');if(!res||$('egForm'))return;
  const box=res.closest('.scroll');
  const f=document.createElement('form');f.id='egForm';f.className='eget';
  f.innerHTML='<h3>Lägg till eget material</h3><div class="egrow"><label>Namn<input id="egN" type="text" required maxlength="80" placeholder="t.ex. Takfönster"></label><label>Antal<input id="egQ" type="number" step="any" min="0" value="1" required></label><label>Enhet<select id="egU"><option>st</option><option>m</option><option>m²</option></select></label><label>Pris per enhet (kr)<input id="egP" type="number" step="any" min="0" value="0" required></label><button type="submit" class="primary">Lägg till</button></div>';
  box.parentNode.insertBefore(f,box.nextSibling);
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const n=$('egN').value.trim();if(!n)return;
    C.push({n,q:parseFloat($('egQ').value)||0,u:$('egU').value,p:parseFloat($('egP').value)||0});
    save();$('egN').value='';rerender();
  });
  res.addEventListener('input',e=>{
    const t=e.target;if(t.dataset.eg==null)return;e.stopPropagation();
    const k=+t.dataset.eg,p=parseFloat(t.value)||0;C[k].p=p;save();
    const r=ROWS.find(x=>x.key==='eget|'+k);if(r)r.p=p;totals();try{renderCats();}catch(x){}
  },true);
  if(C.length)rerender();
  res.addEventListener('click',e=>{
    const b=e.target.closest('[data-del]');if(!b)return;
    C.splice(+b.dataset.del,1);save();rerender();
  });
}
if(document.readyState!=='loading')init();
})();
