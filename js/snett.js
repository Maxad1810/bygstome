/* Snett tak: välj takvinkel med hjälp av väggarnas höjder.
   Lägsta väggen har höjden "Vägghöjd". Skriv in höjden på den högsta väggen så räknas vinkeln ut,
   eller ändra vinkeln så visas höjden på den högsta väggen. */
(function(){
'use strict';
const $=id=>document.getElementById(id),n=v=>parseFloat(String(v).replace(',','.'))||0;
let lock=false;
function isP(){const e=$('rtyp');return !!e&&e.value==='p';}
function show(){const l=$('rdHl');if(l)l.style.display=isP()?'':'none';}
function fromAngle(){
  if(lock||!$('rdH'))return;
  const H=n($('H').value),RW=n($('RW').value),P=n($('P').value);
  $('rdH').value=(H+Math.tan(P*Math.PI/180)*RW).toFixed(2);
}
function fromHeight(){
  const H=n($('H').value),RW=n($('RW').value),hh=n($('rdH').value);
  if(RW<=0||hh<=H)return;
  const P=Math.min(60,Math.round(Math.atan((hh-H)/RW)*1800/Math.PI)/10);
  lock=true;
  try{$('P').value=P;$('P').dispatchEvent(new Event('input',{bubbles:true}));}finally{lock=false;}
}
function init(){
  if(!$('rdH')||!$('P'))return;
  $('rdH').addEventListener('input',fromHeight);
  ['P','H','RW'].forEach(i=>{const e=$(i);if(e)e.addEventListener('input',()=>{fromAngle();});});
  $('rtyp').addEventListener('change',()=>{show();fromAngle();});
  const c=window.calc;
  if(typeof c==='function'){
    window.calc=function(){const r=c.apply(this,arguments);if(document.activeElement!==$('rdH'))fromAngle();show();return r;};
  }
  fromAngle();show();
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0));
else setTimeout(init,0);
})();
