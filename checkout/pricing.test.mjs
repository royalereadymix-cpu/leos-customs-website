import test from 'node:test';
import assert from 'node:assert/strict';
import {protectedPrice} from './pricing.mjs';
test('protect every catalog minimum across modeled shipping and tax/fee bounds',()=>{
 for(const target of [2500,4000,800,500,1000,600]) for(let shipping=0;shipping<=15000;shipping+=137){
  const q=protectedPrice(target,shipping);
  assert.ok(q.protectedNet>=target);
  assert.equal(q.itemPrice%100,0);
  assert.equal(q.preTaxTotal,q.itemPrice+shipping);
 }
});
test('fee reserve covers modeled percentage on tax as well as shipping',()=>{
 const q=protectedPrice(2500,2000);
 assert.ok(q.itemPrice-2500>=Math.ceil(Math.ceil(q.preTaxTotal*1.15)*0.05)+30);
});
test('invalid inputs fail closed',()=>{for(const n of [-1,NaN,1.2,Infinity]) assert.throws(()=>protectedPrice(2500,n));});
