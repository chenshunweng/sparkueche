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
  const panel=document.createElement('details');panel.className='panel';panel.style.cssText='margin:12px 0;padding:12px 14px';panel.innerHTML=`<summary style="cursor:pointer;min-height:44px;font-weight:800;display:flex;align-items:center;gap:8px">${german?'Grundnahrungsmittel':'基础食材'} <span class="count">${staples.length}</span></summary><p class="note">${german?'Übliche Zutaten ohne geprüfte Angebotspreise. Beim Auswählen werden sie ohne Preis in die Einkaufsliste übernommen.':'常规食材没有核实优惠价，选择后进入待补食材清单，不计入预计结账金额。部分亚洲调味品可能需在亚洲超市购买。'}</p><input id="pantrySearch" type="search" class="search" style="width:100%;margin-bottom:8px" placeholder="${german?'Zutaten suchen':'搜索基础食材'}"><div class="filters" id="pantryFilters"></div><div id="pantryItems" style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px"></div>`;
  const target=document.querySelector('.priceComparison')||document.querySelector('#offers .sectionHead');target.after(panel);
  let filter='全部';
  const label=r=>r[2]+' · '+r[3];
  const selected=r=>[label(r),r[2],r[3],ingredientLabel(r[1])].find(v=>state.extra.includes(v));
  function draw(){const q=$('pantrySearch').value.toLowerCase().trim();const cats=['全部',...new Set(staples.map(r=>r[0]))];$('pantryFilters').innerHTML=cats.map(c=>`<button type="button" class="${c===filter?'active':''}" data-pantry-cat="${esc(c)}">${esc(c)}</button>`).join('');$('pantryItems').innerHTML=staples.filter(r=>(filter==='全部'||filter===r[0])&&(!q||r.slice(2).join(' ').toLowerCase().includes(q))).map(r=>`<button type="button" class="smallbtn" data-pantry-id="${esc(r[1])}" aria-pressed="${!!selected(r)}" style="min-height:48px;text-align:left;overflow-wrap:anywhere;${selected(r)?'background:var(--light);color:var(--green)':''}"><b>${selected(r)?'✓':'+'} ${esc(german?r[3]:r[2])}</b><br><span class="note">${german?'Preis offen':esc(r[3])}</span></button>`).join('');}
  panel.addEventListener('input',e=>{if(e.target.id==='pantrySearch')draw();});panel.addEventListener('click',e=>{const c=e.target.closest('[data-pantry-cat]');if(c){filter=c.dataset.pantryCat;draw();return;}const b=e.target.closest('[data-pantry-id]');if(!b)return;const r=staples.find(x=>x[1]===b.dataset.pantryId);if(!r)return;const existing=selected(r);if(existing){state.extra=state.extra.filter(s=>s!==existing);delete state.extraDone[existing];}else state.extra.push(label(r));save();renderAll();draw();});
  panel.addEventListener('toggle',()=>{if(panel.open)draw();});
  const originalRender=renderHeader;renderHeader=function(){originalRender();const extras=allExtras().length;if(extras){$('navCount').textContent=`(${number()+extras})`;$('footCount').textContent+=(german?' · '+extras+' offen':' · '+extras+' 项待补');}if(expired())$('status').innerHTML=`<div class="statusLine"><b>${german?'Angebote abgelaufen':'优惠数据已过期'}</b></div><div>${german?'Keine alten Preise als aktuelle Angebote. Grundnahrungsmittel und Rezepte bleiben verfügbar.':'等待新一期核实数据。历史价格不可用于当前报价；仍可添加基础食材和菜谱。'}</div>`;};
  const oldRenderGoods=renderGoods;renderGoods=function(){oldRenderGoods();if(panel.open)draw();};
  const oldCard=card;card=function(r){return oldCard(r).replace(/disabled\s+(?=onclick="addRecipe)/,'');};
  const append=s=>{if(!s||state.extra.includes(s))return;const matched=staples.find(r=>[r[2],r[3],ingredientLabel(r[1])].includes(s));if(matched&&selected(matched))return;state.extra.push(s);};
  function merge(r){if(!r)return;for(const k of r.ids){const p=resolveIngredient(k);if(p&&!expired()){if(!state.picked[p.id])state.picked[p.id]=1;}else{const basic=staples.find(x=>x[1]===k);append(basic?label(basic):ingredientLabel(k));}}for(const s of r.extra)append(s);}
  addRecipe=function(id,notify=true){merge(recipe(id));save();renderAll();if(notify)toast(expired()?'已加入待补食材，价格待核实':'已合并已知商品和待补配料');};
  addPlanToCart=function(){state.excludedPlan=[];for(const id of new Set(state.plan.flat()))merge(recipe(id));save();renderAll();toast('已合并整包商品；多次用量请手动调整');};
  syncApple=function(){if(!reminderLines().length){toast('没有未完成的购物项目');return;}window.location.href=appleReminderLink();};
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
    .recipeThumb .sop-cover-fallback{display:none;position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;padding:8px;background:#e6f0e2;color:#244c38;font-size:12px;font-weight:600}
    .recipeThumb.sop-cover-failed .sop-cover-fallback{display:flex}
    .recipeThumb.sop-cover-failed img,.recipeThumb.sop-cover-failed .thumbLabel{visibility:hidden}
    .product{content-visibility:auto;contain-intrinsic-size:auto 240px}
    .sop-upcoming{display:block;color:#a55b20;font-weight:700;font-size:12px;margin-top:4px}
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
  renderGoods=function(){
    originalGoods();
    for(const card of $('goods').querySelectorAll('[data-product-id]')){
      const p=get(card.dataset.productId);
      if(p&&dateNow()<(p.start||data.start)){
        const note=document.createElement('span');
        note.className='sop-upcoming';
        note.textContent=tr('尚未开始促销','Angebot beginnt später');
        card.append(note);
      }
    }
  };
  renderAll();
})();

/* SparKüche: restrained, content-first visual refresh. */
(() => {
  const style = document.createElement('style');
  style.textContent = `
    :root{--bg:#f4f4f5;--card:#fff;--ink:#1d2520;--muted:#52605a;--green:#246344;--light:#e8f1eb;--line:#dce1de;--orange:#9a4c18;--sop-safe-footer:155px}
    body{font-family:system-ui,-apple-system,BlinkMacSystemFont,"PingFang SC","Microsoft YaHei",sans-serif;line-height:1.45}
    header{background:#fff;box-shadow:none}
    .logo{color:var(--ink);font-weight:750;letter-spacing:-.05em}.logo small{color:var(--muted)}
    .hero{background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:22px;gap:14px;padding:24px}
    .hero h1{font-weight:760;letter-spacing:-.045em;line-height:1.14}.hero p{color:var(--muted)}
    .hero .eyebrow{color:var(--green)}.hero .badge{background:var(--light);color:var(--green)}
    .hero .shop{background:var(--bg);border:1px solid var(--line);border-radius:16px;color:var(--ink)}
    .hero .shop a{background:var(--green);color:white}.hero .shop p{color:var(--muted)}
    .status:not(.expired){background:var(--card);border-color:var(--line);color:var(--muted)}.statusLine b{color:var(--ink)}
    .sectionHead h2{font-weight:720;letter-spacing:-.035em}.search{background:#fff;color:var(--ink);border:1px solid #c9d1cc;border-radius:12px;min-height:44px;font-size:1rem}
    .search::placeholder{color:#626d65;opacity:1}.filters button,.switches button,.smallbtn{font-weight:560;border-radius:12px}
    .filters button.active,.switches button.active{background:var(--green);border-color:var(--green);color:#fff}
    .product,.recipe,.panel,.day{background:var(--card);border:1px solid var(--line);border-radius:18px;box-shadow:none}
    .product{padding:10px;overflow-wrap:anywhere;contain-intrinsic-size:auto 270px}.product.selected{background:#f0f7f2;border-color:var(--green)}
    .product .de,.product .size,.source,.footer,.note{color:var(--muted)}.product .de{font-size:.8125rem;line-height:1.4}
    .product .size,.source,.priceTag{font-size:.75rem}.price{color:var(--green);font-weight:760;font-variant-numeric:tabular-nums;letter-spacing:-.04em}
    .price small{color:var(--muted)}.priceTag{border-radius:6px;background:#eef2ee;color:#365842}.priceTag.member{background:#e5edf8;color:#264c8c}
    .photo{background:#f0f1f0;border-radius:12px}.recipeBody h3{font-weight:720}.recipeBody p{font-size:.9375rem;line-height:1.6}
    .btn{border-radius:12px;font-weight:650;min-height:44px}.btn.secondary{background:var(--light);color:var(--green)}
    .btn:active,.smallbtn:active,.filters button:active,.switches button:active{filter:brightness(.92)}
    .footbar{background:#fff;box-shadow:0 -4px 18px #162c1208}.footbar strong{font-variant-numeric:tabular-nums;color:var(--ink)}
    .cartItem strong,.qty b{font-variant-numeric:tabular-nums}.modal{border-radius:22px}
    @media(max-width:760px){
      .hero{padding:12px!important;border-radius:16px}.hero h1{font-size:1.35rem!important}.hero .shop{background:transparent;border:0;padding:0!important}.hero .shop strong{color:var(--ink)}
      .main{padding-bottom:calc(var(--sop-safe-footer) + env(safe-area-inset-bottom) + 18px)!important}
      body:not(:has(#offers.active)) .footbar{display:none!important}
      body:not(:has(#offers.active)) .main{padding-bottom:calc(88px + env(safe-area-inset-bottom))!important}
      .navlinks{background:#fff;box-shadow:0 -4px 16px #152b180a}.navlinks .active{color:var(--green);background:var(--light)}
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
    @media(prefers-contrast:more){:root{--line:#86958a;--muted:#34433a}.btn:focus-visible,button:focus-visible,a:focus-visible,input:focus-visible{outline:3px solid #164f2e;outline-offset:3px}}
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
