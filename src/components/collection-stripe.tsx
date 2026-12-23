import type {ReactNode} from 'react';

function Blossom({x,y}:{x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`}>
    {Array.from({length:8},(_,i)=><path key={i} transform={`rotate(${45*i})`}
      d="M0 -6C-19 -23 -5 -34 0 -29C5 -34 19 -23 0 -6M0 -7V-22"/>)}
    <circle r="5"/>
  </g>;
}

const motifs = {
  'florals-title': <g>
    <path d="M-10 103Q55 59 106 75T242 42T355 28M25 84Q55 65 58 44M120 78Q155 83 163 56M210 61Q217 46 207 24M263 33Q295 31 308 50"/>
    <path fill="currentColor" fillOpacity=".42" d="M85 71Q92 43 133 44Q113 70 85 71M110 77Q75 81 61 107Q100 100 110 77M219 56Q244 91 278 78Q255 54 219 56M33 79Q31 50 2 43Q6 72 33 79"/>
    <Blossom x={58} y={14}/><Blossom x={163} y={26}/><Blossom x={311} y={80}/>
  </g>,
  'kurtis-title': <g>
    {Array.from({length:15},(_,i)=><path key={i} transform={`translate(${i*5} ${i*4})`}
      d="M-90 84C36 99 27 -22 145 -3S220 99 364 3"/>)}
  </g>,
  'short-coats-title': <g transform="rotate(-25 100 52)">
    <path d="M-70 15H380M-70 21H380M-70 85H380M-70 91H380"/>
    <path strokeDasharray="4 5" d="M-70 28H380M-70 78H380"/>
    {[16,112,208,304].map(x=><g key={x} transform={`translate(${x} 53)`}>
      <circle r="18"/><circle r="14"/><path strokeWidth="3" d="M-4 -4L4 4M4 -4L-4 4"/>
    </g>)}
  </g>,
  'pheran-title': <g>
    {Array.from({length:7},(_,i)=><g key={i} transform={`translate(${i*52} 0)`}>
      <path d="M-26 -12L0 14L26 -12M-26 52L0 26L26 52L0 78ZM-26 116L0 90L26 116M-14 52L0 38L14 52L0 66Z"/>
      <path strokeWidth="4" strokeDasharray="1 4" d="M-26 46L0 20L26 46M-26 58L0 84L26 58"/>
    </g>)}
  </g>,
  'bag-title': <g>
    <path fill="currentColor" fillOpacity=".23" d="M-25 126C10 -55 165 -55 200 126H170C143 -16 30 -16 5 126Z"/>
    <path strokeDasharray="4 4" d="M-20 126C15 -47 160 -47 195 126M0 126C25 -24 148 -24 175 126"/>
    <path d="M-10 78Q162 120 362 48M-10 85Q162 127 362 55"/>
    <path strokeDasharray="4 4" d="M-10 91Q162 133 362 61"/>
  </g>
};

type StripeProps = {
  id: keyof typeof motifs;
  title: string;
  label: string;
  action?: ReactNode;
};

export default function CollectionStripe({id, title, label, action}: StripeProps) {
  return <header className="collection-stripe">
    <div className="stripe-weave" aria-hidden="true">
      {['left','right'].map(side=><svg key={side} viewBox="0 0 340 104" preserveAspectRatio="xMinYMid slice"
        fill="none" stroke="currentColor" strokeWidth="1.35">{motifs[id]}</svg>)}
    </div>
    <span className="collection-stripe-label">{label}</span>
    <h2 id={id}>{title}</h2>
    {action && <div className="collection-stripe-action">{action}</div>}
  </header>;
}
