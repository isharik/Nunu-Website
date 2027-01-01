type Stitch = { x:number; y:number; length:number; at:number; gold:boolean };
const width=1200, height=490;
const slant=.39;
const pullTime=185;
const title='The Luxury Edit';

// Shear the artwork before scanning. Undoing that shear on the thread
// gives a diagonal satin stitch while preserving the original outlines.
function sample(mark:HTMLImageElement,portrait:boolean){
  const mask=document.createElement('canvas');
  mask.width=width*2;
  mask.height=(height+width*slant)*2;
  const ink=mask.getContext('2d',{willReadFrequently:true})!;
  ink.setTransform(2,2*slant,0,2,0,0);
  const logoWidth=portrait?192:144;
  ink.drawImage(mark,(width-logoWidth)/2-4,portrait?20:53,logoWidth,logoWidth*68/106);
  ink.font='180px "Cormorant Garamond",serif';
  ink.textAlign='center';
  ink.letterSpacing='-5px';
  ink.fillText(title,width/2,337,1110);
  const pixels=ink.getImageData(0,0,mask.width,mask.height).data;
  const stitches:Stitch[]=[];
  for(let row=0;row<mask.height;row+=5){
    let first=-1;
    for(let col=0;col<mask.width;col++){
      const index=(row*mask.width+col)*4;
      if(pixels[index+3]>85 && pixels[index]<200){
        if(first===-1)first=col;
        continue;
      }
      if(first===-1)continue;
      const length=(col-first)/2;
      const pieces=Math.ceil(length/20);
      for(let j=0;j<pieces;j++){
        const x=first/2+length*j/pieces;
        const y=row/2-slant*x;
        const gold=y<160;
        // The leaf and initials form first. Offsetting adjacent letters
        // lets the needlework advance across several strokes at once.
        const at=gold ? 110+3.1*(x-490)+1.6*y
          : 480+1.12*x+3.35*(y-175)+22*Math.sin(x*.09);
        stitches.push({x,y,length:length/pieces,at,gold});
      }
      first=-1;
    }
  }
  return stitches.sort((a,b)=>a.at-b.at);
}

const brass=['#533316','#a47130','#ffe4a3'];
const walnut=['#20150f','#603b24','#d2a571'];

function sew(c:CanvasRenderingContext2D,s:Stitch){
  const {x,y,length,gold}=s;
  const colors=gold?brass:walnut;
  const bend=.25+Math.min(1,length/15)*.62;
  const shine=.69+.24*Math.sin(y*.12+x*.03);
  for(let layer=0;layer<3;layer++){
    const offset=[.61,0,-.55][layer];
    c.beginPath();
    c.moveTo(x,y+offset);
    c.quadraticCurveTo(x+length*.5,y-slant*length*.5+offset-bend,x+length,y-slant*length+offset);
    c.strokeStyle=colors[layer];
    c.lineWidth=[2.72,1.9,.77][layer];
    c.globalAlpha=layer===2?shine:1;
    c.stroke();
  }
}

// Anchor the loose silk in actual punctures. Sample these less frequently
// than the stitches so the thread follows the lettering without jittering.
function guide(stitches:Stitch[],gold:boolean){
  const anchors:Stitch[]=[];
  for(const s of stitches){
    if(s.gold!==gold || s.length<4)continue;
    const last=anchors.at(-1);
    if(!last || s.at-last.at>128)anchors.push(s);
  }
  return (c:CanvasRenderingContext2D,time:number)=>{
    const i=anchors.findIndex(s=>s.at>time);
    if(i<1)return;
    const a=anchors[i-1],b=anchors[i];
    const p=(time-a.at)/(b.at-a.at);
    const glide=p*p*(3-2*p);
    const x=a.x+(b.x-a.x)*glide,y=a.y+(b.y-a.y)*glide;
    const slack=Math.sin(Math.PI*p);
    const reach=Math.min(1196-x,gold?220:360);
    const lift=(gold?32:68)*(1+.22*slack);
    c.save();
    c.globalAlpha=Math.min(1,(time-anchors[0].at)/110,(anchors[anchors.length-1].at-time)/145);
    const strand=c.createLinearGradient(x,y,x+reach,y);
    strand.addColorStop(0,gold?'#84521c':'#50301d');
    strand.addColorStop(.28,gold?'#be9148':'#9b6c40');
    strand.addColorStop(.6,'#79502ab0');
    strand.addColorStop(1,'#79502a00');
    c.beginPath();
    c.moveTo(x,y);
    c.bezierCurveTo(x+reach*.13,y-lift*1.9,x+reach*.27,y-lift,x+reach*.43,y-lift*.64);
    c.bezierCurveTo(x+reach*.72,y+lift*.14,x+reach*.78,y-lift*1.3,x+reach,y-lift);
    c.strokeStyle=strand;c.lineWidth=2.4;c.stroke();
    c.translate(0,-.68);c.globalAlpha*=.5;
    c.lineWidth=.8;c.strokeStyle='#fff0ce';c.stroke();
    c.restore();
  };
}

export function embroider(canvas:HTMLCanvasElement,mark:HTMLImageElement){
  const c=canvas.getContext('2d');
  if(!c)return;
  const stitches=sample(mark,matchMedia('(orientation:portrait)').matches);
  const logoThread=guide(stitches,true),titleThread=guide(stitches,false);
  const sewn=document.createElement('canvas');
  const scale=2;
  sewn.width=canvas.width=Math.round(width*scale);
  sewn.height=canvas.height=Math.round(height*scale);
  const thread=sewn.getContext('2d')!;
  for(const pen of [thread,c]){
    pen.scale(scale,scale);
    pen.lineCap='round';
  }
  let cursor=0;
  return (time:number)=>{
    // Draw each stitch once. Only the loops currently being pulled tight
    // need their geometry recomputed on the next frame.
    while(cursor<stitches.length && stitches[cursor].at+pullTime<=time){
      sew(thread,stitches[cursor++]);
    }
    c.clearRect(0,0,width,height);
    c.drawImage(sewn,0,0,width,height);
    for(let i=cursor;i<stitches.length && stitches[i].at<=time;i++){
      const {x,y,length}=stitches[i];
      const progress=(time-stitches[i].at)/pullTime;
      const span=length*(1-(1-progress)**3);
      const tension=Math.sin(progress*Math.PI);
      const lift=tension*Math.min(38,length*2.6);
      c.beginPath();
      c.moveTo(x,y);
      c.bezierCurveTo(x+span*.3,y-lift,x+span+lift*.6,y-lift-slant*span,x+span,y-slant*span);
      c.lineWidth=.9+.95*progress;
      c.globalAlpha=progress**.65;
      c.strokeStyle=stitches[i].gold?'#bc8a46':'#68452b';
      c.stroke();
    }
    c.globalAlpha=1;
    logoThread(c,time-80);
    titleThread(c,time-80);
    return cursor<stitches.length;
  };
}
