import type {ReactNode} from 'react';

export default function CollectionStripe({id,title,label,action}:{id:string;title:string;label:string;action?:ReactNode}){
 return <header className="collection-stripe">
  <span className="collection-stripe-label">{label}</span>
  <h2 id={id}>{title}</h2>
  <span className="collection-stripe-rule" aria-hidden="true"/>
  {action&&<div className="collection-stripe-action">{action}</div>}
 </header>;
}
