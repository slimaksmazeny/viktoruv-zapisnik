/* ───────── SVG portrét ───────── */
const AV={
 skin:{n:'Odstín pleti',c:[['#FBE3D3','#EBBFA6','Porcelánová'],['#F3CDB0','#DDA683','Světlá'],['#E3B08A','#C68A61','Medová'],['#C98F65','#A66D45','Olivová'],['#9A6440','#774729','Karamelová'],['#633D29','#46281A','Tmavá']]},
 hair:{n:'Účes',o:['Dlouhé rovné','Vlnité vlny','Vysoký culík','Drdol','Mikádo','Copánky','Ofina']},
 hc:{n:'Barva vlasů',c:[['#EBDDBD','#C6B187','Platinová blond'],['#D0A055','#A37631','Medová blond'],['#8A4F2C','#613319','Kaštanová'],['#4A3024','#2E1C14','Tmavě hnědá'],['#1E1D24','#45434F','Havraní černá'],['#BD5626','#8A3812','Zrzavá'],['#6A1D31','#450F1D','Vínová'],['ombre','#5A3A26','Ombré']]},
 eye:{n:'Barva očí',c:[['#5B3820','','Hnědé'],['#4E86B0','','Modré'],['#5B8A58','','Zelené'],['#7D8790','','Šedé'],['#A0702A','','Jantarové']]},
 lip:{n:'Výraz / Rty',o:['Jemný úsměv','Neutrální pohled','Plné rudé rty','Široký úsměv']},
 fit:{n:'Oblečení / Výstřih',o:['Tílko na ramínka','Halenka do V','Rolák','Sako']},
 acc:{n:'Doplňky',o:['Žádné','Zlaté kruhy','Brýle','Choker','Korunka']}
};
const avLen=k=>(AV[k].c||AV[k].o).length;
const randAvatar=()=>Object.fromEntries(Object.keys(AV).map(k=>[k,Math.floor(Math.random()*avLen(k))]));
const avCache=new Map();
/* X.cut = bez pozadí, X.e oči (happy, half, closed), X.b obočí (ang, sad), X.m ústa (grin, flat, frown, yawn) */
function avatarSVG(a,X={}){
  const [sk,sd]=AV.skin.c[a.skin], [h0,hd]=AV.hc.c[a.hc], eye=AV.eye.c[a.eye][0], H=h0==='ombre'?'url(#om)':h0, hs=a.hair;
  const S=(d,w=2,o=.55)=>`<path d="${d}" fill="none" stroke="${hd}" stroke-width="${w}" stroke-linecap="round" opacity="${o}"/>`;
  const F=d=>`<path d="${d}" fill="${H}"/>`;
  const longBack='M200 88C122 86 104 150 106 226C108 300 100 372 92 430C126 452 160 446 200 446C240 446 274 452 308 430C300 372 292 300 294 226C296 150 278 86 200 88Z';
  const wavyBack='M200 84C120 82 96 142 102 206C106 240 78 262 86 304C92 334 66 356 80 398C92 436 142 448 200 440C258 448 308 436 320 398C334 356 308 334 314 304C322 262 294 240 298 206C304 142 280 82 200 84Z';
  const part='M200 100C146 94 112 134 113 206C114 250 112 300 106 352C116 356 124 354 130 348C132 310 130 280 131 246C137 208 160 168 201 141C240 168 263 208 269 246C270 280 268 310 270 348C276 354 284 356 294 352C288 300 286 250 287 206C288 134 254 94 200 100Z';
  const slick='M200 102C148 100 121 136 124 208L132 214C134 184 152 157 200 152C248 157 266 184 268 214L276 208C279 136 252 100 200 102Z';
  let back='',front='';
  if(hs===0){back=F(longBack);front=F(part)+S('M122 190C122 250 119 300 115 345')+S('M278 190C278 250 281 300 285 345')+S('M196 106C158 116 134 152 128 200',1.6,.4)+S('M204 106C242 116 266 152 272 200',1.6,.4)}
  if(hs===1){back=F(wavyBack)+S('M96 300C110 330 84 360 102 400',3)+S('M304 300C290 330 316 360 298 400',3);
    front=F('M188 99C136 98 106 138 110 206C114 238 92 262 100 300C106 326 92 344 100 372C118 384 132 366 128 342C122 316 138 296 133 268C130 244 134 214 150 188C166 164 186 150 196 136C226 160 262 186 268 244C272 280 266 300 274 330C280 356 270 374 288 382C308 372 300 346 300 322C300 296 306 268 292 240C284 222 290 206 288 190C282 128 244 92 188 99Z')+S('M184 106C146 118 124 152 121 206C122 240 104 268 111 302',2.2)+S('M206 112C250 132 276 170 279 216C282 250 292 270 288 310',2.2)}
  if(hs===2){back=F('M226 96C262 34 330 64 330 138C330 214 348 268 322 344C306 324 304 290 298 250C292 196 284 142 236 124Z')+S('M256 84C300 84 310 130 310 180C310 230 326 270 322 320',2.4);
    front=F(slick)+S('M132 182C142 142 176 116 222 106')+S('M268 182C262 150 246 124 228 108')+`<rect x="212" y="84" width="34" height="18" rx="8" transform="rotate(24 229 93)" fill="#D4AF37"/>`}
  if(hs===3){back=`<circle cx="200" cy="76" r="41" fill="${H}"/>`+S('M172 70C184 46 222 48 230 72',2.4)+S('M176 90C196 106 220 98 226 78',2.4)+S('M190 66C200 58 212 64 212 76',2.4);
    front=F(slick)+S('M134 180C144 144 168 118 194 108')+S('M266 180C256 144 232 118 206 108')+S('M130 206C124 226 126 244 132 258',2.4,.9)+S('M270 206C276 226 274 244 268 258',2.4,.9)}
  if(hs===4){back=F('M200 90C120 88 102 148 106 214C108 250 98 280 102 306C134 322 266 322 298 306C302 280 292 250 294 214C298 148 280 88 200 90Z');
    front=F('M206 99C146 92 110 134 112 206C113 246 104 276 104 304C118 312 134 310 142 300C134 272 130 246 133 226C142 190 180 168 214 138C244 160 264 196 267 226C270 246 266 272 258 300C266 310 282 312 296 304C296 276 287 246 288 206C290 134 258 100 206 99Z')+S('M208 106C160 122 126 158 122 210C122 244 116 270 116 296')+S('M220 108C256 122 276 160 278 210C278 244 284 270 284 296')}
  if(hs===5){const br=(x,d)=>[0,1,2,3,4,5].map(i=>`<ellipse cx="${x+d*i*2.5}" cy="${276+i*26}" rx="${19-i*1.3}" ry="17" fill="${H}" stroke="${hd}" stroke-width="2"/>`).join('')+`<rect x="${x+d*14-11}" y="424" width="22" height="9" rx="4" fill="#D4AF37"/><path d="M${x+d*14-9} 433Q${x+d*14} 466 ${x+d*14+9} 433Z" fill="${H}"/>`;
    back=F('M200 94C130 92 112 146 114 216C114 240 110 256 112 270L288 270C290 256 286 240 286 216C288 146 270 92 200 94Z');
    front=F('M200 100C148 98 118 136 120 206L122 264C134 262 136 236 135 212C142 186 164 160 200 138C236 160 258 186 265 212C264 236 266 262 278 264L280 206C282 136 252 98 200 100Z')+S('M196 106C162 116 138 146 130 196')+S('M204 106C238 116 262 146 270 196')+br(118,-1)+br(282,1)}
  if(hs===6){back=F(longBack);
    front=F('M200 98C142 94 110 136 112 212C113 256 112 300 107 350C116 354 124 352 130 346C132 306 130 270 133 236L139 190C158 199 180 202 200 202C220 202 242 199 261 190L267 236C270 270 268 306 270 346C276 352 284 354 293 350C288 300 287 256 288 212C290 136 258 94 200 98Z')+[154,170,186,202,218,234,248].map(x=>S(`M${200+(x-200)*.55} 118Q${200+(x-200)*.95} 150 ${x} 194`,1.8,.45)).join('')+S('M121 200C122 250 119 300 115 342')+S('M279 200C278 250 281 300 285 342')}
  const bodyD='M42 500C46 426 92 396 158 378C176 373 178 360 178 340L178 268L222 268L222 340C222 360 224 373 242 378C308 396 354 426 358 500Z';
  const fit=[
    `<path d="M92 500C98 466 110 446 139 432Q200 474 261 432C290 446 302 466 308 500Z" fill="#17171C"/><path d="M140 436L146 380M260 436L254 380" stroke="#17171C" stroke-width="8"/><path d="M139 432Q200 474 261 432" fill="none" stroke="#D4AF37" stroke-width="2" opacity=".7"/>`,
    `<path d="M42 500C46 426 92 396 158 378L166 374L200 462L234 374L242 378C308 396 354 426 358 500Z" fill="#1F5A48"/><path d="M166 374L200 462L234 374" fill="none" stroke="#123B2F" stroke-width="5"/><path d="M110 500Q116 460 104 428M290 500Q284 460 296 428" stroke="#123B2F" stroke-width="2.5" fill="none"/>`,
    `<path d="M42 500C46 426 92 396 158 378Q200 396 242 378C308 396 354 426 358 500Z" fill="#E6DCCB"/><path d="M169 322Q200 340 231 322L238 380Q200 402 162 380Z" fill="#EFE7D9"/><path d="M165 360Q200 380 235 360M108 500Q114 462 104 430M292 500Q286 462 296 430" stroke="#C4B69D" stroke-width="2.5" fill="none"/>`,
    `<path d="M150 400Q200 452 250 400L262 500L138 500Z" fill="#F0E8DC"/><path d="M42 500C46 426 92 396 158 378L150 412L186 500Z" fill="#202027"/><path d="M358 500C354 426 308 396 242 378L250 412L214 500Z" fill="#202027"/><path d="M158 378L136 432L154 438L148 450L188 500L166 400Z" fill="#33333D"/><path d="M242 378L264 432L246 438L252 450L212 500L234 400Z" fill="#33333D"/>`
  ][a.fit];
  const LA='fill="none" stroke="#1B1210" stroke-width="3.8" stroke-linecap="round"',op=`<path d="M-17 2C-9 -10 8 -11 17 -2C10 8 -8 10 -17 2Z" fill="#FFFDFA"/><circle cy="-1" r="7.6" fill="${eye}"/><circle cy="-1" r="3.6" fill="#120C0A"/><circle cx="2.6" cy="-4" r="2" fill="#fff"/>`;
  const eyeP={happy:`<path d="M-18 5C-10 -9 9 -10 19 4" ${LA}/>`,closed:`<path d="M-18 -1C-9 8 9 8 19 -3" ${LA}/>`,half:`${op}<path d="M-22 -15H24V-3C9 -5 -8 -4 -20 3Z" fill="${sk}"/><path d="M-18 2C-8 -4 9 -5 20 -3" ${LA}/>`}[X.e]||`${op}<path d="M-18 3C-10 -11 8 -13 20 -5" fill="none" stroke="#1B1210" stroke-width="3.6" stroke-linecap="round"/>`;
  const E=(x,m)=>`<g transform="translate(${x} 212) scale(${m} 1)">${m<0?eyeP.replace('cx="2.6"','cx="-2.6"'):eyeP}<path d="${{ang:'M-21 -14C-9 -19 8 -27 20 -31',sad:'M-21 -32C-9 -31 8 -27 20 -19'}[X.b]||'M-20 -22C-8 -31 8 -31 20 -23'}" fill="none" stroke="${a.hc===0||a.hc===1?'#7A5A34':a.hc===4?'#1E1D24':hd}" stroke-width="4.4" stroke-linecap="round" opacity=".88"/></g>`;
  const lc=['#B9575A','#A85A55','#A3182B','#B4474F'][a.lip];
  const lip={flat:`<path d="M181 261C189 255 195 254 200 257C205 254 211 255 219 261C211 269 189 269 181 261Z" fill="${lc}"/><path d="M181 261L219 261" stroke="#5E2326" stroke-width="1.8" stroke-linecap="round"/>`,frown:`<path d="M181 268Q200 250 219 268Q200 262 181 268Z" fill="${lc}" stroke="${lc}" stroke-width="4" stroke-linejoin="round"/>`,yawn:`<ellipse cx="200" cy="266" rx="13" ry="17" fill="#4B0712" stroke="${lc}" stroke-width="5"/><path d="M192 277Q200 270 208 277Q200 283 192 277Z" fill="#D9707A"/>`,grin:`<path d="M170 251Q200 261 230 251Q224 281 200 281Q176 281 170 251Z" fill="${lc}"/><path d="M176 255Q200 263 224 255Q217 270 200 270Q183 270 176 255Z" fill="#fff"/>`}[X.m]||[
    `<path d="M179 260C188 254 195 253 200 256C205 253 212 254 221 260C212 271 188 271 179 260Z" fill="${lc}"/><path d="M177 258Q200 268 223 258" fill="none" stroke="#5E2326" stroke-width="1.9" stroke-linecap="round"/>`,
    `<path d="M181 261C189 255 195 254 200 257C205 254 211 255 219 261C211 269 189 269 181 261Z" fill="${lc}"/><path d="M181 261L219 261" stroke="#5E2326" stroke-width="1.8" stroke-linecap="round"/>`,
    `<path d="M176 261C186 250 195 249 200 253C205 249 214 250 224 261C213 276 187 276 176 261Z" fill="${lc}"/><path d="M177 261Q200 265 223 261" fill="none" stroke="#4B0712" stroke-width="2"/><path d="M191 269Q200 272 209 269" stroke="#fff" stroke-width="2" opacity=".4" fill="none" stroke-linecap="round"/>`,
    `<path d="M173 253Q200 261 227 253Q221 277 200 277Q179 277 173 253Z" fill="${lc}"/><path d="M179 257Q200 263 221 257Q215 268 200 268Q185 268 179 257Z" fill="#fff"/>`
  ][a.lip];
  const acc=['',
    `<g fill="none" stroke="#DDB945" stroke-width="4.5"><circle cx="129" cy="258" r="15"/><circle cx="271" cy="258" r="15"/></g>`,
    `<g fill="rgba(255,255,255,.1)" stroke="#191512" stroke-width="4"><rect x="146" y="194" width="48" height="39" rx="16"/><rect x="206" y="194" width="48" height="39" rx="16"/><path d="M194 208Q200 203 206 208M146 206L133 202M254 206L267 202" fill="none"/></g>`,
    `<path d="M177 331Q200 344 223 331L223 343Q200 356 177 343Z" fill="#121215"/><circle cx="200" cy="354" r="5.5" fill="#D4AF37"/>`,
    `<path d="M146 122L138 72L168 96L200 56L232 96L262 72L254 122Q200 104 146 122Z" fill="#DDB945" stroke="#8F6D17" stroke-width="2"/><circle cx="200" cy="90" r="6" fill="#2A8F6C"/><circle cx="166" cy="104" r="4" fill="#fff"/><circle cx="234" cy="104" r="4" fill="#fff"/>`
  ][a.acc];
  return `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="600" viewBox="0 0 400 500"><defs><radialGradient id="bg" cx=".5" cy=".36" r=".8"><stop stop-color="#575049"/><stop offset=".6" stop-color="#2B2827"/><stop offset="1" stop-color="#151416"/></radialGradient><linearGradient id="om" gradientUnits="userSpaceOnUse" x1="0" y1="110" x2="0" y2="420"><stop stop-color="#3E281D"/><stop offset=".4" stop-color="#6E472B"/><stop offset="1" stop-color="#DDB679"/></linearGradient><linearGradient id="fs" x1="0" x2="1"><stop offset=".5" stop-color="${sd}" stop-opacity="0"/><stop offset="1" stop-color="${sd}" stop-opacity=".55"/></linearGradient></defs>${X.cut?'':'<rect width="400" height="500" fill="url(#bg)"/><circle cx="200" cy="206" r="158" fill="none" stroke="#D4AF37" stroke-opacity=".22" stroke-width="1.5"/>'}${back}<path d="${bodyD}" fill="${sk}" ${a.fit?'transform="translate(200 0) scale(.97 1) translate(-200 4)"':""}/><path d="M178 284Q200 322 222 284L222 318Q200 344 178 312Z" fill="${sd}" opacity=".75"/><path d="M150 400Q172 392 188 404M250 400Q228 392 212 404" fill="none" stroke="${sd}" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>${fit}${hs===2||hs===3?`<ellipse cx="132" cy="222" rx="9" ry="16" fill="${sd}"/><ellipse cx="268" cy="222" rx="9" ry="16" fill="${sd}"/>`:""}<path d="M133 190C133 118 267 118 267 190C267 236 254 264 227 288C212 301 188 301 173 288C146 264 133 236 133 190Z" fill="${sk}"/><path d="M133 190C133 118 267 118 267 190C267 236 254 264 227 288C212 301 188 301 173 288C146 264 133 236 133 190Z" fill="url(#fs)"/><ellipse cx="156" cy="240" rx="15" ry="9" fill="#D9604F" opacity=".17"/><ellipse cx="244" cy="240" rx="15" ry="9" fill="#D9604F" opacity=".17"/>${E(170,-1)}${E(230,1)}<path d="M204 216C206 228 211 234 208 239C204 243 197 243 193 240" fill="none" stroke="${sd}" stroke-width="2.6" stroke-linecap="round"/>${lip}${front}${acc}</svg>`;
}
function portraitSrc(p){
  if(p.photo)return p.photo;
  const k=JSON.stringify(p.avatar);
  if(!avCache.has(k)){if(avCache.size>150)avCache.clear();avCache.set(k,'data:image/svg+xml,'+encodeURIComponent(avatarSVG(p.avatar)))}
  return avCache.get(k);
}

