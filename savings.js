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
  let section=document.getElementById('savings');
  if(!section){
  const button=document.createElement('button');button.type='button';button.dataset.view='savings';button.textContent=t('预算规划','Budgetplanung');button.addEventListener('click',()=>switchView('savings'));nav.prepend(button);
  const glyphs={savings:'<path d="M19 5a8 8 0 1 0 0 14M4 10h11M4 14h10"/>',offers:'<path d="M4 8h16l-1.6 12H5.6zM8 8l4-5 4 5"/>',recipes:'<path d="M4 4h6a3 3 0 0 1 3 3v14a3 3 0 0 0-3-3H4zM13 7a3 3 0 0 1 3-3h4v14h-4a3 3 0 0 0-3 3"/>',plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18M8 14h2M14 14h2M8 17h2"/>',cart:'<rect x="5" y="3" width="14" height="18" rx="3"/><path d="m8 9 1.5 1.5L12 8M14 10h2M8 15h8"/>'};
  for(const item of nav.querySelectorAll('[data-view]')){
    const label=document.createElement('span');label.className='navLabel';while(item.firstChild)label.append(item.firstChild);
    item.innerHTML='<svg class="navGlyph" aria-hidden="true" focusable="false" viewBox="0 0 24 24">'+(glyphs[item.dataset.view]||'')+'</svg>';item.append(label);
  }
  section=document.createElement('section');section.className='view savingsView';section.id='savings';
  section.innerHTML=`
    <div class="saveHero"><small>SPARKÜCHE · ${t('预算优先','BUDGET ZUERST')}</small><h1>${t('本周怎么吃更省钱？','Wie koche ich diese Woche günstiger?')}</h1><p>${t('先设采购预算，再根据今天有效的优惠找菜谱。','Budget festlegen und passende Gerichte mit heutigen Angeboten finden.')}</p>
    <div class="saveForm"><label>${t('采购预算 (€)','Einkaufsbudget (€)')}<input id="saveBudget" type="number" min="1" max="1000" step="1" value="${Number(state.budget)||40}"></label>
    <label>${t('想做几道菜','Anzahl Gerichte')}<select id="saveMeals"><option value="1">1</option><option value="3">3</option><option value="5" selected>5</option><option value="7">7</option></select></label>
    <label>${t('菜系','Küche')}<select id="saveCuisine"><option value="all">${t('不限','Alle')}</option><option value="Chinese">${t('中餐','Chinesisch')}</option><option value="Western">${t('西餐','Westlich')}</option></select></label>
    <label>${t('超市','Märkte')}<select id="saveMarket"><option value="all">${t('跨超市','Marktübergreifend')}</option><option>Lidl</option><option>REWE</option><option>EDEKA</option></select></label></div>
    <fieldset class="saveStrategy" id="saveMode"><legend>${t('推荐模式','Empfehlungsmodus')}</legend><div class="saveModes">
      <label class="saveModeChoice"><input type="radio" name="saveMode" value="frugal"><span>${t('极致省钱','Sparsam')}</span></label>
      <label class="saveModeChoice"><input type="radio" name="saveMode" value="balanced" checked><span>${t('均衡推荐','Ausgewogen')}</span></label>
      <label class="saveModeChoice"><input type="radio" name="saveMode" value="variety"><span>${t('丰富食材','Mehr Vielfalt')}</span></label>
    </div><p class="saveModeHint" id="saveModeHint"></p></fieldset>
    <button class="btn block" id="saveCalculate">${t('生成省钱采购方案','Sparplan erstellen')}</button></div>
    <div id="saveResult" aria-live="polite"></div>
    <div class="saveLinks"><button class="btn secondary" id="saveBrowse">${t('查看全部优惠和比价','Angebote & Preisvergleich')}</button><button class="btn outline" id="saveRecipes">${t('浏览菜谱','Rezepte entdecken')}</button></div>`;
  document.querySelector('.main').insertBefore(section,document.getElementById('offers'));
  }
  $('saveBudget').value=Number(state.budget)||40;
  for(const item of [...section.querySelectorAll('[disabled]'),...nav.querySelectorAll('[disabled]')])item.disabled=false;
  /* Design tokens/components live once in index.html (#spark-design); the former in-JS duplicate stylesheet was dead code and is deleted. Moving the element to the end of <head> is kept to preserve the existing cascade order in this round. */
  const css=document.getElementById('spark-design');document.head.append(css);
  let current=null;
  const labelKey=k=>{const value=ingredientLabel(k);return de?(deText[value]||data.products.find(p=>p.ingredientKeys?.includes(k))?.de||value):value;};
  const labelRecipe=r=>de?(r.nameDe||r.name+' (chinesischer Name)'):r.name;
  const labelProduct=p=>de?p.de:p.n;
  function saveThumb(r){const photo=recipePhoto(r);return photo?'<img class="saveThumb" loading="lazy" referrerpolicy="no-referrer" src="'+html(photo.src)+'" alt="'+html(labelRecipe(r)+' · '+t('原视频封面','Originales Videobild'))+'" onerror="this.hidden=true">':'';}
  function missingLabels(x){return [...new Set([...x.missing.map(labelKey),...x.extras.map(cartExtraLabel)])];}
  function selectInputs(){return {budget:parseBudget($('saveBudget').value),meals:Number($('saveMeals').value),category:$('saveCuisine').value,market:$('saveMarket').value,mode:document.querySelector('input[name="saveMode"]:checked').value};}
  function draw(){
    const args=selectInputs(), result=$('saveResult');current=null;
    $('saveModeHint').textContent=args.mode==='frugal'?t('优先选择低成本优惠食材。','Niedrige Kosten haben Vorrang.'):args.mode==='variety'?t('在预算范围内选择更多样的食材。','Mehr Zutatenvielfalt im Budget.'):t('兼顾食材丰富度、采购成本与预算余量。','Vielfalt, Einkaufskosten und Budgetreserve.');
    if(!Number.isFinite(args.budget)||args.budget<1||args.budget>1000){validateBudgetField($('saveBudget'));result.innerHTML='<p class="saveEmpty">'+t('请输入 1–1000 欧元的预算（可用小数逗号，如 40,50）。','Bitte ein Budget von 1–1000 € eingeben (Komma erlaubt, z. B. 40,50).')+'</p>';return;}validateBudgetField($('saveBudget'));track('savings-plan','Savings plan generated');
    const plan=buildPlan({products:data.products.map(p=>({...p,start:p.start||data.start,end:p.end||data.end})),recipes:recipes,budget:Math.round(args.budget*100),meals:args.meals,today:dateNow(),price,aliases:ingredientAliases,category:args.category,market:args.market,mode:args.mode});
    if(!plan.chosen.length){result.innerHTML='<p class="saveEmpty">'+t('在此预算和有效优惠中没有找到方案。试试增加预算或切换超市。','Keine passenden aktuellen Angebote im Budget. Budget oder Markt ändern.')+'</p>';return;}
    current=plan;
    const unknown=[...new Set(plan.chosen.flatMap(missingLabels))];
    const totals=new Map();for(const {product:p,count} of plan.packs){const m=p.market||'Lidl';totals.set(m,(totals.get(m)||0)+count*price(p));}
    result.innerHTML=`<div class="saveSummary"><div class="saveMetric"><span>${t('已知优惠采购金额','Bekannte Angebotskosten')}</span><strong>${fmt(plan.total)}</strong></div><div class="saveMetric"><span>${t('余下预算（尚未计入待补食材）','Rest vor fehlenden Zutaten')}</span><strong>${fmt(plan.remaining)}</strong></div>
      <div class="saveProgress"><p><span>${t('已知采购预算使用率','Anteil bekannter Angebotskosten')}</span><b>${Math.round(plan.total/(args.budget*100)*100)}%</b></p><meter min="0" max="${args.budget*100}" value="${plan.total}" aria-label="${t('已知采购预算使用率','Anteil des bekannten Budgets')}"></meter><p>${args.mode==='frugal'?t('优先低成本，不追求花完预算。','Niedrige Kosten haben Vorrang.'):t('计划目标约占预算 ','Planungsziel ca. ')+Math.round(plan.target/(args.budget*100)*100)+'% · '+t('余量留给未定价食材，不强制花完。','Rest für Zutaten ohne Preis; kein Ausgabezwang.')}</p></div></div>
      <details class="saveDisclaimer"><summary>${t('费用说明 · 未含部分食材','Kostenhinweis · Zutaten fehlen teilweise')}</summary><p>${t('按今天有效的已收录优惠、每道菜每种商品一整包计算。菜谱没有统一用量，不能保证份数、实际餐费或总预算。待补食材价格未知；不计算虚构折扣，也不假设剩菜复用。','Nur erfasste, heute gültige Angebote. Eine Packung pro Produkt und Gericht; keine Mengen- oder Portionsgarantie. Fehlende Zutaten sind nicht eingepreist. Keine fiktive Ersparnis oder Resteverwertung.')}</p></details>
      <h2>${t('建议菜谱','Gerichtsvorschläge')} · ${plan.chosen.length}/${args.meals}</h2><div class="saveGrid">${plan.chosen.map(x=>`<article class="saveCard"><div class="saveCardTop">${saveThumb(x.recipe)}<div class="saveCardText"><h3>${html(labelRecipe(x.recipe))}</h3><strong>${fmt(x.cost)}</strong><p>${t('已知整包金额','Bekannte Packungskosten')} · ${t('主食材优惠覆盖','Hauptzutaten im Angebot')} ${Math.round(x.coverage*100)}%${x.extras.length?' · '+t('另有 ','plus ')+x.extras.length+t(' 种配料待补',' Gewürze/Zutaten offen'):''}</p></div></div><details><summary>${t('优惠食材和待补食材','Angebote & fehlende Zutaten')}</summary><p>${x.products.map(p=>{const key=x.recipe.ids.find(k=>p.id===k||(p.ingredientKeys||[]).includes(k)||(ingredientAliases[k]||[]).includes(p.id));const sub=key&&p.id!==key&&!(p.ingredientKeys||[]).includes(key);return html(labelProduct(p))+(sub?' ('+t('替代','Ersatz für ')+html(labelKey(key))+')':'')+' · '+html(p.market||'Lidl')+' '+fmt(price(p))}).join('<br>')}</p><p>${t('待补：','Fehlt: ')}${html(missingLabels(x).join(de?', ':'、')||t('无','keine'))}</p></details><a href="${html(recipeDestination(x.recipe))}" target="_blank" rel="noopener noreferrer">${t('查看做法','Rezept ansehen')} ↗</a></article>`).join('')}</div>
      <div class="saveShopping"><h3>${t('去哪里买','Wo einkaufen?')}</h3>${[...totals].map(([m,c])=>`<div class="saveMarketRow"><b>${html(m)}</b><strong>${fmt(c)}</strong></div>`).join('')}<details><summary>${t('查看整包采购明细','Packungsliste ansehen')}</summary><ul>${plan.packs.map(({product:p,count})=>`<li>${html(labelProduct(p))} × ${count} · ${html(p.market||'Lidl')} · ${fmt(price(p)*count)}</li>`).join('')}</ul></details><p class="saveNote">${t('待补食材：','Fehlende Zutaten: ')}${html(unknown.join(de?', ':'、')||t('无','keine'))}</p><button id="saveApply" class="btn block">${t('合并至购物清单','In Einkaufsliste übernehmen')}</button><p class="saveNote">${t('保留已有购物清单；同一商品数量至少达到方案所需整包数。','Bestehende Liste bleibt erhalten; Packungszahlen werden mindestens auf den Planbedarf erhöht.')}</p></div>`;
    $('saveApply').addEventListener('click',()=>{
      if(current!==plan)return;
      if(dateNow()!==planDate){draw();return;}
      if(!window.confirm(t('将此采购方案合并到现有购物清单？','Diesen Plan zur vorhandenen Einkaufsliste hinzufügen?')))return;
      track('savings-apply','Savings plan applied');state.budget=args.budget;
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
  const oldRender=renderAll;renderAll=function(){oldRender();for(const item of nav.querySelectorAll('[data-view]')){if(item.dataset.view===activeView)item.setAttribute('aria-current','page');else item.removeAttribute('aria-current');}if(activeView==='savings')draw();};
  renderAll();section.removeAttribute('aria-busy');
})(typeof globalThis!=='undefined'?globalThis:this);
