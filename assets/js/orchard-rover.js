(()=>{if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

const hero=document.querySelector('.hero'),field=document.querySelector('#field');
let edge=0,span=0;
new ResizeObserver(()=>{let w=Math.max(hero.clientWidth,hero.clientHeight*16/9);
let align=Number(getComputedStyle(hero).getPropertyValue("--px"));
edge=850*(1-hero.clientWidth/w)*align;
span=850*hero.clientWidth/w;
Object.assign(field.style,{width:w+'px',height:w*9/16+'px',left:(hero.clientWidth-w)*align+'px',top:(hero.clientHeight-w*9/16)/2+'px'})}).observe(hero);


const c=document.querySelector('#moss'),ctx=c.getContext('2d'),r=new Image()
r.onload=()=>{
const start=performance.now()
function draw(t){
const from=edge-6,near=edge>336,to=near?edge+span*.69:Math.min(402,edge+span*.86)
const duration=Math.max(9000,(to-from)*62)
const elapsed=Math.max(0,t-start)%(2*duration+3600)
const phase=Math.max(0,Math.min(1,elapsed/duration,(2*duration+2200-elapsed)/duration))
const u=phase<.8?phase:phase+.2*((phase-.8)*5)**2*(1-(phase-.8)*5)
const x=from+(to-from)*u
const y=(near?424+4*Math.sin(u*Math.PI):310+22*Math.sin(Math.PI*x/436)+2*Math.sin(x/25))+.21*Math.sin(x*.52)
ctx.clearRect(0,0,384,256)
ctx.save();
ctx.scale(.25,.25)
ctx.fillStyle='rgba(92,76,33,.24)';
ctx.filter='blur(6px)';
ctx.beginPath();
ctx.ellipse(766,816,430,46,0,0,Math.PI*2);
ctx.fill();
ctx.filter='none'
ctx.drawImage(r,0,0)
for(let [cx,cy,rad] of [[540,686,126],[1000,698,103]]){
ctx.save();
ctx.translate(cx,cy);
ctx.beginPath();
ctx.arc(0,0,rad,0,Math.PI*2);
ctx.clip()
ctx.rotate((x-from)/(19.975*rad/1536));
ctx.drawImage(r,-cx,-cy);
ctx.restore()}
ctx.restore()
c.style.left=(x-9.9875)/8.5+'%';
c.style.top=(y-10.61)/4.78125+'%';
c.style.opacity=.91
requestAnimationFrame(draw)}
requestAnimationFrame(draw)}
r.src='/assets/MossRover.png'

})();
