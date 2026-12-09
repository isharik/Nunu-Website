// Provisional body-reference chart, not verified garment dimensions or an Indian national standard.
export const fitChart=[{size:'XS',bust:32,waist:26,hip:36},{size:'S',bust:34,waist:28,hip:38},{size:'M',bust:36,waist:30,hip:40},{size:'L',bust:38,waist:32,hip:42},{size:'XL',bust:40,waist:34,hip:44}];
export type BodyMeasurements={bust:number;waist:number;hip:number};
export function suggestFit(body:BodyMeasurements,relaxed=false){
 if(Object.values(body).some(n=>!Number.isFinite(n)||n<=0))return null;
 if(body.bust<28||body.waist<22||body.hip<30)return {size:null,reason:'Your measurements sit below this reference chart. Ask the shop for a measurement check.'};
 // Allow only display-rounding noise when switching between inches and centimetres.
 const index=fitChart.findIndex(row=>body.bust<=row.bust+.05&&body.waist<=row.waist+.05&&body.hip<=row.hip+.05);
 if(index<0||relaxed&&index===fitChart.length-1)return {size:null,reason:'Your measurements are outside this reference range. Check the available garment measurements with the shop before choosing a size.'};
 const row=fitChart[index+(relaxed?1:0)];
 return {size:row.size,reason:relaxed?'One reference size up for your relaxed-fit preference. Ask the shop to confirm the actual garment room.':'The smallest reference size accommodating all three measurements. The shop must confirm the actual garment fit.'};
}
