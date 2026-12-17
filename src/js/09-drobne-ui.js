/* ───────── Drobné UI ───────── */
let tT;function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>t.classList.remove('on'),3200)}
function ask(title,text,ok='Smazat',bad=true){return new Promise(res=>{
  const d=$('#dlg'),pf=document.activeElement;d.innerHTML=`<div><h2 id="dlgT">${esc(title)}</h2><p>${esc(text)}</p><div class="row"><button class="btn" data-r="0">Zrušit</button><button class="btn ${bad?'bad':'pri'}" data-r="1">${esc(ok)}</button></div></div>`;
  d.hidden=false;Snd.p('attn');$('[data-r="0"]',d).focus();
  const done=v=>{d.hidden=true;d.onclick=d.onkeydown=null;pf?.focus?.();res(v)};
  d.onclick=e=>{const b=e.target.closest('[data-r]');if(b)done(b.dataset.r==='1');else if(e.target===d)done(false)};
  d.onkeydown=e=>{if(e.key==='Escape'){e.stopPropagation();done(false)}if(e.key==='Tab'){e.preventDefault();const b=$$('button',d);b[document.activeElement===b[0]?1:0].focus()}};
})}
const chip=(v,on,a='')=>`<button type="button" class="chip" data-v="${esc(v)}" aria-pressed="${!!on}" ${a}>${esc(v)}</button>`;
const ovrBox=p=>{const o=calcOVR(p.stats),t=TIERS[tierKey(o)];return`<span class="ovr" style="background:${t.chip[0]};color:${t.chip[1]}">${o}</span>`};
const I={grid:'<svg viewBox="0 0 24 24"><path d="M4 4h6v7H4zM14 4h6v7h-6zM4 15h6v5H4zM14 15h6v5h-6z"/></svg>',list:'<svg viewBox="0 0 24 24"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',son:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>',soff:'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM17 9.5l5 5M22 9.5l-5 5"/></svg>'};

