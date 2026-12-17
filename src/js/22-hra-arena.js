/* ── Aréna: Souboj archivu ── */
let amode='liga',aset={n:1,a:[],b:[],auto:false};
const aSeg=()=>`<div class="seg" style="margin-bottom:14px"><button data-am="liga" aria-pressed="${amode==='liga'}">Liga 3v3</button><button data-am="own" aria-pressed="${amode==='own'}">Souboj archivu</button></div>`;
const aBind=()=>$$('[data-am]',V()).forEach(b=>b.onclick=()=>{amode=b.dataset.am;gArena()});
function gOwnArena(){
  const P=ownCards().sort((a,b)=>calcOVR(b.stats)-calcOVR(a.stats)),s=aset;s.a=s.a.filter(i=>P.some(p=>p.id===i)).slice(0,s.n);s.b=s.b.filter(i=>P.some(p=>p.id===i)&&!s.a.includes(i)).slice(0,s.n);let side='a';
  const dr=()=>{const y=V().scrollTop,nd=s.n*2,ok=s.a.length===s.n&&s.b.length===s.n,nm=k=>s[k].map(i=>P.find(p=>p.id===i).name).join(', ');
    V().innerHTML=gHead('Aréna','Moje karty proti sobě')+aSeg()+(P.length<2?`<div class="empty"><h2>Potřebuješ dvě vlastní karty</h2><p>Teď máš ${P.length}. Na souboj 3v3 jich bude potřeba šest.</p><button class="btn pri" id="anw">Vytvořit kartu</button></div>`:`<div class="seg"><button data-sz="1" aria-pressed="${s.n===1}">Duel 1v1</button><button data-sz="3" aria-pressed="${s.n===3}" ${P.length<6?'disabled style="opacity:.45"':''}>Týmy 3v3</button></div>${P.length<6?`<p class="hint" style="margin-top:6px">Na 3v3 je potřeba šest vlastních karet, máš ${P.length}.</p>`:''}
    <div class="corner"><button data-sd="a" aria-pressed="${side==='a'}" class="ca"><small>Tvůj roh</small><b>${esc(nm('a'))||'Vyber'}</b></button><span>VS</span><button data-sd="b" aria-pressed="${side==='b'}" class="cb"><small>Druhý roh</small><b>${esc(nm('b'))||'Vyber'}</b></button></div>
    <div class="grid g3 pickg">${P.map(p=>{const k=s.a.includes(p.id)?'a':s.b.includes(p.id)?'b':'';return`<button data-p="${p.id}" aria-pressed="${!!k}">${cardSVG(p,{still:true})}${k?`<span class="pn ${k}">${s[k].indexOf(p.id)+1}</span>`:''}</button>`}).join('')}</div>
    <label class="set" style="margin-top:12px"><span>Jen sledovat<small>Obě strany hrají samy podle svých statistik</small></span><input type="checkbox" id="aau" ${s.auto?'checked':''}></label>
    <div class="stk"><button class="btn pri seal" id="fg" ${ok?'':'disabled'}>${ok?'Začít debatu':`Vyber ještě ${nd-s.a.length-s.b.length}`}</button></div>`);
    V().scrollTop=y;aBind();if($('#anw'))$('#anw').onclick=()=>{editing=null;go('new')};
    $$('[data-sz]',V()).forEach(b=>b.onclick=()=>{s.n=+b.dataset.sz;s.a=s.a.slice(0,s.n);s.b=s.b.slice(0,s.n);side=s.a.length<s.n?'a':'b';dr()});$$('[data-sd]',V()).forEach(b=>b.onclick=()=>{side=b.dataset.sd;dr()});
    $$('[data-p]',V()).forEach(b=>b.onclick=()=>{const i=b.dataset.p;Snd.p('pick');if(s.a.includes(i)){s.a=s.a.filter(x=>x!==i);side='a'}else if(s.b.includes(i)){s.b=s.b.filter(x=>x!==i);side='b'}else{if(s[side].length>=s.n)s[side].length<2?s[side]=[]:s[side].pop();s[side].push(i);if(s[side].length>=s.n&&s[side==='a'?'b':'a'].length<s.n)side=side==='a'?'b':'a'}dr()});
    if($('#aau'))$('#aau').onchange=e=>s.auto=e.target.checked;if($('#fg'))$('#fg').onclick=()=>fight(s.a.map(i=>P.find(p=>p.id===i)),s.b.map(i=>P.find(p=>p.id===i)),5,{own:true,auto:s.auto})};dr();
}

