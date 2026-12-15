// Run from the repository root with Chrome and playwright-core available:
// node _scripts/social-cards.cjs [optional /page/url/ ...]
// Commit the resulting JPEGs alongside the entries in _data/social_cards.json.
// These are original illustrations, not plots of experimental data.
const { chromium } = require('playwright-core');
const fs = require('node:fs');
const cards = require('../_data/social_cards.json');
const routes = process.argv.length > 2 ? process.argv.slice(2) : Object.keys(cards);
const root = 'images/social';
const fonts = fs.readFileSync('_includes/site/style.html', 'utf8').split('<style>')[0];
const profile = 'data:image/jpeg;base64,' + fs.readFileSync('images/profile_site.jpg').toString('base64');

const template = `<!doctype html><html lang="en"><meta charset="utf-8">${fonts}
<style>
  body { margin:0; background:#0c1822; color:#f6f6ef; font-family:Inter,sans-serif; }
  #frame { position:relative; width:1200px; height:630px; overflow:hidden; }
  canvas { position:absolute; right:-125px; top:0; width:820px; height:630px; }
  canvas[data-art] { width:1050px; right:-235px; }
  #frame::after { content:''; position:absolute; inset:0;
    background:linear-gradient(90deg,#0c1822 41%,#0c1822f2 49%,#0c1822cb 56%,transparent 67%); }
  #copy { position:relative; z-index:1; height:100%; margin-left:76px; width:611px;
    display:grid; grid-template-rows:142px 1fr 139px; }
  #label { align-self:end; font:500 23px/1.4 'JetBrains Mono'; letter-spacing:1.6px;
    color:#7ce4d2; text-transform:uppercase; white-space:nowrap; }
  h1 { margin:0; align-self:center; font:600 86px/1.075 'Source Serif 4'; letter-spacing:-.026em;
    text-wrap:balance; }
  #author { font-size:28px; line-height:1.36; text-wrap:balance; font-weight:500; color:#c3d0dd; }
  #author::before { content:''; display:block; margin-bottom:19px; width:56px; height:4px; background:#ffa776; }
  #photo { display:none; position:absolute; z-index:1; width:414px; height:414px;
    right:80px; top:108px; border-radius:28px; object-fit:cover; }
  .portrait #photo { display:block; }
  .portrait #copy { width:572px; }
  .portrait h1 { font-size:92px; }
  .portrait #author { max-width:540px; transform:translateY(-14px); }
</style>
<div id="frame"><canvas width="1640" height="1260"></canvas><img id="photo" alt="" src="${profile}">
  <div id="copy"><div id="label"></div><h1></h1><div id="author"></div></div>
</div></html>`;

function draw({art, title, label, home, seed}) {
  const el = id => document.getElementById(id);
  el('frame').className = art;
  el('label').textContent = label;
  el('author').textContent = home ? 'Statistical physics, turbulence & machine learning' : 'Guru Kalyan Jayasingh';
  const heading = document.querySelector('h1');
  heading.textContent = title;
  for (let n = parseFloat(getComputedStyle(heading).fontSize); n > 42; n--) {
    heading.style.fontSize = n + 'px';
    if (heading.offsetHeight <= 265 && heading.scrollWidth <= heading.clientWidth) break;
  }
  if (heading.offsetHeight > 265 || heading.scrollWidth > heading.clientWidth ||
      el('label').scrollWidth > el('copy').clientWidth || el('copy').offsetWidth > 611) {
    throw Error('Card copy overflows: ' + title);
  }
  const canvas = document.querySelector('canvas');
  if (['ecg','sensors','housing','accelerators'].includes(art)) {
    canvas.dataset.art = art;
    return true; // use the site's project illustrations
  }
  const c = canvas.getContext('2d');
  c.scale(2, 2);
  const {sin, cos, PI, exp} = Math;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const mint = '#62e6d1', orange = '#ff9e66', sky = '#72acff';
  c.fillStyle = '#83d8ec38';
  for (let y=15; y<630; y+=30) for(let x=0; x<820; x+=30) c.fillRect(x,y,2,2);
  c.translate(413,315);
  c.globalCompositeOperation = 'lighter';
  const phase = 2*PI*rand();
  function curve(fn, color, opacity, weight=1.5) {
    c.strokeStyle = color; c.globalAlpha = opacity; c.lineWidth = weight; c.beginPath();
    for (let i=0; i<=450; i++) c.lineTo(...fn(i/450));
    c.stroke();
  }
  if (art === 'spectrum' || art === 'fractal' || art === 'domains') {
    const vertices = [[0,-236],[-224,174],[224,174]];
    let x = 0, y = 0;
    c.rotate(-.2);
    for (let i=0; i<18000; i++) {
      if (art === 'fractal') {
        const [a,b] = vertices[Math.floor(rand()*3)];
        x = (x+a)/2; y = (y+b)/2;
      } else {
        x = (rand()-.5)*465; y = (rand()-.5)*465;
        if (x*x+y*y>230*230 || (art==='spectrum' && i>1900)) continue;
      }
      const f = sin(.042*x + cos(.05*y))+cos(.038*y + sin(.035*x))+sin(.05*x+.06*y);
      c.fillStyle = (art==='domains' ? f>0 : x>94) ? orange : mint;
      c.globalAlpha = .23 + .58*rand();
      c.beginPath(); c.arc(x,y,(art==='spectrum' ? 3.1 : 1.9)*rand()+.6,0,2*PI); c.fill();
    }
    if (art==='spectrum') curve(t=>[94,t*554-277],orange,.85,2);
  } else if (art === 'torus' || art === 'field') {
    c.rotate(-.38);
    for (let i=0; i<102; i++) {
      const a=2*PI*i/102;
      curve(t=>{
        const b=2*PI*t, r=150+81*cos(b);
        const z=art==='field'? 77*cos(2*a+phase)*cos(b)+65*sin(3*a+phase) : 82*sin(b);
        return [r*cos(a), .66*r*sin(a)+z];
      }, sin(a+phase)>.48?orange:mint, .25+.35*(1+sin(a))/2, 1.8);
    }
  } else {
    c.rotate(art==='waves' ? -.55 : -.19);
    for(let i=0; i<135; i++) {
      const v=i-67;
      curve(t=>{
        let x = 1000*t-500, y = 2.85*v;
        if (art === 'flow' || art === 'billows') {
          const dx=art==='billows' ? 230 : 370;
          const center=Math.round(x/dx)*dx, u=x-center;
          const theta=(art==='billows' ? 7 : 5.2+sin(phase))*cos(PI*u/dx)**2*exp(-y*y/(dx*dx*.11));
          return [center+u*cos(theta)-y*sin(theta), u*sin(theta)+y*cos(theta)];
        }
        return [x, y*.8+92*sin(.012*x+v*.034+phase)+43*cos(x*.016-v*.018)];
      },v>4?mint:v < -12?sky:orange, .14+.48*rand(), i%9===0?2.6:1.25);
    }
  }
  return false;
}

(async () => {
  fs.mkdirSync(root, {recursive:true});
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const page = await browser.newPage({viewport:{width:1200,height:630}});
    for (const route of routes) {
      if (!cards[route]) throw Error('Missing card for '+route);
      const slug = route.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'home';
      const seed = [...slug].reduce((v,ch)=>Math.imul(v,31)+ch.charCodeAt(0),7);
      await page.setContent(template);
      await page.evaluate(async () => {
        const faces = await Promise.all(['600 80px "Source Serif 4"','500 23px "JetBrains Mono"','500 28px Inter'].map(f=>document.fonts.load(f)));
        if (faces.some(list=>!list.length)) throw Error('Site fonts unavailable');
        await document.querySelector('img').decode();
      });
      const project = await page.evaluate(draw, {...cards[route], home:route==='/', seed});
      if (project) {
        await page.addScriptTag({path:'assets/js/illustrations.js'});
        await page.waitForFunction(()=>document.querySelector('canvas').width!==1640);
      }
      await page.screenshot({path:root+'/'+slug+'.jpg', type:'jpeg', quality:93});
    }
    console.log('Rendered', routes.length, 'share cards.');
  } finally { await browser.close(); }
})().catch(err=>{ console.error(err); process.exitCode=1; });
