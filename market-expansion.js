/* Verified store snapshots for 7–12 December 2026; ordinary prices only. */
(() => {
  const german = uiLang === 'de';
  const markets = {
    Lidl: {address: initialData.address, source: initialData.source},
    REWE: {address: 'Müllerstr. 141, Berlin-Wedding', source: 'https://www.rewe.de/marktseite/berlin-wedding/1765982/rewe-markt-muellerstr-141'},
    EDEKA: {address: 'Müllerstr. 127, Berlin-Wedding', source: 'https://www.edeka.de/maerkte/408651/angebote/'},
  };
  const ed = 'https://offer-images.api.edeka/';
  const rw = 'https://img.rewe-static.de/';
  const offers = [
    ['REWE','pasta','De Cecco 意面','De Cecco Pasta','主食',500,111,['pasta'],rw+'Rewe50_2026/3742016/1772330-101_digital-image.png?impolicy=s-offers&imwidth=200'],
    ['REWE','porkfilet','猪里脊','Schweinefilet','肉类',1000,890,['porkfilet','porklean'],rw+'Rewe50_2026/2532018/56499885-21_digital-image.png?impolicy=s-offers&imwidth=200',true],
    ['EDEKA','porkroast','瘦猪里脊烤肉','Bauerngut Schweinelachsbraten','肉类',1000,599,['porklean'],ed+'8382c882-df54-473f-bd9e-6312ab9e51dc_6141_Bauerngut_Schweinelachsbraten_HZ_Stack_689.png?imwidth=550',true],
    ['EDEKA','tomato','迷你李形番茄','Mini-Pflaumentomaten','蔬菜',500,149,['tomato'],ed+'be2b794d-88ef-4b88-ba4e-0d339b2580d3_4311532580486_OUG.png?imwidth=550'],
    ['EDEKA','potato','勃兰登堡土豆','EDEKA Regional Speisekartoffeln','蔬菜',2000,199,['potato'],ed+'c8571637-5087-4df4-bda7-3e41e028f04a_4311532713402_OUG.png?imwidth=360'],
    ['EDEKA','pepper','红尖椒','Rote Spitzpaprika','蔬菜',500,149,['pepper'],ed+'6b162374-20f9-480e-be05-5170a5b7fddf_Spitzpaprika.png?imwidth=360',false,'2026-12-10'],
    ['EDEKA','mushroom','有机棕蘑菇','Bio-Champignons braun','蔬菜',200,179,['mushroom'],ed+'8c8ac388-ecd7-4729-993a-f190f31418ff_4311532264041_OUG.png?imwidth=374'],
    ['EDEKA','zucchini','西葫芦','Zucchini grün','蔬菜',1000,149,['zucchini'],ed+'51545388-7079-46b7-a358-9d5eb3a235b5_P999991485247562669_DET.png?imwidth=374',true],
    ['EDEKA','butter','Landliebe 黄油','Landliebe Butter','乳制品',250,99,['butter'],ed+'fd1847b5-14cd-4d6f-80f8-1a34a73668fe_4067517000349.png?imwidth=360'],
    ['EDEKA','milk','无乳糖鲜奶','Minus L Frische Milch','乳制品',null,179,['milk'],ed+'b89bd3f1-7aa4-4e47-8e4a-3d7a00d79d6e_4062800008651_VOR.png?imwidth=360'],
    ['EDEKA','geramont','法式软奶酪','Géramont Natur','乳制品',200,229,[],ed+'46bc8da3-9f85-4eb5-8ccc-05732b89341b_3161710000678_PER.png?imwidth=550'],
  ].map(([market,key,n,de,cat,g,price,ingredientKeys,photo,variable,start]) => ({id:market.toLowerCase()+'-'+key,market,n:german?de:n,de,cat,g,qty:g?undefined:'1 L',price,ingredientKeys,photo,variable,start:start||'2026-12-07',page:1,emoji:'🛒'}));

  const newRecipes = [
    ['frikadellen','德式煎肉饼','Frikadellen','肉类',['ground','egg','milk','shallot'],['面包','芥末','欧芹','香肠肉馅'],'RmYLoPByfJI','CALLEkocht'],
    ['kaesespaetzle','奶酪施瓦本面','Käsespätzle','主食',['egg','flour','cheese','shallot','butter'],['细香葱','肉豆蔻'],'w-_-HVuzlTI','CALLEkocht'],
    ['chili','墨西哥风味辣肉酱','Chili con Carne','肉类',['ground','pepper','corn','shallot'],['罐装番茄','红腰豆','番茄膏','甜椒粉'],'ox1cxjTkl94','Emmi kocht einfach'],
    ['bratkartoffeln','德式香煎土豆','Bratkartoffeln','主食',['potato','shallot','butter'],['培根','马郁兰'],'2eSBRP4AGBw','CALLEkocht'],
    ['lentil-soup','德式扁豆汤','Linsensuppe','汤粥',['potato','carrot','sausage'],['扁豆','培根','高汤'],'Y_3lIb50q-E','CALLEkocht'],
    ['pork-medallions','黑胡椒奶油猪里脊','Schweinemedaillons in Pfefferrahmsoße','肉类',['porkfilet','cream','garlic'],['高汤','绿胡椒','芥末','香草'],'epeu8A7vs08','natalie goes tasty'],
    ['shakshuka','番茄甜椒炖蛋','Shakshuka','蔬菜',['egg','pepper','shallot','oliveoil'],['罐装番茄','番茄膏','孜然'],'PBLBZnP2mo0','REWE Deine Küche'],
  ].map(([id,name,nameDe,cat,ids,extra,youtubeId,author]) => ({id:'west-'+id,name:german?nameDe:name,nameDe,cat,ids,extra,youtubeId,author,cuisine:'Western',vid:'',sources:{youtube:'https://www.youtube.com/watch?v='+youtubeId},type:'已核对 YouTube 视频',note:'食材为独立整理的搭配建议；具体用量和做法以视频为准。'}));
  ingredientNames.porkfilet = german?'Schweinefilet':'猪里脊';
  for (const r of newRecipes) if (!recipe(r.id)) { recipes.push(r); dishGroups.push({id:r.id,name:r.name,variants:[r]}); }
  if (data !== initialData || data.start !== '2026-12-07') { renderAll(); return; }
  data.products.push(...offers);
  const storeOf = p => p?.market || 'Lidl';
  let market = 'all';
  const controls = document.createElement('div');
  controls.className='switches marketSwitch';
  controls.setAttribute('aria-label',german?'Supermärkte':'超市');
  controls.style.cssText='display:flex;gap:6px;flex-wrap:wrap;margin:12px 0';
  document.querySelector('#offers .sectionHead').after(controls);
  const marketInfo = document.createElement('div');
  marketInfo.className = 'note';
  controls.after(marketInfo);
  function drawMarkets() {
    controls.innerHTML = ['all',...Object.keys(markets)].map(m=>`<button type="button" class="${m===market?'active':''}" data-market="${m}" aria-pressed="${m===market}" style="min-height:44px">${m==='all'?(german?'Alle Märkte':'全部超市'):m} · ${data.products.filter(p=>m==='all'||storeOf(p)===m).length}</button>`).join('');
    marketInfo.innerHTML=Object.entries(markets).filter(([m])=>market==='all'||market===m).map(([m,v])=>`<a href="${esc(v.source)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:4px 12px 4px 0">${m} · ${german?'Angebote':'官方优惠'} ↗</a>`).join('');
  }
  controls.addEventListener('click',event=>{const b=event.target.closest('[data-market]');if(!b)return;market=b.dataset.market;category='全部';renderHeader();renderGoods();});
  const oldPhoto=assumePhoto;
  assumePhoto=function(p){if(!p.photo)return oldPhoto(p);return `<span class="photo"><img alt="${esc(p.de)} · ${storeOf(p)}" src="${esc(p.photo)}" loading="lazy" referrerpolicy="no-referrer" style="inset:0;width:100%;height:100%;object-fit:contain" onerror="this.hidden=true;this.parentElement.textContent='🛒'"></span>`;};
  const oldGoods=renderGoods;
  renderGoods=function(){const products=data.products;try{if(market!=='all')data.products=products.filter(p=>storeOf(p)===market);oldGoods();}finally{data.products=products;}for(const el of $('goods').querySelectorAll('button[data-product-id]')){const p=get(el.dataset.productId);if(!p)continue;const source=el.querySelector('.source');if(p.market){source.textContent=p.market+' · '+(german?'ab '+(p.start||data.start).slice(8)+'.12.':(p.start||data.start).slice(8)+'日 起');el.querySelector('.priceTag').textContent=german?'Normalpreis':'普通优惠价';}else source.prepend('Lidl · ');}drawMarkets();};
  const oldHeader=renderHeader;
  renderHeader=function(){oldHeader();$('shopName').textContent=market==='all'?'Lidl · REWE · EDEKA':market;$('shopAddress').textContent=market==='all'?'Berlin-Wedding':markets[market].address;$('flyer').href=market==='all'?markets.Lidl.source:markets[market].source;};
  const oldToggle=toggle;
  toggle=function(id){oldToggle(id);const p=get(id),el=[...$('goods').querySelectorAll('button[data-product-id]')].find(x=>x.dataset.productId===id);if(p&&el&&p.market)el.querySelector('.source').textContent=p.market+' · '+(german?'ab '+p.start.slice(8)+'.12.':p.start.slice(8)+'日 起');};
  const oldCart=renderCart;
  renderCart=function(){oldCart();[...$('cartItems').querySelectorAll('.cartItem')].forEach((el,i)=>{const p=items()[i];if(p)el.querySelector('.info strong').prepend(storeOf(p)+' · ');});};
  addPlanToCart=function(){if(expired()){toast('该期价格已过期');return;}state.excludedPlan=[];for(const id of new Set(state.plan.flat())){const r=recipe(id);if(!r)continue;for(const k of r.ids){const p=resolveIngredient(k);if(p&&!state.picked[p.id])state.picked[p.id]=1;}for(const s of [...r.extra,...r.ids.filter(k=>!resolveIngredient(k)).map(ingredientLabel)])if(!state.extra.includes(s))state.extra.push(s);}save();renderAll();toast('已合并整包商品；多次用量请手动调整');};
  const oldText=cartText;
  cartText=function(){let result=oldText();for(const p of items())result=result.replace(`${p.n} (${p.de})`,`${storeOf(p)} · ${p.n} (${p.de})`);return result.replace('｜Lidl','｜Lidl / REWE / EDEKA')+'\n'+Object.entries(markets).map(([m,v])=>m+': '+v.source).join('\n');};
  reminderLines=function(){return [...new Set([...items().filter(p=>!state.checked[p.id]).map(p=>`${storeOf(p)} · ${p.de} · ${reminderCanonicalText(packageLabel(p))} × ${qty(p)}`),...allExtras().filter(s=>!state.extraDone[s]).map(reminderCanonicalText)].filter(Boolean))];};
  const oldImport=importData;
  importData=async function(e){await oldImport(e);if(data!==initialData){market='all';controls.remove();marketInfo.remove();renderGoods=oldGoods;renderHeader=oldHeader;renderAll();}};
  renderAll();
})();
