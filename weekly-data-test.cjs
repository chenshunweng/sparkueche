/* Run with node weekly-data-test.cjs. Tests catalog data and week rollover. */
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8');
const parse=name=>JSON.parse(html.match(new RegExp('const '+name+'=(\\{.*\\});'))[1]);
const base=parse('initialData');
const snapContext={window:{}};vm.runInNewContext(fs.readFileSync('weekly-offers.js','utf8'),snapContext);
const snapshot=snapContext.window.SPARK_WEEKLY;
const iso=s=>/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'));
assert.equal(snapshot.schema,1);assert(iso(snapshot.start)&&iso(snapshot.end)&&snapshot.start<=snapshot.end);assert(iso(snapshot.checkedAt));
const seen=new Set();for(const p of snapshot.products){assert(!seen.has(p.id),'duplicate '+p.id);seen.add(p.id);assert(['Lidl','REWE','EDEKA'].includes(p.market));assert(Number.isInteger(p.price)&&p.price>0);assert(p.g>0||p.qty);assert(iso(p.start)&&iso(p.end)&&p.start>=snapshot.start&&p.end<=snapshot.end&&p.start<=p.end);assert(Array.isArray(p.ingredientKeys));assert(p.photo?.startsWith('https://')||(p.legacyPhoto&&snapshot.start===base.start&&base.products.some(x=>x.id===p.id)),'missing photo '+p.id);}
function run(s,now,continuity){
 const initialData=structuredClone(base),data=initialData,recipes=[],dishGroups=[],state={picked:{},checked:{},extra:[],extraDone:{},favs:['stew'],plan:[['stew'],[],[],[],[],[],[]],excludedPlan:[],plus:false,budget:40};
 const defaults={...state},store=new Map(continuity?[['sparkueche-v2-continuity',continuity]]:[]),elems=new Map();const element=()=>({value:'',innerHTML:'',textContent:'',style:{},setAttribute(){},addEventListener(){},after(){},querySelectorAll(){return[]},querySelector(){return element()},remove(){},insertAdjacentHTML(){}});
 const $=id=>{if(!elems.has(id))elems.set(id,element());return elems.get(id)};
 let ctx={window:{SPARK_WEEKLY:s},URL,uiLang:'zh',initialData,data,recipes,dishGroups,ingredientNames:{},ingredientAliases:{},state,defaults,recipe:id=>recipes.find(r=>r.id===id),get:id=>ctx.data.products.find(p=>p.id===id),qty:p=>ctx.state.picked[p.id]||0,items:()=>ctx.data.products.filter(p=>ctx.state.picked[p.id]),price:p=>p.price,expired:()=>now>ctx.data.end,dateNow:()=>now,safeId:x=>/^[\w-]+$/.test(x),readLocal:(k,f)=>store.get(k)??f,saveLocal:(k,v)=>store.set(k,structuredClone(v)),save(){},renderAll(){},document:{createElement:element,querySelector:element},$,esc:String,euro:c=>'€'+(c/100).toFixed(2),packageLabel:p=>p.qty||p.g+' g',renderGoods(){},renderHeader(){},assumePhoto:()=>'',toggle(){},renderCart(){},cartText:()=>'',reminderCanonicalText:String,allExtras:()=>[],importData:async()=>{},resolveIngredient:()=>null};
 vm.createContext(ctx);vm.runInContext(fs.readFileSync('market-expansion.js','utf8'),ctx);return ctx;
}
const current=run(snapshot,snapshot.start);assert.equal(current.data.products.length,snapshot.products.length);
const expired=run(snapshot,'2099-01-01');assert.equal(expired.resolveIngredient('pasta'),null,'expired offer cannot match');
const next={...snapshot,start:'2026-12-14',end:'2026-12-19',checkedAt:'2026-12-13',products:[{id:'new-pasta',market:'REWE',n:'意面',de:'Pasta',cat:'主食',g:500,price:119,ingredientKeys:['pasta'],compareKey:'pasta',start:'2026-12-14',end:'2026-12-19',photo:'https://img.rewe-static.de/example.png',page:1}]};
const future=run(next,'2026-12-14',{favs:['stew'],plan:[['stew'],[],[],[],[],[],[]],extra:['米饭'],extraDone:{},excludedPlan:[],budget:45,plus:true,unpriced:['Alte Pasta · 价格待核实']});
assert.equal(future.data.start,next.start);assert.equal(future.resolveIngredient('pasta').id,'new-pasta');assert.deepEqual(Array.from(future.state.favs),['stew']);assert(future.state.extra.includes('Alte Pasta · 价格待核实'));assert.equal(future.state.budget,45);assert.equal(Object.keys(future.state.picked).length,0);
console.log(`PASS: ${snapshot.products.length} validated offers; expiry and week rollover preserve unpriced list, plan and favorites.`);
