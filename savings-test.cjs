const assert=require('node:assert/strict');
const { buildPlan }=require('./savings.js');
const products=[
  {id:'a',market:'Lidl',price:200,start:'2026-12-07',end:'2026-12-12',ingredientKeys:['A']},
  {id:'b',market:'REWE',price:100,start:'2026-12-07',end:'2026-12-12',ingredientKeys:['A']},
  {id:'expired',market:'EDEKA',price:1,start:'2026-12-01',end:'2026-12-06',ingredientKeys:['A']},
  {id:'future',market:'EDEKA',price:1,start:'2026-12-10',end:'2026-12-12',ingredientKeys:['A']},
  {id:'variable',market:'EDEKA',price:1,start:'2026-12-07',end:'2026-12-12',ingredientKeys:['A'],variable:true}
];
const recipes=[{id:'r1',name:'R1',cat:'肉类',cuisine:'Chinese',ids:['A'],extra:['salt']},{id:'r2',name:'R2',cat:'海鲜',cuisine:'Western',ids:['A','unknown'],extra:[]},{id:'sweet',name:'Dessert',cat:'水果甜品',ids:['A'],extra:[]}];
const args={products,recipes,budget:200,meals:2,today:'2026-12-07',price:p=>p.price};
const plan=buildPlan(args);
assert.equal(plan.total,200);
assert.equal(plan.remaining,0);
assert.equal(plan.chosen.length,2);
assert.equal(plan.packs[0].product.id,'b');
assert.equal(plan.packs[0].count,2);
assert.deepEqual(plan.chosen[1].missing,['unknown']);
assert.equal(buildPlan({...args,market:'Lidl'}).chosen.length,1);
assert.equal(buildPlan({...args,category:'Western'}).chosen[0].recipe.id,'r2');
assert.equal(buildPlan({...args,budget:99}).chosen.length,0);
assert.equal(buildPlan({...args,today:'2026-12-13'}).chosen.length,0);
console.log('Budget planning tests passed');
