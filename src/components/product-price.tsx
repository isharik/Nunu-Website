import {productPrice,type Product} from '../shop';
export default function ProductPrice({product}:{product:Product}){
 const discount=product.mrp&&product.price!==undefined?Math.round((1-product.price/product.mrp)*100):0;
 return <span className="product-price"><strong>{productPrice(product)}</strong>{product.mrp&&<span className="price-savings"><del>MRP ₹{product.mrp}</del>{discount>0&&<b>{discount}% off</b>}</span>}</span>;
}
