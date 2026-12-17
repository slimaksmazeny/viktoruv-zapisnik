/* ───────── Navigace ───────── */
let tab='home';
function go(t){
  if(tab==='new'&&t!=='new')stopCam();
  tab=t;closeSheet();
  gEnd();if(t==='game')gs='hub';
  ['home','new','log','game','stats'].forEach(k=>$('#v-'+k).hidden=k!==t);
  $$('nav button').forEach(b=>b.dataset.tab===t?b.setAttribute('aria-current','page'):b.removeAttribute('aria-current'));
  ({home:renderHome,new:renderNew,log:renderLog,game:renderGame,stats:renderStats})[t]();
}
$('nav').onclick=e=>{const b=e.target.closest('[data-tab]');if(!b)return;if(b.dataset.tab==='new'&&editing&&tab!=='new')editing=null;go(b.dataset.tab)};

