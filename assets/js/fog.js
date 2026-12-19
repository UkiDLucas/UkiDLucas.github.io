// Cloudy edge: soft puffs along the top and both sides, the same all the way round the corners.
function cloudEdge(el){
  const w=el.offsetWidth,h=el.offsetHeight,k=.25,small=w<700,vh=innerHeight,E=Math.min(small?70:140,vh*.1),R=small?60:130,S=small?12:45;
  const c=document.createElement('canvas');c.width=Math.ceil(w*k);c.height=Math.ceil(h*k);
  const x=c.getContext('2d');x.scale(k,k);x.filter='blur('+Math.min(13,vh*.012)+'px)';x.fillStyle='#000';
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  const L=S,T=E,Rr=w-S;
  x.beginPath();x.globalAlpha=.45;x.beginPath();x.roundRect(L+(small?10:45),T+60,Rr-L-(small?20:90),h,R);x.fill();x.globalAlpha=1;x.beginPath();x.roundRect(L+(small?20:105),T+Math.min(small?80:150,vh*.12),Rr-L-(small?40:210),h,R);x.fill();
  const pts=[];
  for(let y=h;y>T+R;y-=34)pts.push([L,y]);
  for(let a=Math.PI;a<=1.5*Math.PI;a+=.28)pts.push([L+R+R*Math.cos(a),T+R+R*Math.sin(a)]);
  for(let xx=L+R;xx<Rr-R;xx+=34)pts.push([xx,T]);
  for(let a=1.5*Math.PI;a<=2*Math.PI;a+=.28)pts.push([Rr-R+R*Math.cos(a),T+R+R*Math.sin(a)]);
  for(let y=T+R;y<h;y+=34)pts.push([Rr,y]);
  for(const [px,py] of pts){const r=26+rnd()*40;x.globalAlpha=.08+rnd()*.2;x.beginPath();x.arc(px+(rnd()-.5)*14,py+(rnd()-.5)*14,r,0,7);x.fill();}
  const u='url('+c.toDataURL()+')';el.style.webkitMaskImage=u;el.style.maskImage=u;
}
let t;const sheet=document.querySelector('.sheet');
if(sheet){cloudEdge(sheet);new ResizeObserver(()=>{clearTimeout(t);t=setTimeout(()=>cloudEdge(sheet),150)}).observe(sheet);addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>cloudEdge(sheet),150)});}
