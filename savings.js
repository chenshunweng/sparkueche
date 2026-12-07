/* Saving-first planning. Prices are current promotional package prices, not meal costs. */
(function(root){
  'use strict';
  function buildPlan({products, recipes, budget, meals, today, price, aliases={}, category='all', market='all', mode='balanced'}){
    const active=products.filter(p=>(p.start||'')<=today&&(p.end||'9999-12-31')>=today&&Number.isInteger(price(p))&&price(p)>0&&!p.variable&&(market==='all'||(p.market||'Lidl')===market));
    const byKey=new Map();
    function find(key){
      if(!byKey.has(key)){
        const ids=new Set(aliases[key]||[key]); ids.add(key);
        byKey.set(key,active.filter(p=>ids.has(p.id)||p.ingredientKeys?.includes(key)).sort((a,b)=>price(a)-price(b)||String(a.id).localeCompare(String(b.id)))[0]||null);
      }
      return byKey.get(key);
    }
    const rows=recipes.filter(r=>(category==='all'||r.cuisine===category)&&r.cat!=='水果甜品'&&!/^(馒头|花卷|葱花饼|白米饭|白粥|米饭|面包)$/.test(r.name)).map(r=>{
      const selected=new Map(), missing=new Set();
      for(const key of new Set(r.ids||[])){const p=find(key);if(p)selected.set(p.id,p);else missing.add(key);}
      const extras=[...new Set(r.extra||[])];
      const cost=[...selected.values()].reduce((s,p)=>s+price(p),0);
      return {recipe:r,products:[...selected.values()],missing:[...missing],extras,cost,coverage:((r.ids||[]).length-missing.size)/Math.max(1,(r.ids||[]).length)};
    }).filter(x=>x.cost>0&&x.coverage>0)
      .sort((a,b)=>b.coverage-a.coverage||a.missing.length-b.missing.length||a.cost-b.cost||a.extras.length-b.extras.length||String(a.recipe.id).localeCompare(String(b.recipe.id)));
    // Spend towards a target, not towards the cheapest possible basket. A reserve is a planning choice, not a quoted price.
    const chosen=[], packs=new Map();let total=0;const usedNames=new Set(),usedCats=new Set();
    const targetRatio=mode==='frugal'?0:mode==='variety'?0.85:0.72;
    const target=Math.round(budget*targetRatio);
    const catGroup=c=>['蛋类','豆制品','蛋奶豆制品'].includes(c)?'蛋奶豆制品':c;
    function score(row,share){
      const variety=Math.min(new Set(row.recipe.ids||[]).size,5);
      const group=catGroup(row.recipe.cat);
      const diversity=usedCats.has(group)?-0.20:0.45;
      const overlap=row.products.filter(p=>packs.has(p.id)).length*0.12;
      const coverage=row.coverage*2.7;
      const gaps=row.missing.length*0.25+row.extras.length*0.06;
      if(mode==='frugal')return coverage+diversity-gaps-overlap-row.cost/250*1.6;
      const fit=Math.abs(row.cost-share)/Math.max(100,share);
      return coverage+diversity-gaps-overlap+(mode==='variety'?0.48:0.30)*variety-2.6*fit;
    }
    while(chosen.length<meals){
      const slots=meals-chosen.length;
      const affordable=rows.filter(row=>!usedNames.has(row.recipe.nameDe||row.recipe.name)&&total+row.cost<=budget);
      if(!affordable.length)break;
      // Preserve room for the remaining dishes, if possible, using their lowest known pack prices.
      const cheapest=new Map();
      for(const row of affordable){const name=row.recipe.nameDe||row.recipe.name;cheapest.set(name,Math.min(cheapest.get(name)??Infinity,row.cost));}
      const sorted=[...cheapest].sort((a,b)=>a[1]-b[1]);
      const feasible=affordable.filter(row=>{const name=row.recipe.nameDe||row.recipe.name;const others=sorted.filter(x=>x[0]!==name).slice(0,slots-1);return others.length===slots-1&&total+row.cost+others.reduce((sum,x)=>sum+x[1],0)<=budget;});
      const pool=feasible.length?feasible:affordable;
      const share=Math.max(0,(target-total)/slots);
      const row=[...pool].sort((a,b)=>score(b,share)-score(a,share)||b.coverage-a.coverage||a.cost-b.cost||String(a.recipe.id).localeCompare(String(b.recipe.id)))[0];
      usedCats.add(catGroup(row.recipe.cat));
      usedNames.add(row.recipe.nameDe||row.recipe.name);chosen.push(row);total+=row.cost;
      for(const p of row.products){const prior=packs.get(p.id);packs.set(p.id,{product:p,count:(prior?.count||0)+1});}
    }
    return {chosen,packs:[...packs.values()],total,remaining:budget-total,target,mode};
  }
  if(typeof module==='object'&&module.exports){module.exports={buildPlan};return;}
  if(typeof document==='undefined')return;
  const de=uiLang==='de', t=(zh,german)=>de?german:zh, fmt=c=>euro(c), html=esc;
  const nav=document.querySelector('.navlinks');
  const button=document.createElement('button');button.type='button';button.dataset.view='savings';button.textContent=t('省钱','Sparen');button.addEventListener('click',()=>switchView('savings'));nav.prepend(button);
  const section=document.createElement('section');section.className='view savingsView';section.id='savings';
  section.innerHTML=`
    <div class="saveHero"><small>SPARKÜCHE · ${t('预算优先','BUDGET ZUERST')}</small><h1>${t('本周怎么吃更省钱？','Wie koche ich diese Woche günstiger?')}</h1><p>${t('先设采购预算，再根据今天有效的优惠找菜谱。','Budget festlegen und passende Gerichte mit heutigen Angeboten finden.')}</p>
    <div class="saveForm"><label>${t('采购预算 (€)','Einkaufsbudget (€)')}<input id="saveBudget" type="number" min="1" max="1000" step="1" value="${Number(state.budget)||40}"></label>
    <label>${t('想做几道菜','Anzahl Gerichte')}<select id="saveMeals"><option value="1">1</option><option value="3">3</option><option value="5" selected>5</option><option value="7">7</option></select></label>
    <label>${t('菜系','Küche')}<select id="saveCuisine"><option value="all">${t('不限','Alle')}</option><option value="Chinese">${t('中餐','Chinesisch')}</option><option value="Western">${t('西餐','Westlich')}</option></select></label>
    <label>${t('超市','Märkte')}<select id="saveMarket"><option value="all">${t('跨超市','Marktübergreifend')}</option><option>Lidl</option><option>REWE</option><option>EDEKA</option></select></label></div>
    <label class="saveStrategy"><span>${t('推荐模式','Empfehlungsmodus')}</span><select id="saveMode"><option value="balanced" selected>${t('均衡推荐 · 兼顾丰富度与预算','Ausgewogen · Vielfalt und Budget')}</option><option value="frugal">${t('极致省钱 · 优先低成本','Sparsam · niedrige Kosten')}</option><option value="variety">${t('丰富食材 · 更多预算用于采购','Mehr Vielfalt · mehr Budget für Einkauf')}</option></select></label>
    <button class="btn block" id="saveCalculate">${t('生成省钱采购方案','Sparplan erstellen')}</button></div>
    <div id="saveResult" aria-live="polite"></div>
    <div class="saveLinks"><button class="btn secondary" id="saveBrowse">${t('查看全部优惠和比价','Angebote & Preisvergleich')}</button><button class="btn outline" id="saveRecipes">${t('浏览菜谱','Rezepte entdecken')}</button></div>`;
  document.querySelector('.main').insertBefore(section,document.getElementById('offers'));
  const css=document.createElement('style');css.textContent=`
    .savingsView{max-width:1000px;margin:auto}.saveHero{background:#e8f1eb;border:1px solid #d5e4d8;border-radius:22px;padding:24px;margin:0 0 16px}.saveHero small{font-weight:750;color:#246344;letter-spacing:.08em}.saveHero h1{font-size:clamp(1.65rem,4vw,2.45rem);line-height:1.13;margin:9px 0}.saveHero p{color:#52605a;margin:0 0 18px}.saveForm{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;margin-bottom:12px}.saveForm label{font-size:.875rem;font-weight:650;display:grid;gap:4px;min-width:0}.saveStrategy{display:grid;gap:4px;margin:0 0 12px;font-size:.875rem;font-weight:650}.saveForm input,.saveForm select,.saveStrategy select{width:100%;min-width:0;background:#fff;color:#1d2520;border:1px solid #becdc3;border-radius:10px;min-height:44px;padding:8px}.saveSummary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.saveMetric,.saveCard,.saveShopping{background:#fff;border:1px solid var(--line);border-radius:16px;padding:14px}.saveMetric strong{font-size:clamp(1.4rem,4vw,2rem);display:block;color:var(--green)}.saveMetric span{font-size:.8rem;color:var(--muted)}.saveProgress{margin:12px 0 0;background:#fff;border:1px solid var(--line);border-radius:14px;padding:12px}.saveProgress progress{width:100%;height:13px;accent-color:var(--green)}.saveProgress p{font-size:.82rem;margin:4px 0;color:var(--muted)}.saveNote{font-size:.875rem;line-height:1.5;color:var(--muted);margin:10px 0 18px}.saveGrid{display:grid;gap:10px;grid-template-columns:repeat(2,minmax(0,1fr));margin:10px 0 16px}.saveCard h3{margin:0 0 5px;font-size:1.05rem}.saveCard strong{color:var(--green);font-size:1.35rem}.saveCard p{font-size:.8rem;margin:5px 0;overflow-wrap:anywhere}.saveCard details{font-size:.8rem;margin-top:8px}.saveCard summary{cursor:pointer;min-height:44px;display:flex;align-items:center;color:var(--green);font-weight:650}.saveCard a{display:inline-flex;min-height:44px;align-items:center;color:var(--green)}.saveShopping{margin-bottom:16px}.saveShopping h3{margin-top:0}.saveShopping ul{padding-left:20px}.saveLinks{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.saveLinks button{flex:1}.saveEmpty{padding:18px;border:1px solid var(--line);background:#fff;border-radius:15px}.savingsView h2{font-size:1.25rem;margin:18px 0 8px}
    @media(max-width:760px){.navlinks{grid-template-columns:repeat(5,minmax(0,1fr))!important}}
    @media(max-width:600px){.saveHero{padding:16px;border-radius:16px}.saveForm{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.saveGrid{grid-template-columns:1fr}.saveCard{padding:12px}.navlinks button[data-view]{min-width:0;flex:1;font-size:.6875rem;padding-left:3px;padding-right:3px}.saveMetric{padding:11px}}
  `;document.head.append(css);
  let current=null;
  const labelKey=k=>{const value=ingredientLabel(k);return de?(deText[value]||data.products.find(p=>p.ingredientKeys?.includes(k))?.de||value):value;};
  const labelRecipe=r=>de?(r.nameDe||r.name):r.name;
  const labelProduct=p=>de?p.de:p.n;
  function missingLabels(x){return [...new Set([...x.missing.map(labelKey),...x.extras.map(v=>de?(deText[v]||v):v)])];}
  function selectInputs(){return {budget:Number($('saveBudget').value),meals:Number($('saveMeals').value),category:$('saveCuisine').value,market:$('saveMarket').value,mode:$('saveMode').value};}
  function draw(){
    const args=selectInputs(), result=$('saveResult');current=null;
    if(!Number.isFinite(args.budget)||args.budget<1||args.budget>1000){result.innerHTML='<p class="saveEmpty">'+t('请输入 1–1000 欧元的预算。','Bitte ein Budget von 1–1000 € eingeben.')+'</p>';return;}
    const plan=buildPlan({products:data.products.map(p=>({...p,start:p.start||data.start,end:p.end||data.end})),recipes:recipes.filter(r=>!de||r.nameDe),budget:Math.round(args.budget*100),meals:args.meals,today:dateNow(),price,aliases:ingredientAliases,category:args.category,market:args.market,mode:args.mode});
    if(!plan.chosen.length){result.innerHTML='<p class="saveEmpty">'+t('在此预算和有效优惠中没有找到方案。试试增加预算或切换超市。','Keine passenden aktuellen Angebote im Budget. Budget oder Markt ändern.')+'</p>';return;}
    current=plan;
    const unknown=[...new Set(plan.chosen.flatMap(missingLabels))];
    const totals=new Map();for(const {product:p,count} of plan.packs){const m=p.market||'Lidl';totals.set(m,(totals.get(m)||0)+count*price(p));}
    result.innerHTML=`<div class="saveSummary"><div class="saveMetric"><span>${t('已知优惠采购金额','Bekannte Angebotskosten')}</span><strong>${fmt(plan.total)}</strong></div><div class="saveMetric"><span>${t('余下预算（尚未计入待补食材）','Rest vor fehlenden Zutaten')}</span><strong>${fmt(plan.remaining)}</strong></div></div>
      <div class="saveProgress"><p>${t('已知优惠采购金额占预算','Anteil bekannter Angebotskosten am Budget')} · ${Math.round(plan.total/(args.budget*100)*100)}%</p><progress max="${args.budget*100}" value="${plan.total}" aria-label="${t('已知采购预算使用率','Anteil des bekannten Budgets')}"></progress><p>${args.mode==='frugal'?t('优先低成本，不追求花完预算。','Niedrige Kosten haben Vorrang.'):t('计划目标约占预算 ','Planungsziel ca. ')+Math.round(plan.target/(args.budget*100)*100)+'% · '+t('余量留给未定价食材，不强制花完。','Rest für Zutaten ohne Preis; kein Ausgabezwang.')}</p></div>
      <p class="saveNote">${t('按今天有效的已收录优惠、每道菜每种商品一整包计算。菜谱没有统一用量，不能保证份数、实际餐费或总预算。待补食材价格未知；不计算虚构折扣，也不假设剩菜复用。','Nur erfasste, heute gültige Angebote. Eine Packung pro Produkt und Gericht; keine Mengen- oder Portionsgarantie. Fehlende Zutaten sind nicht eingepreist. Keine fiktive Ersparnis oder Resteverwertung.')}</p>
      <h2>${t('建议菜谱','Gerichtsvorschläge')} · ${plan.chosen.length}/${args.meals}</h2><div class="saveGrid">${plan.chosen.map(x=>`<article class="saveCard"><h3>${html(labelRecipe(x.recipe))}</h3><strong>${fmt(x.cost)}</strong><p>${t('已知整包金额','Bekannte Packungskosten')} · ${Math.round(x.coverage*100)}% ${t('主食材有优惠','Hauptzutaten im Angebot')}</p><details><summary>${t('优惠食材和待补食材','Angebote & fehlende Zutaten')}</summary><p>${x.products.map(p=>html(labelProduct(p))+' · '+html(p.market||'Lidl')+' '+fmt(price(p))).join('<br>')}</p><p>${t('待补：','Fehlt: ')}${html(missingLabels(x).join('、')||t('无','keine'))}</p></details><a href="${html(recipeDestination(x.recipe))}" target="_blank" rel="noopener noreferrer">${t('查看做法','Rezept ansehen')} ↗</a></article>`).join('')}</div>
      <div class="saveShopping"><h3>${t('去哪里买','Wo einkaufen?')}</h3>${[...totals].map(([m,c])=>`<p><b>${html(m)}</b> · ${fmt(c)}</p>`).join('')}<details><summary>${t('查看整包采购明细','Packungsliste ansehen')}</summary><ul>${plan.packs.map(({product:p,count})=>`<li>${html(labelProduct(p))} × ${count} · ${html(p.market||'Lidl')} · ${fmt(price(p)*count)}</li>`).join('')}</ul></details><p class="saveNote">${t('待补食材：','Fehlende Zutaten: ')}${html(unknown.join('、')||t('无','keine'))}</p><button id="saveApply" class="btn block">${t('合并至购物清单','In Einkaufsliste übernehmen')}</button><p class="saveNote">${t('保留已有购物清单；同一商品数量至少达到方案所需整包数。','Bestehende Liste bleibt erhalten; Packungszahlen werden mindestens auf den Planbedarf erhöht.')}</p></div>`;
    $('saveApply').addEventListener('click',()=>{
      if(current!==plan)return;
      if(dateNow()!==planDate){draw();return;}
      if(!window.confirm(t('将此采购方案合并到现有购物清单？','Diesen Plan zur vorhandenen Einkaufsliste hinzufügen?')))return;
      state.budget=args.budget;
      for(const {product:p,count} of plan.packs){if((state.picked[p.id]||0)<count){state.picked[p.id]=count;delete state.checked[p.id];}}
      for(const v of new Set(plan.chosen.flatMap(x=>[...x.missing.map(ingredientLabel),...x.extras])))if(v&&!state.extra.includes(v))state.extra.push(v);
      save();switchView('cart');
    });
    planDate=dateNow();
  }
  let planDate='';
  $('saveCalculate').addEventListener('click',draw);
  for(const id of ['saveBudget','saveMeals','saveCuisine','saveMarket','saveMode'])$(id).addEventListener('change',draw);
  $('saveBrowse').addEventListener('click',()=>switchView('offers'));
  $('saveRecipes').addEventListener('click',()=>switchView('recipes'));
  const oldRender=renderAll;renderAll=function(){oldRender();if(activeView==='savings')draw();};
  switchView('savings');
})(typeof globalThis!=='undefined'?globalThis:this);
