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
  const css=document.getElementById('spark-design')||document.createElement('style');if(!css.id)css.textContent=`
    /* Sparküche design system — semantic, responsive, no external UI dependencies. */
    :root{--bg:#f5f5f7;--card:#fff;--ink:#1d1d1f;--muted:#5e5e62;--green:#17603d;--light:#ebebee;--line:#dedee2;--control:#f2f2f4;--action:#17603d;--action-text:#fff;--orange:#94511d;--radius:20px;--nav-surface:#fff}
    body{font-family:-apple-system,BlinkMacSystemFont,"PingFang SC","Segoe UI",sans-serif;font-size:1.0625rem;line-height:1.5;color:var(--ink);background:var(--bg)}
    header,.footbar,.mobileMatches{background:var(--nav-surface);border-color:var(--line);box-shadow:none}.nav{min-height:64px;padding-top:8px;padding-bottom:8px}.logo{font-weight:760;letter-spacing:-.04em}.logo small{letter-spacing:.09em}
    .navlinks button[data-view]{min-height:44px;display:inline-flex;align-items:center;justify-content:center;gap:6px;position:relative;font-size:.875rem;white-space:normal;padding:8px 10px}.navlinks .active{color:var(--green);background:var(--light)}.navlinks button[data-view]::before{content:none!important;display:none!important}.navLabel{display:inline;white-space:normal;overflow-wrap:anywhere}.navGlyph{width:20px;height:20px;flex-shrink:0;display:block;stroke:currentColor;fill:none;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}.navActions .smallbtn{min-height:44px;min-width:44px}
    .main{max-width:1180px;padding-top:18px}.status:not(.expired){margin:0 0 16px;padding:10px 14px;background:var(--card);border-radius:14px;color:var(--muted);font-size:.8125rem}.statusLine b{color:var(--green)}
    .savingsView{max-width:1000px;margin:auto}.saveHero{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:24px;margin:0 0 16px}.saveHero small{font-size:.75rem;font-weight:700;color:var(--green);letter-spacing:.08em}.saveHero h1{font-size:clamp(1.65rem,3.8vw,2.4rem);line-height:1.15;letter-spacing:-.045em;margin:7px 0}.saveHero p{color:var(--muted);font-size:1rem;margin:0 0 18px}
    .saveForm{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:16px}.saveForm label{font-size:.875rem;font-weight:650;display:grid;gap:5px;min-width:0}.saveForm input,.saveForm select{font-size:1rem;width:100%;min-width:0;background:var(--control);color:var(--ink);border:1px solid var(--line);border-radius:12px;min-height:48px;padding:9px 10px}.saveForm #saveBudget{font-variant-numeric:tabular-nums;font-weight:700}
    .saveStrategy{border:0;padding:0;margin:0 0 14px;min-width:0}.saveStrategy legend{font-size:.875rem;font-weight:650;margin-bottom:6px}.saveModes{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;background:var(--control);border-radius:14px;padding:5px}.saveModeChoice{display:flex;position:relative;min-width:0;cursor:pointer}.saveModeChoice input{position:absolute;inset:0;opacity:0;width:100%;height:100%;cursor:pointer;margin:0}.saveModeChoice span{width:100%;display:grid;place-items:center;text-align:center;min-height:44px;line-height:1.25;font-size:.875rem;font-weight:600;color:var(--muted);padding:6px;border:1px solid transparent;border-radius:10px;overflow-wrap:anywhere}.saveModeChoice input:checked+span{background:var(--card);color:var(--green);border-color:var(--line);box-shadow:0 1px 3px #0000000d;font-weight:750}.saveModeChoice input:focus-visible+span{outline:3px solid var(--green);outline-offset:2px}.saveModeHint{font-size:.8rem!important;margin:7px 0 0!important}
    .btn{min-height:44px;border-radius:12px;font-weight:650}.btn:not(.secondary):not(.outline):not(.danger):not(.dangerBtn){background:var(--action);color:var(--action-text)}.btn.secondary{background:var(--light);color:var(--green)}.btn.outline{color:var(--green);background:var(--card);border-color:var(--line)}.btn:active,.navlinks button:active,.saveModeChoice:active span{filter:brightness(.93)}#saveCalculate,#saveApply{min-height:48px}
    .saveSummary{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:22px;display:grid;grid-template-columns:minmax(0,1.35fr) minmax(0,1fr);gap:10px;align-items:start}.saveMetric{min-width:0}.saveMetric span{font-size:.875rem;color:var(--muted);display:block}.saveMetric strong{font-size:clamp(1.55rem,4vw,2.65rem);display:block;line-height:1.2;color:var(--green);font-weight:760;letter-spacing:-.04em;font-variant-numeric:tabular-nums;overflow-wrap:anywhere}.saveMetric:nth-child(2) strong{color:var(--ink)}.saveProgress{grid-column:1/-1;border-top:1px solid var(--line);padding-top:12px;margin-top:3px}.saveProgress p{font-size:.875rem;margin:4px 0;color:var(--muted)}.saveProgress p:first-child{display:flex;justify-content:space-between;gap:8px}.saveProgress b{color:var(--ink)}.saveProgress meter{display:block;width:100%;height:14px;appearance:none;border:0;background:var(--control);border-radius:100px;overflow:hidden}.saveProgress meter::-webkit-meter-bar{background:var(--control);border:0;border-radius:100px;box-shadow:none}.saveProgress meter::-webkit-meter-optimum-value,.saveProgress meter::-webkit-meter-suboptimum-value,.saveProgress meter::-webkit-meter-even-less-good-value{background:var(--green);border-radius:100px}.saveProgress meter::-moz-meter-bar{background:var(--green);border-radius:100px}
    .saveNote{font-size:.875rem;line-height:1.5;color:var(--muted);margin:10px 0 18px}.saveDisclaimer{margin:10px 0 22px;color:var(--muted);font-size:.875rem}.saveDisclaimer summary{cursor:pointer;min-height:44px;display:flex;align-items:center;gap:6px;font-weight:600}.saveDisclaimer summary::before{content:'ⓘ';font-size:1.1em}.saveDisclaimer p{margin:0 0 8px;line-height:1.6}
    .savingsView h2{font-size:1.35rem;letter-spacing:-.025em;margin:22px 0 10px}.saveGrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0 0 18px}.saveCard{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:14px;min-width:0}.saveCardTop{display:flex;gap:12px;align-items:flex-start}.saveCardText{flex:1;min-width:0}.saveCard h3{margin:0 0 2px;font-size:1.05rem;line-height:1.35;overflow-wrap:anywhere}.saveCard strong{font-size:1.35rem;font-variant-numeric:tabular-nums;color:var(--green)}.saveCard p{font-size:.875rem;margin:5px 0;overflow-wrap:anywhere;color:var(--muted)}.saveCard .saveThumb{flex:none;width:84px;aspect-ratio:1;object-fit:cover;border-radius:12px;background:var(--control)}.saveCard details{font-size:.875rem;border-top:1px solid var(--line);margin-top:10px}.saveCard summary,.saveShopping summary{cursor:pointer;min-height:44px;display:flex;align-items:center;justify-content:space-between;color:var(--green);font-weight:650;list-style:none;gap:8px}.saveCard summary::-webkit-details-marker,.saveShopping summary::-webkit-details-marker{display:none}.saveCard summary::after,.saveShopping summary::after{content:'›';font-size:1.25rem}.saveCard details[open] summary::after,.saveShopping details[open] summary::after{content:'⌄'}.saveCard a{display:inline-flex;min-height:44px;align-items:center;color:var(--green);font-size:.875rem;text-decoration:none;font-weight:600}
    .saveShopping{background:var(--card);border:1px solid var(--line);border-radius:var(--radius);padding:18px;margin-bottom:16px}.saveShopping h3{margin:0 0 8px;font-size:1.2rem}.saveMarketRow{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:10px 0;border-bottom:1px solid var(--line);font-variant-numeric:tabular-nums}.saveShopping ul{padding-left:20px}.saveShopping details{border-bottom:1px solid var(--line)}.saveLinks{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0}.saveLinks button{flex:1}.saveEmpty{padding:18px;border:1px solid var(--line);background:var(--card);border-radius:var(--radius)}
    .product,.recipe,.panel,.day,.modal{background:var(--card)!important;border-color:var(--line);border-radius:var(--radius)}.product.selected{background:var(--light)!important;border-color:var(--green)}.search,.select,.smallbtn,.filters button,.switches button,.qty button,.variant,.discoverAdvanced>summary,.discoverAdvancedBody,.discoverTools>details{background:var(--card);color:var(--ink);border-color:var(--line)}.search::placeholder,.product .de,.product .size,.source,.footer{color:var(--muted)}.price,.price small{color:var(--green)}.priceTag{background:var(--light);color:var(--green)}.filters button.active,.switches button.active{background:var(--action);color:var(--action-text);border-color:var(--action)}.modal{color-scheme:light}.footer{line-height:1.65}.footbar strong{font-variant-numeric:tabular-nums}.qty button,.filters button,.switches button,.smallbtn{min-height:44px}.qty button{min-width:44px}
    :focus-visible{outline:3px solid var(--green)!important;outline-offset:3px}
    @media(max-width:760px){.main{padding-top:10px}.navlinks{grid-template-columns:repeat(5,minmax(0,1fr))!important;background:var(--nav-surface);border-color:var(--line);padding-bottom:calc(6px + env(safe-area-inset-bottom))}.navlinks button[data-view]{min-width:0;flex-direction:column;gap:2px;font-size:.72rem;line-height:1.2;min-height:56px;padding:5px 2px}.navGlyph{width:21px;height:21px}.navlinks button #navCount{display:inline;font-size:.69rem}.navlinks button[data-view="cart"] .navGlyph{margin-bottom:0}.saveHero{padding:16px;border-radius:18px}.saveForm{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.saveSummary{padding:16px;border-radius:18px}.saveGrid{grid-template-columns:1fr;gap:10px}.saveCard{padding:13px;border-radius:16px}.saveShopping{padding:15px}.saveCard .saveThumb{width:72px}.saveModes{gap:3px}.saveModeChoice span{font-size:.83rem;padding:5px 3px}.saveHero h1{font-size:1.8rem}}
    @media(max-width:350px){.saveHero,.saveSummary{padding:12px}.saveForm label{font-size:.8rem}.saveModeChoice span{font-size:.72rem}.saveSummary{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.saveMetric strong{font-size:1.5rem}.saveCard .saveThumb{width:58px}.navlinks button[data-view]{font-size:.65rem}}
    @media(prefers-color-scheme:dark){:root{color-scheme:dark;--bg:#111112;--card:#1e1e20;--ink:#f5f5f7;--muted:#b4b4ba;--green:#87c8a4;--light:#2c2c30;--line:#3b3b40;--control:#161618;--action:#246b46;--action-text:#fff;--orange:#e5b583;--nav-surface:#1e1e20}.modal{color-scheme:dark}select,option{background:var(--control);color:var(--ink)}.mobileMatchHead button,.mobileSelected,.mobileSelectedActions button,.mobileSelectedRows{background:var(--card);color:var(--ink)}.status.expired{background:#412b20;color:#efc29f;border-color:#805638}.badge,.chip{background:var(--light);color:var(--green)}.priceTag.member{background:#263c52;color:#b9daf7}.tick{background:var(--card);color:var(--ink);border-color:var(--card)}.photo,.cover{background:var(--control)}.saveModeChoice input:checked+span{box-shadow:none}.day .meal button{background:#402e24;color:#ffd2b5}.discoverHero .shop{color:var(--ink)}.btn.danger{background:#442b24;color:#ffbeac}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}}@media(prefers-contrast:more){:root{--line:var(--muted)}.saveModeChoice input:checked+span{border:2px solid var(--green)}}
  
    /* Neutral surfaces; reserve the brand accent for decisions and budget data. */
    .saveHero small,.saveCard strong,.price,.price small,.saveMarketRow strong,.footbar strong{color:var(--ink)}
    .saveCard summary,.saveShopping summary,.saveCard a,.btn.secondary,.btn.outline{color:var(--ink)}
    .saveCard a{text-decoration:underline;text-underline-offset:3px}
    .badge,.chip,.priceTag{background:var(--light);color:var(--muted)}
    .selectedlist button,.mobileSelectedRow,.mobileSelectedActions button,.marketSwitch button,.cuisineSwitch button{background:var(--card);color:var(--ink);border-color:var(--line)}
    .marketSwitch button.active,.cuisineSwitch button.active,.selectedlist button[aria-pressed=true]{background:var(--light);color:var(--green);border-color:var(--green)}
    .product.selected{background:var(--light)!important}
    .discoverHero .shop a{background:var(--light)!important;color:var(--ink)!important}
    .discoverAdvanced[open]>summary{color:var(--green);background:var(--light)}
    .recipeDisclosure summary{color:var(--ink)}
`;document.head.append(css);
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
