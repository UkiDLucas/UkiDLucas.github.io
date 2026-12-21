(()=>{if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

const hero=document.querySelector('.hero'),field=document.querySelector('#field');
let edge=0,span=0
const c=document.querySelector('#moss'),ctx=c.getContext('2d'),r=new Image()
let sprite, scale
// Downsample in stages once per size so the wool and eyes remain stable in motion.
function prepare(width) {
  const pixels = Math.max(3, Math.round(width * .0235 * devicePixelRatio / 3) * 3)
  c.width = pixels
  c.height = pixels * 2 / 3
  c.style.filter = 'none'
  scale = pixels / r.naturalWidth
  sprite = r
  while (sprite.width > pixels) {
    const next = document.createElement('canvas')
    next.width = Math.max(pixels, sprite.width / 2)
    next.height = next.width * 2 / 3
    const brush = next.getContext('2d')
    brush.imageSmoothingQuality = 'high'
    brush.drawImage(sprite, 0, 0, next.width, next.height)
    sprite = next
  }
  ctx.imageSmoothingQuality = 'high'
}
new ResizeObserver(()=>{let w=Math.max(hero.clientWidth,hero.clientHeight*16/9);
let align=Number(getComputedStyle(hero).getPropertyValue("--px"));
edge=850*(1-hero.clientWidth/w)*align;
span=850*hero.clientWidth/w; if(r.naturalWidth) prepare(w)
Object.assign(field.style,{width:w+'px',height:w*9/16+'px',left:(hero.clientWidth-w)*align+'px',top:(hero.clientHeight-w*9/16)/2+'px'})}).observe(hero);


r.onload=()=>{
prepare(Math.max(hero.clientWidth,hero.clientHeight*16/9))
const start=performance.now()
function draw(t){
// Trunks in the 850-unit orchard painting. Skip trunks clipped by the viewport.
const tree = [38,98,184,264,334,388].find(tx => tx >= edge + 17)
const from = edge - 7
const to = tree ? tree - 6 : edge + Math.min(27, span * .14)
const approach = Math.max(1450, (to-from)*54)
const pause = 1250
const retreat = approach * .56
const elapsed = Math.max(0,t-start) % (approach + pause + retreat + 4800)
const forward = Math.min(1,elapsed/approach)
const back = Math.min(1,Math.max(0,(elapsed-approach-pause)/retreat))
// Ease through the last tenth of the approach, then accelerate in reverse.
const brake = Math.max(0,(forward-.9)*10)
const u = forward + .1*brake*brake*(1-brake) - back*back*(2-back)
const x = from + (to-from)*u
const y = (tree ? 310 + 22*Math.sin(Math.PI*x/436) + 2*Math.sin(x/25) : 424+4*Math.sin(u*Math.PI)) + .21*Math.sin(x*.52)
ctx.clearRect(0,0,c.width,c.height)
ctx.save();
ctx.scale(scale,scale)
ctx.fillStyle='rgba(92,76,33,.24)';
ctx.filter='blur('+ (24*scale) +'px)';
ctx.beginPath();
ctx.ellipse(766,816,430,46,0,0,Math.PI*2);
ctx.fill();
ctx.filter='none'
ctx.drawImage(sprite,0,0,1536,1024)
for(let [cx,cy,rad] of [[540,686,126],[1000,698,103]]){
ctx.save();
ctx.translate(cx,cy);
ctx.beginPath();
ctx.arc(0,0,rad,0,Math.PI*2);
ctx.clip()
ctx.rotate((x-from)/(19.975*rad/1536));
ctx.drawImage(sprite,-cx,-cy,1536,1024);
ctx.restore()}
ctx.restore()
c.style.left=(x-9.9875)/8.5+'%';
c.style.top=(y-10.61)/4.78125+'%';
c.style.opacity=.91
requestAnimationFrame(draw)}
requestAnimationFrame(draw)}
r.src='/assets/MossRover.png'

})();
