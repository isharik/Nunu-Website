import {test} from 'node:test';
import assert from 'node:assert/strict';
import {suggestFit} from '../src/fit.ts';
import {safeCart} from '../src/shop.ts';
test('exact body-chart boundaries retain their size',()=>assert.equal(suggestFit({bust:34,waist:28,hip:38})?.size,'S'));
test('the largest required measurement determines the reference size',()=>assert.equal(suggestFit({bust:34,waist:28,hip:42})?.size,'L'));
test('relaxed preference advances one reference size',()=>assert.equal(suggestFit({bust:34,waist:28,hip:38},true)?.size,'M'));
test('measurements beyond the chart do not invent an available size',()=>assert.equal(suggestFit({bust:45,waist:37,hip:46})?.size,null));
test('empty and non-finite measurements cannot produce a recommendation',()=>{assert.equal(suggestFit({bust:0,waist:28,hip:38}),null);assert.equal(suggestFit({bust:NaN,waist:28,hip:38}),null)});
test('centimetre display rounding does not shift the recommended size',()=>assert.equal(suggestFit({bust:86.4/2.54,waist:71.1/2.54,hip:96.5/2.54})?.size,'S'));
test('relaxed preference at the chart limit does not invent a stocked size',()=>assert.equal(suggestFit({bust:40,waist:34,hip:44},true)?.size,null));
test('shawls retain their one-size selection in the bag',()=>assert.equal(safeCart([{productId:'KK-008',size:'One size',quantity:1}]).length,1));
test('shawls and suits reject each other’s invalid size values',()=>{assert.equal(safeCart([{productId:'KK-008',size:'M',quantity:1}]).length,0);assert.equal(safeCart([{productId:'KK-001',size:'One size',quantity:1}]).length,0)});

test('custom size selections are not accepted in the bag',()=>{assert.equal(safeCart([{productId:'KK-001',size:'Custom',quantity:1},{productId:'KK-008',size:'Custom',quantity:1}]).length,0)});
