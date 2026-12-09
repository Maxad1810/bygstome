/* Ihopfällbara avsnitt i inställningspanelen. Valet sparas i webbläsaren. */
(function(){
'use strict';
const KEY='sk_col';
let st={};
try{st=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(_){st={};}
function save(){try{localStorage.setItem(KEY,JSON.stringify(st));}catch(_){}}
function name(fs){const lg=fs.querySelector(':scope>legend');return lg?(lg.dataset.sv||lg.textContent).trim():'';}
function init(){
  const panel=document.querySelector('.grid>.panel');
  if(!panel)return;
  const sets=[...panel.querySelectorAll(':scope>fieldset')];
  sets.forEach(fs=>{
    const lg=fs.querySelector(':scope>legend');if(!lg)return;
    lg.dataset.sv=lg.textContent.trim();
    lg.tabIndex=0;lg.setAttribute('role','button');
    const k=lg.dataset.sv;
    const apply=c=>{fs.classList.toggle('col',c);lg.setAttribute('aria-expanded',c?'false':'true');};
    apply(!!st[k]);
    const tog=()=>{const c=!fs.classList.contains('col');apply(c);st[k]=c?1:0;if(!c)delete st[k];save();};
    lg.addEventListener('click',tog);
    lg.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();tog();}});
  });
  // fäll ihop / visa alla
  const bar=document.createElement('div');bar.className='fold';
  const b1=document.createElement('button'),b2=document.createElement('button');
  b1.type=b2.type='button';b1.textContent='Fäll ihop alla';b2.textContent='Visa alla';
  const all=c=>{sets.forEach(fs=>{const lg=fs.querySelector(':scope>legend');if(!lg)return;fs.classList.toggle('col',c);lg.setAttribute('aria-expanded',c?'false':'true');if(c)st[lg.dataset.sv]=1;else delete st[lg.dataset.sv];});save();};
  b1.onclick=()=>all(true);b2.onclick=()=>all(false);
  bar.append(b1,b2);
  const first=panel.querySelector(':scope>fieldset');
  if(first)panel.insertBefore(bar,first);
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
(function(){
  function sync(){const m=document.getElementById('pm');if(!m)return;document.querySelectorAll('label.pmE').forEach(l=>{l.style.display=m.value==='e'?'':'none';});}
  document.addEventListener('change',e=>{if(e.target&&e.target.id==='pm')sync();});
  if(document.readyState!=='loading')sync();else document.addEventListener('DOMContentLoaded',sync);
})();
