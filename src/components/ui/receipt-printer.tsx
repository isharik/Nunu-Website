import BrandMark from '../brand-mark';
import {productById, productSection, productPrice, money, selectionPrice, type CartItem} from '../../shop';
import {checkoutLinks, checkoutGreeting, checkoutClosing, type CheckoutCustomer} from '../../checkout';
import {useState, useEffect, useRef} from 'react';

function WovenBand() {
  return <svg viewBox="0 0 120 20" fill="none" stroke="currentColor" aria-hidden="true">
    <path d="M0 10h36m48 0h36M8 7h23m58 0h23M8 13h23m58 0h23" strokeWidth=".7"/>
    <path d="M37 10l6-5 6 5-6 5zM50 10l10-8 10 8-10 8zM71 10l6-5 6 5-6 5z"/>
    <path d="M55 10l5-4 5 4-5 4z" fill="currentColor"/>
  </svg>;
}

type Props = {
  items: CartItem[];
  customer: CheckoutCustomer;
  note: string;
};

export default function ReceiptPrinter({items, customer, note}: Props) {
  const paper = useRef<HTMLDivElement>(null);
  const [printing, setPrinting] = useState(true);
  useEffect(() => {
    const el = paper.current;
    if (!el?.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setPrinting(false);
      return;
    }
    const motor = el.animate(
      [{transform:'translateY(-100%)'}, {transform:'translateY(0)'}],
      {duration:1250, delay:90, easing:'cubic-bezier(.32,.08,.28,1)', fill:'backwards'}
    );
    motor.onfinish = () => setPrinting(false);
    const finish = () => motor.finish();
    el.addEventListener('focusin', finish);
    return () => {
      el.removeEventListener('focusin', finish);
      motor.onfinish = null;
      motor.finish();
    };
  }, []);

  return <section className="kh-printer" aria-label="Final bill">
    <div className="kh-machine">
      <div className="kh-display" aria-busy={printing}>
        <WovenBand/>
        <span role="status">Final bill</span>
        <WovenBand/>
      </div>
    </div>
    <div className="kh-slot">
      <div ref={paper} className="kh-paper">
        <div className="kh-ticket">
          <strong className="kh-merchant">Kashmir Handicrafts</strong>
          <div className="kh-place">Pahalgam · Order enquiry</div>
          <p>{checkoutGreeting}</p>
          {items.map((item,i) => {
            const product = productById(item.productId)!;
            const links = checkoutLinks(product);
            const [size,colour = product.color] = item.size.split(' · ');
            return <div className="kh-entry" key={product.id+item.size}>
              <div className="kh-pair"><b>{i+1}. {product.name}</b>
                {product.price !== undefined && <b>{money(product.price * item.quantity)}</b>}
              </div>
              <div>{productSection(product)}</div>
              <div>{product.id} · {colour} · Size {size}</div>
              <div className="kh-pair">
                <span>Qty {item.quantity} × {productPrice(product)}</span>
                {links && <span className="kh-links">
                  <a href={links.details} target="_blank" rel="noopener noreferrer">Product ↗</a>
                  <a href={links.photo} target="_blank" rel="noopener noreferrer">Photo{product.colourOptions ? ' ('+product.color+')' : ''} ↗</a>
                </span>}
              </div>
            </div>;
          })}
          <div className="kh-entry">
            <div className="kh-pair kh-subtotal"><b>Subtotal</b><b>{selectionPrice(items)}</b></div>
            <div className="kh-pair"><span>Payment preference</span><b>{customer.payment}</b></div>
            <div className="kh-pair"><span>Delivery preference</span><b>{customer.delivery}</b></div>
          </div>
          <div className="kh-entry">
            <div className="kh-pair"><b>Deliver to</b><span>{customer.phone.trim()}</span></div>
            <div>{customer.name.trim()} · {customer.address.trim()}</div>
            <div>{customer.city.trim()}, {customer.state.trim()} {customer.pincode} · India</div>
            {note.trim() && <div className="kh-note"><b>Note for the shop</b> {note.trim()}</div>}
          </div>
          <p className="kh-entry">{checkoutClosing}</p>
          <div className="kh-imprint" aria-hidden="true">
            <svg className="kh-bars" viewBox="0 0 220 24" aria-hidden="true">
              {Array.from({length:55},(_,i)=><rect key={i} x={i*4} width={[1,2.5,1.5,3,0,2][(i*13+i*i%7)%6]} height="24" fill="currentColor"/>)}
            </svg>
            {!printing && <span className="kh-stamp">
                <span className="kh-seal"><BrandMark/></span>
                <span className="kh-holder"><span className="kh-grip"/></span>
              </span>}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
