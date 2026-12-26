import type {Product} from './shop.ts';

function shawlImage(id:string){
 const number=Number(id.slice(3));
 const blue=(number>=7&&number<=17)||(number>=21&&number<=27);
 return '/images/luxury/'+(blue?'blue/':'')+id.toLowerCase()+'.webp';
}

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
  image:shawlImage(id),detail:'Semi Pashmina'};
});

const lightGroups = [
 {title:'Kalamkari',name:'Kashmiri Kalamkari shawl',detail:'Fine wool',mrp:7500,price:6000,variants:[
  ['Vermilion','A red floral field framed by a dark botanical border and striped ends.'],
  ['Onyx','Tiny multicoloured flowers scatter across black between narrow bands of stripes.'],
  ['Taupe','Bright flowers and trailing vines soften a taupe ground with striped ends.']
 ]},
 {title:'Kashmiri Kani',name:'Kashmiri Kani shawl',detail:'',mrp:6000,price:4500,variants:[
  ['Honey','Warm golden tones frame a floral centre with broad, intricate borders.'],
  ['Espresso','Small flowers cover a dark brown field, framed by rose and gold tones.'],
  ['Garnet','Tonal flowers fill the red centre between rows of finely patterned borders.']
 ]},
 {title:'Palledar',name:'Kashmiri Palledar shawl with Sozni needle embroidery',detail:'',mrp:6000,price:4500,variants:[
  ['Navy','Pale paisleys in Sozni needlework span both ends of a deep navy shawl.'],
  ['Snow','Delicate Sozni embroidery frames a sheer white centre with broad paisley panels.'],
  ['Scarlet','Silver-toned Sozni paisleys stand out against a rich scarlet centre.'],
  ['Sand','Fine Sozni borders trace the sides of a warm beige centre between paisley panels.']
 ]},
 {title:'Jamawari',name:'Jamawari Fine Wool shawl',detail:'Fine wool',mrp:15000,price:15000,variants:[
  ['Copper','Rows of rosettes and leaf motifs alternate across a copper field between pale fringed ends.']
 ]}
] as const;

export const lightPieces = lightGroups.flatMap(group=>group.variants.map(([color,description])=>({
 color,description,subcategory:group.name,name:color+' '+group.name,category:'Shawls',
 detail:group.detail,mrp:group.mrp,price:group.price
}))).map((piece,i)=>{
 const id='LX-'+String(i+7).padStart(3,'0');
 return {...piece,id,image:shawlImage(id)};
});
const coats = [
 ['LX-018','Peach','Floral Aari work frames the stand collar, covered buttons and hem. Embroidered sleeves contrast with a plain back.'],
 ['LX-019','Black','Pink roses and coral blooms climb gold-leafed stems on black. A narrow floral border follows the collar, opening and hem.'],
 ['LX-020','Dusty blue','Red and orange roses trail across dusty blue, with a fine floral border at the collar, placket and hem.']
] as const;
luxuryProducts.push(...lightPieces,...coats.map(([id,color,description])=>({
 id,category:'Coats',subcategory:'Women’s Aari coat',name:'Women’s Kashmiri Aari coat',
 color,colourOptions:['Peach','Dusty yellow','Dusty blue','Black'],
 image:shawlImage(id),garmentImage:'/images/luxury/'+id.toLowerCase()+'-only.webp',description,
 detail:'Count',mrp:4500,price:3375
})));
const newKaniGroups = [
 {name:'Kashmiri Kani fine wool shawl',title:'Kani · Fine wool',detail:'Fine wool',mrp:6500,price:5000,variants:[
  ['LX-025','Rose','Rose and ivory motifs form a diamond lattice, framed by intricate woven borders.'],
  ['LX-026','Saffron','Golden lattice motifs cover a deep wine ground within finely patterned borders.'],
  ['LX-027','Sage','Rows of rose-toned paisleys cover a pale sage ground, enclosed by woven borders.']
 ]},
 {name:'Kashmiri Kani all-over fine wool shawl',title:'Kani · All over',detail:'Fine wool',mrp:6000,price:4500,variants:[
  ['LX-021','Black','Small multicoloured floral motifs cover a black centre between paisley panels and striped ends.'],
  ['LX-022','Fuchsia','An all-over floral field in vivid pink is framed by woven paisley panels and striped ends.'],
  ['LX-023','Ivory','Fine floral motifs cover an ivory centre, framed by muted paisley panels and striped ends.'],
  ['LX-024','Crimson','Tonal flowers cover a crimson centre within rich woven borders and striped ends.']
 ]}
] as const;
luxuryProducts.push(...newKaniGroups.flatMap(group=>group.variants.map(([id,color,description])=>({
 id,category:'Shawls',subcategory:group.name,name:color+' '+group.name,color,description,
 detail:group.detail,mrp:group.mrp,price:group.price,image:shawlImage(id)
}))));
export const lightGroupFor=(item:Product)=>[...lightGroups,...newKaniGroups].find(g=>g.name===item.subcategory);

// Sort whole sections by peak selling price. Equal prices retain catalogue order.
export const luxurySections = [...new Set(luxuryProducts.map(p=>p.subcategory))]
 .map(groupName=>{
  const group=luxuryProducts.filter(p=>p.subcategory===groupName);
  return {groupName,group,light:lightGroupFor(group[0]),highest:Math.max(...group.map(p=>p.price??0))};
 })
 .sort((a,b)=>b.highest-a.highest);
