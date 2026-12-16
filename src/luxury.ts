import type {Product} from './shop.ts';

const pieces = [
 ['Celadon', 'Teal and rose medallions form a lattice between dark, plain ends.', 18000, 15000],
 ['Midnight', 'Small flowers in rose, saffron and blue cover the dark centre, framed by a narrow floral edge.', 15000, 12000],
 ['Pearl', 'Rows of gold-toned paisleys sit on an ivory ground, edged with a fine geometric band.', 9000, 7000],
 ['Ivory', 'A fine floral border surrounds a pale centre. Paired sprays mark the corners.', 5000, 4000],
 ['Marigold', 'Bands of blue and rose flowers frame warm yellow fabric, with stripes across both ends.', 5000, 4000],
 ['Ruby', 'Tonal floral bands follow the red ground, with small floral sprays inside each corner.', 5000, 4000]
] as const;
export const luxuryProducts:Product[]=pieces.map(([color,description,mrp,price],i)=>{
 const id='LX-'+String(i+1).padStart(3,'0');
 const subcategory=i<3?'Jama shawl with Zari':'Kani border shawl';
 return {id,category:'Shawls',subcategory,name:color+' '+subcategory,color,description,mrp,price,
  image:'/images/luxury/'+id.toLowerCase()+'.webp',detail:'Semi Pashmina'};
});
