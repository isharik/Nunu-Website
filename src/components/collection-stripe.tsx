import type {ReactNode} from 'react';

type StripeProps = {
  id: string;
  title: string;
  label: string;
  action?: ReactNode;
};

export default function CollectionStripe({id, title, label, action}: StripeProps) {
  return <header className="collection-stripe">
    <div className="stripe-weave" aria-hidden="true"/>
    <span className="collection-stripe-label">{label}</span>
    <h2 id={id}>{title}</h2>
    {action && <div className="collection-stripe-action">{action}</div>}
  </header>;
}
