/* Non-promotional staples: no estimated or invented prices. */
(() => {
  const german=uiLang==='de';
  const staples=[
    ['主食','rice','大米','Reis'],['主食','pasta','意面','Pasta'],['主食','noodle','面条','Nudeln'],['主食','riceNoodle','米粉','Reisnudeln'],['主食','flour','面粉','Weizenmehl'],['主食','bread','面包','Brot'],['主食','oats','燕麦','Haferflocken'],['主食','potato','土豆','Kartoffeln'],['主食','vermicelli','粉丝','Glasnudeln'],['主食','cornstarch','淀粉','Speisestärke'],
    ['蛋奶','egg','鸡蛋','Eier'],['蛋奶','milk','牛奶','Milch'],['蛋奶','butter','黄油','Butter'],['蛋奶','cream','奶油','Sahne'],['蛋奶','cheese','奶酪','Käse'],['蛋奶','yogurt','原味酸奶','Naturjoghurt'],['蛋奶','mozzarella','马苏里拉','Mozzarella'],['蛋奶','cremefraiche','酸奶油','Crème fraîche'],
    ['蔬菜','shallot','洋葱','Zwiebeln'],['蔬菜','garlic','大蒜','Knoblauch'],['蔬菜','ginger','姜','Ingwer'],['蔬菜','scallion','小葱','Lauchzwiebeln'],['蔬菜','carrot','胡萝卜','Möhren'],['蔬菜','tomato','番茄','Tomaten'],['蔬菜','cucumber','黄瓜','Gurke'],['蔬菜','broccoli','西兰花','Brokkoli'],['蔬菜','pepper','甜椒','Paprika'],['蔬菜','mushroom','口蘑','Champignons'],['蔬菜','eggplant','茄子','Aubergine'],['蔬菜','zucchini','西葫芦','Zucchini'],['蔬菜','cabbage','卷心菜','Weißkohl'],['蔬菜','spinachraw','菠菜','Spinat'],['蔬菜','lettuce','生菜','Salat'],['蔬菜','celery','西芹','Staudensellerie'],['蔬菜','cauliflower','花椰菜','Blumenkohl'],['蔬菜','bean','四季豆','Grüne Bohnen'],['蔬菜','pumpkin','南瓜','Kürbis'],['蔬菜','corn','玉米','Mais'],['蔬菜','peas','豌豆','Erbsen'],
    ['肉类','chickenmeat','鸡胸肉','Hähnchenbrust'],['肉类','chickenthigh','鸡腿','Hähnchenkeulen'],['肉类','chickenwing','鸡翅','Hähnchenflügel'],['肉类','porklean','瘦猪肉','Schweinefleisch'],['肉类','porkbelly','五花肉','Schweinebauch'],['肉类','porkrib','排骨','Schweinerippchen'],['肉类','ground','混合肉馅','Hackfleisch'],['肉类','beefstew','牛肉块','Rindergulasch'],['肉类','beeftender','嫩牛肉','Rindersteak'],['肉类','turkey','火鸡肉','Putenfleisch'],['肉类','ham','火腿','Schinken'],['肉类','sausage','香肠','Würstchen'],['海鲜','salmon','三文鱼','Lachs'],['海鲜','fishfillet','原味鱼柳','Fischfilet'],['海鲜','rawshrimp','生虾','Garnelen roh'],['海鲜','cookedshrimp','熟虾仁','Garnelen gekocht'],
    ['其他食材','tofu','豆腐','Tofu'],['其他食材','peanut','花生','Erdnüsse'],['其他食材','nuts','坚果','Nüsse'],['其他食材','woodEar','木耳','Mu-Err-Pilze'],['其他食材','shiitake','香菇','Shiitake'],['其他食材','lentils','扁豆','Linsen'],['其他食材','kidneybeans','红腰豆','Kidneybohnen'],
    ['调味品','salt','盐','Salz'],['调味品','sugar','糖','Zucker'],['调味品','oil','食用油','Speiseöl'],['调味品','oliveoil','橄榄油','Olivenöl'],['调味品','soy-sauce','生抽','Helle Sojasoße'],['调味品','dark-soy','老抽','Dunkle Sojasoße'],['调味品','vinegar','醋','Essig'],['调味品','pepper-powder','黑胡椒','Schwarzer Pfeffer'],['调味品','chili','干辣椒','Chili getrocknet'],['调味品','oyster-sauce','蚝油','Austernsoße'],['调味品','beanpaste','豆瓣酱','Doubanjiang'],['调味品','tomatopaste','番茄膏','Tomatenmark'],['调味品','cannedtomato','罐装番茄','Dosentomaten'],['调味品','mustard','芥末','Senf'],['调味品','beefstock','牛肉高汤','Rinderfond'],['调味品','vegstock','蔬菜高汤','Gemüsebrühe'],['调味品','sesameoil','芝麻油','Sesamöl'],
    ['水果','apple','苹果','Äpfel'],['水果','banana','香蕉','Bananen'],['水果','orange','橙子','Orangen'],['水果','lemon','柠檬','Zitrone'],['水果','pineapple','菠萝','Ananas'],['水果','strawberry','草莓','Erdbeeren'],
  ];
  const panel=document.createElement('details');panel.className='panel';panel.style.cssText='margin:12px 0;padding:12px 14px';panel.innerHTML=`<summary class="toolSummary" style="cursor:pointer;min-height:44px;font-weight:800;display:flex;align-items:center;gap:8px"><span class="toolLabel">${german?'Basis-Lebensmittel':'基础食材'}</span> <span class="count">${staples.length}</span></summary><p class="note">${german?'Übliche Zutaten ohne geprüfte Angebotspreise. Beim Auswählen werden sie ohne Preis in die Einkaufsliste übernommen.':'常规食材没有核实优惠价，选择后进入待补食材清单，不计入预计结账金额。部分亚洲调味品可能需在亚洲超市购买。'}</p><input id="pantrySearch" type="search" class="search" style="width:100%;margin-bottom:8px" placeholder="${german?'Zutaten suchen':'搜索基础食材'}"><div class="filters" id="pantryFilters"></div><div id="pantryItems" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px"></div>`;
  const target=document.querySelector('.priceComparison')||document.querySelector('#offers .sectionHead');target.after(panel);
  let filter='全部';
  const label=r=>r[2]+' · '+r[3];
  const selected=r=>[label(r),r[2],r[3],ingredientLabel(r[1])].find(v=>state.extra.includes(v));
  function draw(){const q=$('pantrySearch').value.toLowerCase().trim();const cats=['全部',...new Set(staples.map(r=>r[0]))];$('pantryFilters').innerHTML=cats.map(c=>`<button type="button" class="${c===filter?'active':''}" data-pantry-cat="${esc(c)}">${esc(c)}</button>`).join('');$('pantryItems').innerHTML=staples.filter(r=>(filter==='全部'||filter===r[0])&&(!q||r.slice(2).join(' ').toLowerCase().includes(q))).map(r=>`<button type="button" class="smallbtn" data-pantry-id="${esc(r[1])}" aria-pressed="${!!selected(r)}" style="min-height:48px;text-align:left;overflow-wrap:anywhere;${selected(r)?'background:var(--light);color:var(--green)':''}"><b>${selected(r)?'✓':'+'} ${esc(german?r[3]:r[2])}</b><br><span class="note">${german?'Preis offen':esc(r[3])}</span></button>`).join('');}
  panel.addEventListener('input',e=>{if(e.target.id==='pantrySearch')draw();});panel.addEventListener('click',e=>{const c=e.target.closest('[data-pantry-cat]');if(c){filter=c.dataset.pantryCat;draw();return;}const b=e.target.closest('[data-pantry-id]');if(!b)return;const r=staples.find(x=>x[1]===b.dataset.pantryId);if(!r)return;const existing=selected(r);if(existing){state.extra=state.extra.filter(s=>s!==existing);delete state.extraDone[existing];}else state.extra.push(label(r));save();renderAll();draw();});
  panel.addEventListener('toggle',()=>{if(panel.open)draw();});
  const originalRender=renderHeader;renderHeader=function(){originalRender();const extras=allExtras().length,totalN=number()+extras;$('navCount').textContent=totalN?`(${totalN})`:'';$('navCount').title=german?'Einkaufsliste gesamt '+totalN+' Positionen (Produkte '+number()+' + fehlend '+extras+')':'购物清单共 '+totalN+' 项（商品 '+number()+' 件 + 待补 '+extras+' 项）';$('footCount').textContent=(expired()?(german?'Alte Preise · ':'历史报价 · '):'')+(german?totalN+' Positionen · '+number()+' Produkte · '+extras+' fehlend':'共 '+totalN+' 项 · 商品 '+number()+' 件 · 待补 '+extras+' 项');if(expired())$('status').innerHTML=`<div class="statusLine"><b>${german?'Angebote abgelaufen':'优惠数据已过期'}</b></div><div>${german?'Keine alten Preise als aktuelle Angebote. Grundnahrungsmittel und Rezepte bleiben verfügbar.':'等待新一期核实数据。历史价格不可用于当前报价；仍可添加基础食材和菜谱。'}</div>`;};
  const oldRenderGoods=renderGoods;renderGoods=function(){oldRenderGoods();if(panel.open)draw();};
  const oldCard=card;card=function(r){return oldCard(r).replace(/disabled\s+(?=onclick="addRecipe)/,'');};
  const append=s=>{if(!s||state.extra.includes(s))return;const matched=staples.find(r=>[r[2],r[3],ingredientLabel(r[1])].includes(s));if(matched&&selected(matched))return;state.extra.push(s);};
  function merge(r){if(!r)return;for(const k of r.ids){const p=resolveIngredient(k);if(p&&!expired()){if(!state.picked[p.id])state.picked[p.id]=1;}else{const basic=staples.find(x=>x[1]===k);append(basic?label(basic):ingredientLabel(k));}}for(const s of r.extra)append(s);}
  addRecipe=function(id,notify=true){track('recipe-add-ingredients','Recipe ingredients added');const before=new Set([...Object.keys(state.picked),...state.extra]);merge(recipe(id));save();renderAll();if(notify){const added=[...items().filter(p=>!before.has(p.id)).map(p=>p.n),...state.extra.filter(x=>!before.has(x))];toast(expired()?'已加入待补食材，价格待核实':(added.length?'已加入：'+added.join('、'):'已合并已知商品和待补配料'))}};
  addPlanToCart=function(){if(!state.plan.flat().length){toastError('周菜单还是空的，先添加菜谱');return}track('plan-merge-cart','Plan merged to cart');state.excludedPlan=[];for(const id of new Set(state.plan.flat()))merge(recipe(id));save();renderAll();toast('已合并整包商品；多次用量请手动调整');};
  syncApple=function(){if(!reminderLines().length){toastError('没有未完成的购物项目');return;}window.location.href=appleReminderLink();};
  showAppleHelp=function(){$('reminderNum').textContent=reminderLines().length+' 项未完成的购物任务';$('appleLaunch').href=reminderLines().length?appleReminderLink():'#';$('appleLaunch').onclick=e=>{if(!reminderLines().length){e.preventDefault();syncApple();}};$('appleDialog').showModal();};
  renderAll();
})();

/* 2026-12-07 SOP follow-up: keep storage and existing recipe IDs unchanged. */
(() => {
  'use strict';
  const german = () => uiLang === 'de';
  const tr = (zh, de) => german() ? de : zh;
  const css = document.createElement('style');
  css.textContent = `
    #mobileNext[hidden],.hero[hidden]{display:none!important}
    .recipeThumb{position:relative;overflow:hidden}
    .recipeThumb .sop-cover-fallback{display:none;position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;padding:8px;background:var(--green-100);color:var(--green-700);font-size:12px;font-weight:600}
    .recipeThumb.sop-cover-failed .sop-cover-fallback{display:flex}
    .recipeThumb.sop-cover-failed img,.recipeThumb.sop-cover-failed .thumbLabel{visibility:hidden}
    .product{content-visibility:auto;contain-intrinsic-size:auto 240px}
    .sop-upcoming{display:block;color:var(--text-auxiliary);font-weight:700;font-size:12px;margin-top:4px}
    @media(max-width:600px){.main{padding-bottom:calc(110px + env(safe-area-inset-bottom))}.filters button,.qty button,.btn{min-height:44px}.qty button{min-width:44px}.recipeBody,.cartItem .info{overflow-wrap:anywhere}.recipeGrid,.goods{min-width:0}}
  `;
  document.head.append(css);

  const originalHeader = renderHeader;
  renderHeader = function(){
    originalHeader();
    const hero=document.querySelector('.hero');
    if(hero) hero.hidden=activeView!=='offers';
    const next=$('mobileNext');
    if(next) next.hidden=activeView!=='offers';
  };

  // A missing remote thumbnail must not masquerade as a successful cover.
  const originalThumbnail=recipeThumbnail;
  recipeThumbnail=function(r,kind='card'){
    const html=originalThumbnail(r,kind);
    if(!html) return html;
    return html.replace(/ onerror="[^"]*"/,'')
      .replace('</a>',`<span class="sop-cover-fallback">${tr('封面暂不可用 · 查看原视频','Vorschaubild nicht verfügbar · Originalvideo öffnen')}</span></a>`);
  };
  function recoverThumbnail(img){
    const anchor=img.closest('.recipeThumb');
    if(!anchor) return;
    if(!img.dataset.sopRetry&&/i\.ytimg\.com\/vi\//.test(img.src)&&/hqdefault\.jpg/.test(img.src)){
      img.dataset.sopRetry='1';
      img.src=img.src.replace('hqdefault.jpg','mqdefault.jpg');
      return;
    }
    anchor.classList.add('sop-cover-failed');
    anchor.hidden=false;
  }
  document.addEventListener('error',e=>{
    if(e.target instanceof HTMLImageElement) recoverThumbnail(e.target);
  },true);

  // Future promotions stay browsable, but automatic recipes use today's offers.
  const todayActive=p=>p&&dateNow()>=(p.start||data.start)&&dateNow()<=(p.end||data.end);
  resolveIngredient=function(key){
    const candidates=[...new Map([...(ingredientAliases[key]||[key]).map(get).filter(Boolean),...data.products.filter(p=>p.ingredientKeys?.includes(key))].map(p=>[p.id,p])).values()];
    const active=candidates.filter(todayActive);
    return active.find(p=>qty(p)>0)||active.sort((a,b)=>Number(a.g===100)-Number(b.g===100)||price(a)-price(b))[0]||null;
  };
  const originalGoods=renderGoods;
  const fixUpcomingCards=()=>{
    for(const card of $('goods').querySelectorAll('[data-product-id]')){
      if(card.dataset.upcomingFixed)continue;card.dataset.upcomingFixed='1';
      const p=get(card.dataset.productId);
      if(p&&dateNow()<(p.start||data.start)){
        const note=document.createElement('span');
        note.className='sop-upcoming';
        note.textContent=tr('尚未开始促销','Angebot beginnt später');
        card.append(note);
      }
    }
  };
  (window.__goodsChunkHooks=window.__goodsChunkHooks||[]).push(fixUpcomingCards);
  renderGoods=function(){
    originalGoods();
    fixUpcomingCards();
  };
  renderAll();
})();

/* SparKüche: restrained, content-first visual refresh. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    :root{--sop-safe-footer:155px}
    body{font-family:system-ui,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;line-height:1.45}
    header{background:var(--surface-nav);box-shadow:none}
    .logo{color:var(--ink);font-weight:750;letter-spacing:-.05em}.logo small{color:var(--muted)}
    .hero{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:22px;gap:14px;padding:24px}
    .hero h1{font-weight:760;letter-spacing:-.045em;line-height:1.14}.hero p{color:var(--muted)}
    .hero .eyebrow{color:var(--green)}.hero .badge{background:var(--light);color:var(--green)}
    .hero .shop{background:var(--bg);border:1px solid var(--line);border-radius:16px;color:var(--ink)}
    .hero .shop a{background:var(--btn-primary-bg);color:var(--text-on-primary)}.hero .shop p{color:var(--muted)}
    .status:not(.expired){background:var(--card);border-color:var(--line);color:var(--muted)}.statusLine b{color:var(--ink)}
    .sectionHead h2{font-weight:720;letter-spacing:-.035em}.search{background:var(--surface-card);color:var(--text-primary);border:1px solid var(--border-default);border-radius:12px;min-height:44px;font-size:1rem}
    .search::placeholder{color:var(--text-secondary);opacity:1}.filters button,.switches button,.smallbtn{font-weight:560;border-radius:12px}
    .filters button.active,.switches button.active{background:var(--btn-primary-bg);border-color:var(--btn-primary-bg);color:var(--text-on-primary)}
    .product,.recipe,.panel,.day{background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:none}
    .product{padding:10px;overflow-wrap:anywhere;contain-intrinsic-size:auto 270px}.product.selected{background:var(--surface-selected);border-color:var(--green-450)}
    .product .de,.product .size,.source,.footer,.note{color:var(--muted)}.product .de{font-size:.8125rem;line-height:1.4}
    .product .size,.source,.priceTag{font-size:.75rem}.price{color:var(--green);font-weight:760;font-variant-numeric:tabular-nums;letter-spacing:-.04em}
    .price small{color:var(--muted)}.priceTag{border-radius:6px;background:var(--surface-selected);color:var(--text-accent)}.priceTag.member{background:var(--info-bg);color:var(--info-text)}
    .photo{background:var(--surface-control);border-radius:12px}.recipeBody h3{font-weight:720}.recipeBody p{font-size:.9375rem;line-height:1.6}
    .btn{border-radius:12px;font-weight:650;min-height:44px}.btn.secondary{background:var(--light);color:var(--green)}
    .btn:active,.smallbtn:active,.filters button:active,.switches button:active{filter:brightness(.92)}
    .footbar{background:var(--surface-nav);box-shadow:0 -4px 18px var(--shadow-color)}.footbar strong{font-variant-numeric:tabular-nums;color:var(--ink)}
    .cartItem strong,.qty b{font-variant-numeric:tabular-nums}.modal{border-radius:22px}
    @media(max-width:760px){
      .hero{padding:12px!important;border-radius:16px}.hero h1{font-size:1.35rem!important}.hero .shop{background:transparent;border:0;padding:0!important}.hero .shop strong{color:var(--ink)}
      .main{padding-bottom:calc(var(--sop-safe-footer) + env(safe-area-inset-bottom) + 18px)!important}
      body:not(:has(#offers.active)) .footbar{display:none!important}
      body:not(:has(#offers.active)) .main{padding-bottom:calc(88px + env(safe-area-inset-bottom))!important}
      .navlinks{background:var(--surface-nav);box-shadow:0 -4px 16px var(--shadow-color)}.navlinks .active{color:var(--green);background:var(--light)}
      .navlinks button{font-size:.75rem;line-height:1.2;white-space:normal;overflow-wrap:anywhere;min-height:55px}
      .status{font-size:.8125rem;line-height:1.5}.recipeGrid .recipeBody h3{font-size:1.25rem}.product h3{font-size:1rem;line-height:1.35}
      .product .de{display:block;-webkit-line-clamp:unset;overflow:visible;overflow-wrap:anywhere}
      .filters button,.switches button,.smallbtn,.mobileMatchHead button,.variant{min-height:44px}
      .footbar .inner{gap:6px;min-height:65px}.footbar .inner .btn{white-space:normal;line-height:1.2}
      .cartItem .info{overflow-wrap:anywhere}.qty button{min-width:44px;min-height:44px}
      .mobileMatchCard{background:var(--card)}
      .toast{bottom:calc(var(--sop-safe-footer) + env(safe-area-inset-bottom) + 12px)}
    }
    @media(max-width:359px){.main{padding-left:10px;padding-right:10px}.navlinks button{font-size:.6875rem}.product{padding:8px}.product.selected{padding:7px}.price{font-size:1.25rem}.hero .shop a{font-size:.75rem}.footbar .inner strong{font-size:1.25rem}}
    @media(prefers-reduced-motion:reduce){*,*::before,*::after{scroll-behavior:auto!important;transition:none!important;animation:none!important}}
    @media(prefers-contrast:more){.btn:focus-visible,button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid var(--focus-ring);outline-offset:3px}}
  `;
  document.head.append(style);
  // Use native search fields and preserve the existing event handlers.
  for(const id of ['offerSearch','recipeSearch','pickerSearch','pantrySearch']){
    const el=document.getElementById(id);if(!el)continue;
    el.type='search';el.setAttribute('enterkeyhint','search');el.setAttribute('aria-label',el.placeholder||id);
  }
  // Measure the actual expanded recommendations bar rather than guessing its height.
  const footer=document.querySelector('.footbar'),nav=document.querySelector('.navlinks');
  const updateInset=()=>{
    if(!footer||!nav)return;
    const h=footer.getBoundingClientRect().height+nav.getBoundingClientRect().height;
    if(h>0)document.documentElement.style.setProperty('--sop-safe-footer',Math.ceil(h)+'px');
  };
  if(typeof ResizeObserver==='function'&&footer&&nav){const ro=new ResizeObserver(updateInset);ro.observe(footer);ro.observe(nav);}
  updateInset();
})();

/* Structural redesign. The existing controls and storage remain the source of truth. */
(() => {
  'use strict';
  const german=uiLang==='de', t=(zh,de)=>german?de:zh;
  const offers=document.getElementById('offers');
  const column=offers?.querySelector('.grid > div:first-child');
  const search=document.getElementById('offerSearch');
  const searchRow=search?.closest('.controls');
  const sort=searchRow?.querySelector('.switches');
  const cuisineControl=column?.querySelector('.cuisineSwitch');
  const filters=document.getElementById('filters');
  const markets=column?.querySelector('.marketSwitch');
  const comparison=column?.querySelector('.priceComparison');
  const pantry=document.getElementById('pantrySearch')?.closest('details');
  const marketInfo=markets?.nextElementSibling;
  if(column&&searchRow&&sort&&cuisineControl&&filters){
    const toolbar=document.createElement('div');toolbar.className='discoverToolbar';
    const advanced=document.createElement('details');advanced.id='offerAdvanced';advanced.className='discoverAdvanced';
    const summary=document.createElement('summary');summary.innerHTML=`<span>${t('筛选','Filter')}</span><span class="disclosureChevron" aria-hidden="true">⌄</span>`;advanced.append(summary);
    const body=document.createElement('div');body.className='discoverAdvancedBody';
    for(const [name,node] of [[t('排序','Sortieren'),sort],[t('菜系','Küche'),cuisineControl]]){if(!node)continue;
      const label=document.createElement('div');label.className='filterHeading';label.textContent=name;body.append(label,node);
    }
    if(marketInfo&&marketInfo.classList.contains('note')){const label=document.createElement('div');label.className='filterHeading';label.textContent=t('优惠来源','Angebotsquellen');body.append(label,marketInfo);}
    advanced.append(body);searchRow.before(toolbar);toolbar.append(searchRow,advanced);
    const tools=document.createElement('div');tools.className='discoverTools';const goodsCount=document.getElementById('goodsCount');if(goodsCount)tools.append(goodsCount);
    if(comparison)tools.append(comparison);if(pantry)tools.append(pantry);
    if(tools.children.length)toolbar.after(tools);
    // Round 3: market switch and category filters stay visible as chip rows (device recheck: hidden in collapsed details = not found).
    if(filters){filters.classList.add('chipRow');filters.setAttribute('aria-label',t('类别与日期','Kategorie und Datum'));toolbar.after(filters);}
    if(markets){markets.classList.add('chipRow');toolbar.after(markets);}
    const tip=column.querySelector(':scope > p.muted');if(tip)tip.classList.add('discoverTip');
    const hero=document.querySelector('.hero');if(hero){hero.classList.add('discoverHero');hero.querySelector('.eyebrow')?.remove();}
  }
  const refreshFilterLabel=()=>{
    const summary=document.querySelector('#offerAdvanced > summary > span:first-child');if(!summary)return;
    const active=(category!=='全部'?1:0)+(cuisine!=='all'?1:0)+($('offerSort').value!=='default'?1:0);
    summary.textContent=t('筛选','Filter')+(active?' · '+active:'');
  };
  const originalGoods=renderGoods;renderGoods=function(){originalGoods();refreshFilterLabel();};

  // Keep the video image, title and price visible; reveal ingredients and actions on demand.
  function compactRecipes(openKeys=new Set()){
    for(const card of document.querySelectorAll('#recipeGrid .recipe')){
      if(card.querySelector('.recipeDisclosure'))continue;
      const body=card.querySelector('.recipeBody');if(!body)continue;
      const detail=document.createElement('details');detail.className='recipeDisclosure';
      const key=body.querySelector('h3')?.textContent||'';detail.dataset.recipeKey=key;detail.open=openKeys.has(key)||document.querySelectorAll('#recipeGrid .recipe').length===1;
      const summary=document.createElement('summary');summary.textContent=t('食材与做法','Zutaten & Rezept');detail.append(summary);
      const paragraphs=[...body.querySelectorAll(':scope > p')];
      // The first paragraph credits the author; the final price remains visible.
      const price=paragraphs.at(-1);if(price)price.classList.add('recipePrice');
      for(const p of paragraphs.slice(1,-1))detail.append(p);
      for(const node of [...body.querySelectorAll(':scope > .platformRow,:scope > .variantPicker,:scope > .row')])detail.append(node);
      body.append(detail);
    }
  }
  const originalRecipes=renderRecipes;renderRecipes=function(){const openKeys=new Set([...document.querySelectorAll('#recipeGrid .recipeDisclosure[open]')].map(d=>d.dataset.recipeKey));originalRecipes();compactRecipes(openKeys);};

  const originalCart=renderCart;renderCart=function(){
    originalCart();const list=document.getElementById('cartItems');if(!list)return;
    const rows=[...list.querySelectorAll(':scope > .cartItem')],products=items();
    if(!rows.length)return;
    const groups=new Map();rows.forEach((row,i)=>{const p=products[i],market=p?.market||'Lidl';if(!groups.has(market))groups.set(market,[]);groups.get(market).push(row);});
    for(const [name,entries] of groups){const group=document.createElement('section');group.className='cartMarket';const head=document.createElement('h4');const subtotal=entries.reduce((sum,row,i)=>sum,0);const groupProducts=entries.map(row=>products[rows.indexOf(row)]).filter(Boolean);head.textContent=name+' · '+euro(groupProducts.reduce((sum,p)=>sum+qty(p)*price(p),0))+' · '+groupProducts.reduce((sum,p)=>sum+qty(p),0)+(german?' Packungen':' 件');group.append(head,...entries);list.append(group);}
  };

  const css=document.createElement('style');css.textContent=`
        .discoverHero{border:0;background:transparent;padding:4px 0 12px;border-radius:0;align-items:end;gap:12px}
    .discoverHero h1{font-size:clamp(1.6rem,3vw,2.4rem)!important;margin:0 0 4px!important;letter-spacing:-.05em;line-height:1.13!important}
    .discoverHero p{font-size:.875rem;margin:0!important}.discoverHero>div:first-child>.badge{display:none!important}
    .discoverHero .shop{display:flex;align-items:center;gap:10px;padding:8px 12px!important;max-width:none!important;background:transparent;border:0;white-space:nowrap;flex-wrap:wrap}
    .discoverHero .shop p{display:none!important}.discoverHero .shop a{background:var(--surface-accent-soft);color:var(--text-accent);min-height:44px;display:grid;place-items:center}
    #status{font-size:.8125rem;padding:8px 12px;margin:0 0 16px}.statusLine{gap:7px}
    #offers .sectionHead{margin:0 0 8px}.marketSwitch{margin:4px 0 8px!important;gap:5px!important}.marketSwitch button{flex:1;min-width:0;padding:8px 7px!important}
    .discoverToolbar{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;align-items:start;position:relative;margin:0 0 9px}
    .discoverToolbar>.controls{margin:0!important;min-width:0}.discoverToolbar>.controls>.search{width:100%;min-width:0;min-height:46px}
    .discoverAdvanced{min-width:102px;grid-column:2;grid-row:1}.discoverAdvanced>summary{list-style:none;display:flex;gap:12px;align-items:center;justify-content:center;min-height:40px;padding:0 13px;background:var(--surface-card);border:1px solid var(--border-default);border-radius:12px;cursor:pointer;font-size:.875rem;font-weight:650;white-space:nowrap}
    .discoverAdvanced>summary::-webkit-details-marker{display:none}.disclosureChevron{font-size:1.1em}.discoverAdvanced[open]>summary{color:var(--green);background:var(--light)}
    .discoverAdvanced[open]{display:contents}.discoverAdvanced[open]>summary{grid-column:2;grid-row:1}
    .discoverAdvancedBody{grid-column:1/-1;background:var(--surface-card);border:1px solid var(--line);border-radius:16px;padding:12px;min-width:0}
    .filterHeading{font-size:.8125rem;color:var(--muted);font-weight:650;margin:10px 0 4px}.filterHeading:first-child{margin-top:0}
    .discoverAdvancedBody .switches,.discoverAdvancedBody .cuisineSwitch,.discoverAdvancedBody .filters{margin:4px 0 8px!important;flex-wrap:wrap!important;overflow:visible!important}
    .discoverAdvancedBody .switches button,.discoverAdvancedBody .filters button,.discoverAdvancedBody .cuisineSwitch button{min-height:44px;min-width:44px;flex:0 0 auto}
    .discoverTools{display:grid;grid-template-columns:auto repeat(2,minmax(0,1fr));gap:7px;margin:0 0 8px;align-items:stretch}.discoverTools #goodsCount{align-self:center;font-size:.75rem;color:var(--muted);white-space:nowrap}.discoverAdvancedBody .marketSwitch{margin:4px 0 8px!important}.discoverAdvancedBody .marketSwitch button{min-height:40px}
    .discoverTools>details{margin:0!important;padding:3px 11px!important;border-radius:12px;min-width:0}.discoverTools>details[open]{grid-column:1/-1}
    .discoverTools>details>summary{font-size:.875rem;font-weight:650!important;min-height:38px!important;line-height:1.25;justify-content:space-between}
    .discoverTools>details>summary::after{content:'›';color:var(--muted);font-size:1.25rem;flex:none}.discoverTools>details[open]>summary::after{content:'⌄'}
    .chipRow{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none;gap:6px!important;margin:3px 0!important;padding:1px 0 2px}
    .chipRow::-webkit-scrollbar{display:none}
    .chipRow button{flex:0 0 auto!important;min-height:40px!important;padding:7px 11px!important;font-size:.8125rem;white-space:nowrap}
    .discoverTools>details>summary{display:flex;align-items:center;gap:6px}
    .toolLabel{flex:1;min-width:0;overflow-wrap:anywhere;hyphens:auto;text-align:left}
    .discoverTools>details>summary .count{flex:none;font-size:.72rem;white-space:nowrap}
    .discoverTools #goodsCount{white-space:nowrap;font-size:.72rem}
    .discoverTip{display:none!important}
    .goods{gap:10px!important}.product{padding:9px!important;border-radius:15px!important}.product.selected{padding:8px!important}.product .photo{border-radius:11px}
    .product h3{margin:7px 0 2px;font-size:1rem;font-weight:700;line-height:1.25}.product .de{font-size:.75rem;line-height:1.3;min-height:0}.product .size{font-size:.75rem;margin-top:3px}
    .product .price{font-size:1.5rem;font-weight:800;margin:5px 0 1px}.product .priceTag{font-size:.6875rem}.product .source{font-size:.6875rem}
    .recipeGrid{align-items:start;gap:15px!important}.recipeGrid .recipe{border:0;background:var(--surface-card);border-radius:17px;box-shadow:0 1px 5px var(--shadow-color)}
    .recipeGrid .recipeThumb.cover{border-radius:17px 17px 0 0;aspect-ratio:16/10}.recipeGrid .recipeBody{padding:12px!important}
    .recipeGrid .recipeBody h3{font-size:1.125rem!important;line-height:1.3;margin:7px 0 3px}.recipeGrid .recipeBody>.muted{font-size:.75rem;line-height:1.4;margin:0}
    .recipeGrid .recipeBody>.badge{font-size:.6875rem;padding:3px 6px}.recipeGrid .recipePrice{font-size:1rem;line-height:1.35;margin:8px 0}.recipePrice .muted{display:block;font-size:.6875rem}
    .recipeDisclosure{border-top:1px solid var(--line);margin-top:8px;padding-top:3px}.recipeDisclosure summary{font-weight:650;color:var(--green);font-size:.875rem;min-height:44px;cursor:pointer;display:flex;align-items:center;justify-content:space-between;list-style:none;gap:4px;line-height:1.3}
    .recipeDisclosure summary::-webkit-details-marker{display:none}.recipeDisclosure summary::after{content:'›';font-size:1.35rem}.recipeDisclosure[open] summary::after{content:'⌄'}
    .recipeDisclosure .row .btn{min-height:44px;flex:1 1 auto}.recipeDisclosure .platformRow{gap:5px}.recipeDisclosure p{font-size:.875rem;overflow-wrap:anywhere}
    .cartMarket{margin:0 0 16px}.cartMarket h4{margin:0;padding:10px 0 5px;color:var(--muted);font-size:.8125rem;font-weight:650;border-bottom:1px solid var(--line)}
    .cartMarket .cartItem{border-bottom:1px solid var(--line);padding:10px 0}.cartMarket .cartItem:last-child{border-bottom:0}.cartItem input{width:23px!important;height:23px!important}.cartItem .mini{border-radius:8px;overflow:hidden}
    @media(max-width:760px){
      .discoverHero{display:flex!important;align-items:flex-start!important;flex-wrap:wrap;padding:3px 0 7px!important;gap:3px!important}.discoverHero h1{font-size:1.4rem!important}.discoverHero .shop{margin:0!important;padding:0!important;gap:5px!important;flex:1 1 auto;justify-content:space-between}.discoverHero .shop a{min-height:44px!important;font-size:.75rem!important}.discoverHero .shop strong{font-size:.75rem!important}.discoverHero[hidden],body:has(.mobileMatches:not([hidden])) .discoverHero{display:none!important}
      #status{font-size:.75rem;margin:0 0 6px;padding:5px 8px}.main{padding-top:8px!important}
      .marketSwitch{display:flex!important;flex-wrap:nowrap!important;overflow-x:auto!important;scrollbar-width:none}.marketSwitch button{font-size:.75rem;flex:0 0 auto;min-height:44px}
      .discoverToolbar{margin-bottom:4px;gap:6px;grid-template-columns:minmax(0,1fr) auto}.discoverAdvanced{min-width:76px}.discoverAdvanced>summary{padding:0 9px;font-size:.8125rem;gap:6px}.discoverTools{margin-bottom:4px}
      .discoverTools>details{padding:1px 8px!important}.discoverTools>details>summary{font-size:.75rem;gap:4px!important;line-height:1.25}
      .chipRow{margin:2px 0!important}.chipRow button{min-height:38px!important;font-size:.75rem;padding:6px 9px!important}
      .toolLabel{font-size:.72rem}
      .goods{gap:8px!important}.product .photo{max-height:160px}.product .price{font-size:1.25rem}.product .de{font-size:.75rem}
      .recipeGrid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:9px!important}.recipeGrid .recipeBody{padding:9px!important}.recipeGrid .recipeBody h3{font-size:1rem!important}.recipeGrid .recipeBody>.badge{font-size:.625rem}.recipeGrid .recipeBody .row{display:flex;flex-direction:column;align-items:stretch}.recipeGrid .recipeBody .row .btn{width:100%}.recipeGrid .recipeDisclosure summary{font-size:.75rem}.recipeGrid .recipeBody .note{font-size:.75rem}.recipeGrid .recipeDisclosure .platformRow{display:grid}.recipeGrid .recipeDisclosure .videoLink{font-size:.75rem;white-space:normal;overflow-wrap:anywhere}.recipeGrid .recipeDisclosure .variant{padding:6px!important;overflow-wrap:anywhere}
      .recipeGrid>button{grid-column:1/-1}.cartMarket .cartItem{padding:12px 0}.cartMarket h4{padding-top:6px}
    }
    @media(max-width:359px){.recipeGrid{grid-template-columns:minmax(0,1fr)!important}.discoverAdvanced>summary{padding:0 8px}.discoverTools>details>summary{font-size:.6875rem}.discoverHero .shop strong{white-space:normal}.cartItem .qty button{min-width:44px}}
    .discoverHero[hidden]{display:none!important}
    .discoverAdvanced summary:focus-visible,.recipeDisclosure summary:focus-visible,.discoverTools summary:focus-visible{outline:3px solid var(--focus-ring);outline-offset:3px;border-radius:8px}
  `;document.head.append(css);
  renderAll();
})();
