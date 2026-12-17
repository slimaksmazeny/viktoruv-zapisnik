/* ───────── Síň slávy ───────── */
function openHall(){
  const c=crowned(),top=topList().slice(0,3);
  if(!c){openPanel(`<div class="empty"><h2>Trůn čeká</h2><p>Jakmile odhalíš první kartu, objeví se tady.</p><button class="btn pri" data-a="new">Vytvořit kartu</button></div>`,'Síň slávy');$('#sheet [data-a=new]').onclick=()=>go('new');return}
  const pod=[top[1],top[0],top[2]],hs=[46,70,32],nn=[2,1,3],lead=['VZH','INT','KOM','KUC','POD','VER','HUM'];
  openPanel(`<div class="spot"><h2>Crown Jewel</h2><p class="hint">${S.crownId===c.id?'Korunována Viktorem osobně':'Nejvyšší OVR v archivu'}</p><button class="c" data-open="${c.id}">${cardSVG(c)}</button><p style="font:600 21px/1.2 var(--num)">${esc(c.name)}, ${c.age}</p><p class="hint">${esc([ROLES[c.role],c.city].filter(Boolean).join(' · '))}</p></div>
  ${base().length>1?'<button class="btn" data-a="vs" style="margin-top:14px">Porovnat dvě karty</button>':''}
  <div class="box"><h2>Top 3 pódium</h2><div class="pod">${pod.map((p,i)=>p?`<button data-open="${p.id}">${cardSVG(p,{still:true})}<div class="st" style="height:${hs[i]}px">${nn[i]}</div></button>`:'<span></span>').join('')}</div></div>
  <div class="box"><h2>Lídři kategorií</h2><div style="margin-top:6px">${lead.map(k=>{const s=STATS.find(x=>x.k===k),p=[...base()].sort((a,b)=>b.stats[k]-a.stats[k])[0];return`<button class="lead" data-open="${p.id}"><img alt="" src="${portraitSrc(p)}"><span><small style="display:flex;align-items:center;gap:6px">${ico(k)}${s.n}</small><b>${esc(p.name)}</b></span><strong>${p.stats[k]}</strong></button>`}).join('')}</div></div>`,'Síň slávy');
  $$('#sheet [data-open]').forEach(b=>b.onclick=()=>openSheet(b.dataset.open));const vs=$('#sheet [data-a=vs]');if(vs)vs.onclick=()=>openVs();
}

