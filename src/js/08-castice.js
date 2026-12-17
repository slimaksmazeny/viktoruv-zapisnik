/* ───────── Částice ───────── */
function makeFX(cv){
  const x=cv.getContext('2d'),P=[];let run=true,last=performance.now(),W,H;
  const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*d;cv.height=H*d;x.setTransform(d,0,0,d,0,0)};size();
  addEventListener('resize',size);
  (function loop(now){if(!run)return;const dt=Math.min(.04,Math.max(0,(now-last)/1000));last=now;x.clearRect(0,0,W,H);
    for(let i=P.length;i--;){const p=P[i];p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
      if(p.dust){if(p.y<-5)p.y=H+5;if(p.x<-5)p.x=W+5;if(p.x>W+5)p.x=-5;x.globalAlpha=.16+.28*Math.abs(Math.sin(p.t+p.r));x.fillStyle='#E9E2CF';x.beginPath();x.arc(p.x,p.y,p.s,0,7);x.fill();continue}
      p.vy+=230*dt;p.vx*=1-.7*dt;p.vy*=1-.5*dt;if(p.t>p.life||p.y>H+20){P.splice(i,1);continue}
      x.globalAlpha=Math.min(1,(p.life-p.t)*1.4);x.fillStyle=p.c;x.save();x.translate(p.x,p.y);x.rotate(p.r+p.t*p.sp);if(p.em){x.beginPath();x.arc(0,0,p.s*.45,0,7);x.fill()}else x.fillRect(-p.s/2,-p.s*.3*Math.abs(Math.cos(p.t*6+p.r)),p.s,p.s*.6*Math.abs(Math.cos(p.t*6+p.r))+.5);x.restore()}
    x.globalAlpha=1;requestAnimationFrame(loop)})(last);
  return{dust(n){for(let i=0;i<n;i++)P.push({dust:1,x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*14,vy:-6-Math.random()*16,s:.6+Math.random()*1.7,t:0,r:Math.random()*6})},
    burst(n,cols,X=W/2,Y=H*.42,f=1){for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(140+Math.random()*520)*f;P.push({x:X,y:Y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-170,s:4+Math.random()*8,c:cols[i%cols.length],t:0,life:1.8+Math.random()*2,r:Math.random()*6,sp:(Math.random()-.5)*9,em:Math.random()<.45})}},
    stop(){run=false;removeEventListener('resize',size)}}
}

