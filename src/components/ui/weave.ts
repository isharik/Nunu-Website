import {ornament} from './ornament';

export function embroideryWidth(width:number,height:number) {
  return 432*Math.min(width/510,height/420,Math.max(width/1000,.91));
}

// Sample the very same curves used by the banner. Each short length of
// thread has a dark contact edge and a raised ridge catching the light.
function prepareStitches() {
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  return ornament.map(({d,transform,start,duration})=>{
    path.setAttribute('d',d);
    path.setAttribute('transform',transform);
    const matrix=path.transform.baseVal.consolidate()!.matrix;
    const length=path.getTotalLength();
    const count=Math.ceil(length/4.5);
    const holes=Array.from({length:count+1},(_,i)=>
      path.getPointAtLength(i*length/count).matrixTransform(matrix));
    return {holes,start,duration,count,sewn:0};
  });
}

function stitch(c:CanvasRenderingContext2D,a:DOMPoint,b:DOMPoint) {
  c.save();
  c.translate(a.x,a.y);
  c.rotate(Math.atan2(b.y-a.y,b.x-a.x));
  const end=Math.hypot(b.x-a.x,b.y-a.y);
  c.beginPath();
  c.moveTo(-.45,0);
  c.quadraticCurveTo(end*.55,-1.85,end+.45,0);
  c.quadraticCurveTo(end*.55,1.85,-.45,0);
  c.strokeStyle='#4e3019';
  c.lineWidth=2.1;
  c.stroke();
  c.strokeStyle='#d5a862';
  c.lineWidth=1.35;
  c.stroke();
  c.beginPath();
  c.moveTo(.25,-.15);
  c.quadraticCurveTo(end*.5,-1.6,end-.4,-.25);
  c.strokeStyle='#fff0bc';
  c.lineWidth=.8;
  c.stroke();
  c.restore();
}

export function createEmbroidery(canvas:HTMLCanvasElement) {
  const c=canvas.getContext('2d');
  if(!c)return;
  const ratio=Math.min(devicePixelRatio,2,2200/Math.max(canvas.clientWidth,canvas.clientHeight));
  const w=canvas.width=Math.round(canvas.clientWidth*ratio);
  const h=canvas.height=Math.round(canvas.clientHeight*ratio);
  const unit=ratio*embroideryWidth(canvas.clientWidth,canvas.clientHeight)/432;
  const band=document.createElement('canvas');
  band.width=Math.ceil(432*unit*2);
  band.height=Math.ceil(80*unit*2);
  const thread=band.getContext('2d')!;
  thread.setTransform(2*unit,0,0,2*unit,band.width/2,band.height/2);
  thread.lineCap='round';
  const parts=prepareStitches();

  return (progress:number)=>{
    c.clearRect(0,0,w,h);
    c.save();
    c.translate(w/2,h/2);
    c.scale(unit,unit);
    for(const part of parts) {
      const t=Math.max(0,Math.min(1,(progress-part.start)/part.duration));
      const target=Math.round(part.count*t);
      while(part.sewn<target) {
        stitch(thread,part.holes[part.sewn],part.holes[part.sewn+1]);
        part.sewn++;
      }
    }
    c.drawImage(band,-216,-40,432,80);
    const knot=c.createRadialGradient(-1,-2,0,0,0,5);
    knot.addColorStop(0,'#ffedbb');
    knot.addColorStop(.6,'#cda25e');
    knot.addColorStop(1,'#774720');
    c.fillStyle=knot;
    c.beginPath();
    c.arc(0,0,5*Math.min(1,progress*16),0,2*Math.PI);
    c.fill();
    c.restore();
  };
}
