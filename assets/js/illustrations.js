// Deterministic illustrations. These indicate the topic, not measured data.
(()=>{
function art(canvas) {
 const ctx=canvas.getContext("2d"),r=canvas.getBoundingClientRect();
 if(!r.width||!r.height)return;
 let s=485;
 const rnd=()=>((s=Math.imul(s,1664525)+1013904223|0)>>>0)/4294967296;
 const {sin,exp,pow}=Math;
 const width=canvas.width=Math.round(r.width*Math.min(devicePixelRatio*1.3,2.35));
 canvas.height=Math.round(width*r.height/r.width);
 const W=1000,H=W*r.height/r.width;
 ctx.scale(width/W,width/W);
 const gradient=ctx.createLinearGradient(0,H,0,0);gradient.addColorStop(0,'#0c141a');gradient.addColorStop(1,'#0d1d26');
 ctx.fillStyle=gradient;ctx.fillRect(0,0,W,H);
 ctx.fillStyle='#7ec4cc32';
 for(let i=0;i<W;i+=34)for(let j=0;j<H;j+=34)ctx.fillRect(i+8,j+8,1.95,1.95);
 const kind=canvas.dataset.art;
 ctx.globalCompositeOperation='lighter';
 const cyan='#67e5d0',peach='#ff9760',blue='#529fe5';
 function line(points,color,weight=1,op=1){
  ctx.globalAlpha=op;ctx.strokeStyle=color;ctx.lineWidth=weight;ctx.beginPath();
  points.forEach(([x,y],i)=>{if(i)ctx.lineTo(x,y);else ctx.moveTo(x,y)});ctx.stroke()
 }
 if(kind==='sensors'||kind==='ecg'){
  for(let i=0;i<7;i++){
   const a=[];
   for(let x=0;x<=1000;x+=2){
     let f=x+i*14,dx=(f+10)%333;
     let pulse=120*exp(-pow((dx-120)/9,2))-75*exp(-pow((dx-136)/11,2))+32*exp(-pow((dx-195)/24,2));
     let y=kind==='sensors'?sin(f*.058)*sin(f*.017)*83+sin(f*.033)*42+rnd()*18:pulse+14*sin(f*.025);
     a.push([x,H*.5+(i-3)*34-y])
   }
   line(a,i===3?peach:cyan,4,i===3?.98:.31)
  }
 }else if(kind==='accelerators'){
  for(let j=0;j<3500;j++){
   let x=rnd()*W,dy=(rnd()+rnd()+rnd()-1.5)*(38+Math.abs(x-490)*.38),y=H/2+dy;
   line([[x,y],[x+5+rnd()*50,y+dy*(x-490)*.00015]],Math.abs(dy)>36?blue:peach,1+rnd()*3,.1+rnd()*.44)
  }
 }else{
  for(let j=0;j<16;j++){
   let a=[],p=0;
   for(let i=0;i<60;i++){p+=rnd()-.5;a.push([i*17,H*.71+p*18+18*sin(.4*i+j*.22)-3.3*i+(j-7)*11])}
   line(a,j===4?peach:cyan,j===4?6:3,j===4?.96:.33)
  }
 }
}
document.querySelectorAll('[data-art]').forEach(canvas => {
  if ('ResizeObserver' in window) {
    new ResizeObserver(() => art(canvas)).observe(canvas);
  } else {
    art(canvas);
    window.addEventListener('resize', () => art(canvas));
  }
});
})();
