/* Verified store snapshots for 7–12 December 2026; ordinary prices only. */
(() => {
  const german = uiLang === 'de';
  let markets = {
    Lidl: {address: initialData.address, source: initialData.source},
    REWE: {address: 'Müllerstr. 141, Berlin-Wedding', source: 'https://www.rewe.de/angebote/berlin-wedding/1765982/rewe-muellerstr-141'},
    EDEKA: {address: 'Müllerstr. 127, Berlin-Wedding', source: 'https://www.edeka.de/maerkte/408651/angebote/'},
  };
  const ed = 'https://offer-images.api.edeka/';
  const rw = 'https://img.rewe-static.de/';
  const R = path => rw+path+'_digital-image.png?impolicy=s-offers&imwidth=200';
  const E = path => ed+path+'.png?imwidth=360';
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
    ['REWE','strawberry','草莓','Erdbeeren','水果',250,249,['strawberry'],R('REWE_APP50_2026/8388230/28138435-76'),false,'2026-12-09'],
    ['REWE','scallion','小葱','Lauchzwiebeln','蔬菜','1 Bund',49,['scallion'],R('REWE_APP50_2026/7299285/31686353-19')],
    ['REWE','banana','香蕉','Bananen','水果',1000,199,['banana'],R('REWE_APP50_2026/4728971/33899957-5'),true],
    ['REWE','orange','橙子','Orangen','水果',1500,249,['orange'],R('Rewe50_2026/4740882/34573407-21')],
    ['REWE','celery','有机西芹','Bio Staudensellerie','蔬菜','1 Stück',169,['celery'],R('REWE_APP50_2026/3361241/12462690-12')],
    ['REWE','brussels','抱子甘蓝','Rosenkohl','蔬菜',500,85,['brussels'],R('Rewe50_2026/2496122/40094979-8')],
    ['REWE','apple','红苹果','Rote Tafeläpfel','水果',2000,299,['apple'],R('REWE_APP50_2026/1424855/30888509-35')],
    ['REWE','butter','Weihenstephan 黄油','Weihenstephan Butter','蛋奶',250,111,['butter'],R('Rewe50_2026/5005051/24074982-48')],
    ['REWE','maultaschen','施瓦本饺子','Bürger Maultaschen','主食',360,169,['maultaschen'],R('Rewe50_2026/8218587/1905830-109')],
    ['REWE','flammkuchen','阿尔萨斯薄饼面团','Tante Fanny Flammkuchenteig','主食',260,149,['flammkuchen'],R('Rewe50_2026/0471691/961940-392')],
    ['REWE','ham','火腿','Abraham Schinken','肉类',80,139,['ham'],R('Rewe50_2026/7340598/54787376-9')],
    ['REWE','turkey','火鸡肉丝','Frisches Puten-Geschnetzeltes','肉类',400,599,['turkey'],R('Rewe50_2026/9088405/57633191-11')],
    ['REWE','chickenleg','有机鸡全腿','REWE Bio Hähnchen-Schenkel','肉类',1000,1190,['chickenthigh'],R('Rewe50_2026/1267731/44574941-8'),true],
    ['REWE','porkroast','去骨猪里脊烤肉','Schweine-Lachsbraten','肉类',1000,799,['porklean','porkroast'],R('Rewe50_2026/2552370/21710754-28'),true],
    ['REWE','cremefraiche','有机法式酸奶油','REWE Bio Crème fraîche','蛋奶',150,85,['cremefraiche'],R('Rewe50_2026/8766234/36758544-18')],
    ['REWE','chickenthigh','去骨带皮鸡上腿','Nature & Respect Hähnchen-Oberschenkel','肉类',1000,1399,['chickenthigh','chickenmeat'],R('Rewe50_2026/8553875/32754447-27'),true],
    ['REWE','bratwurst','图林根生烤肠','Wolf Thüringer Rostbratwurst','肉类',450,399,['bratwurst'],R('Rewe50_2026/1139911/10575950-38')],
    ['REWE','porkgoulash','猪肉炖煮块','Schweine-Gulasch XXL','肉类',1000,777,['porklean','porkgoulash'],R('Rewe50_2026/9837389/54579182-12')],
    ['REWE','chicken','鸡肉薄片','Frische Hähnchen-Ministeaks','肉类',400,549,['chicken','chickenmeat'],R('Rewe50_2026/8508697/34526091-26')],
    ['REWE','pangasius','巴沙鱼柳','Deutsche See Pangasiusfilet','海鲜',320,459,['fishfillet','pangasius'],R('Rewe50_2026/8519804/32067921-16')],
    ['REWE','tomatopaste','三倍浓缩番茄膏','Oro di Parma Tomatenmark','调味品',200,129,['tomatopaste'],R('Rewe50_2026/0439975/1022900-406')],
    ['REWE','beefstock','牛肉高汤','Lacroix Rinder Fond','调味品','400 ml',199,['beefstock'],R('Rewe50_2026/4737970/7476770-102')],
    ['REWE','oil','玉米胚芽油','Mazola Keimöl','调味品','750 ml',349,['oil'],R('Rewe50_2026/8011511/30756589-60')],
    ['REWE','flour','小麦面粉 405','Aurora Weizenmehl Type 405','主食',1000,99,['flour'],R('Rewe50_2026/7580401/4772260-61')],
    ['REWE','pickles','腌黄瓜','Kühne Gewürzgurken','蔬菜','670 g / 360 g Abtropfgewicht',179,['pickles'],R('Rewe50_2026/0283533/1669640-83')],
    ['REWE','cannedtomato','罐装切块番茄','Oro di Parma stückige Tomaten','调味品',400,129,['cannedtomato'],R('Rewe50_2026/5795680/6694300-60')],
    ['REWE','applesauce','苹果泥','REWE Beste Wahl Apfelmus','水果',710,159,['applesauce'],R('Rewe50_2026/0130688/20795221-158')],
    ['EDEKA','raspberry','覆盆子','Driscoll’s Himbeeren','水果',125,199,['raspberry'],E('8c3b4615-c2ea-46fb-8ef3-77b25eae790c_P999991485247562696_VOR')],
    ['EDEKA','blueberry','蓝莓','Heidelbeeren','水果',125,199,['blueberry'],E('fbff4065-2b99-4c30-82b7-6594574b8152_P80476153_VOR_02')],
    ['EDEKA','blackberry','黑莓','Brombeeren','水果',125,199,['blackberry'],E('6fa80f96-e340-45a8-ade0-c83c45c62d68_brombeeren_250g_schale')],
    ['EDEKA','apple','Kanzi 苹果','Kanzi Tafeläpfel','水果',750,199,['apple'],E('15e34f38-f128-4649-9480-3325bdb22896_P80547635_OUG')],
    ['EDEKA','orange','Navelinas 橙子','WWF-Orangen Navelinas','水果',1500,249,['orange'],E('aede6f16-4ab9-49e8-b796-2291b3c25b3a_4311532173077_VOR_MI')],
    ['EDEKA','mandarin','小橘子','WWF-Clementinen','水果',1000,249,['mandarin'],E('72c9a868-66a6-4203-b1de-030300ab623f_4311532609989_OUG')],
    ['EDEKA','pineapple','菠萝','Ananas Extra sweet','水果','1 Stück',299,['pineapple'],E('c7ea6124-241e-48e2-9f18-6093fd083efa_4311527121335')],
    ['EDEKA','broccoli','有机西兰花','EDEKA Bio Brokkoli','蔬菜',400,149,['broccoli'],E('f3b467cd-7698-46ec-95ef-1499f2f77776_4311527074488_OUG_02')],
    ['EDEKA','cucumber','有机黄瓜','EDEKA Bio Salatgurken','蔬菜','1 Stück',99,['cucumber'],E('37c61350-c1b7-4ddc-b0ed-866a9c4c0652_4311527566310_DET')],
    ['EDEKA','snackcucumber','迷你黄瓜','Snackgurken','蔬菜',200,149,['cucumber'],E('da4ae3e5-5515-45f5-bd4f-27e6f3fd015d_8720892945372')],
    ['EDEKA','white-mushroom','有机白蘑菇','Bio-Champignons weiß','蔬菜',200,179,['mushroom'],E('01885343-7a5a-456e-839a-5bba7520ab0d_4311532264027_OUG')],
    ['EDEKA','kale','羽衣甘蓝','Grünkohl','蔬菜',1000,199,['kale'],E('801fe435-2c4f-4be6-a1f8-ad4b33d3c62f_gruenkohl'),false,'2026-12-10'],
    ['EDEKA','creamfine','Rama 烹饪奶油替代品','Rama Cremefine zum Kochen','蛋奶','250 ml',79,['creamfine'],E('a9771493-ad49-4b51-974d-df83e1704082_8719200040595_VOR')],
    ['EDEKA','yogurt','原味酸奶','Weihenstephan Joghurt mild','蛋奶',500,88,['yogurt'],E('fd62f52a-eda5-4b45-94b6-8b6bcd05f623_4008452031067')],
    ['EDEKA','skyr','原味高蛋白 Skyr','EDEKA Skyr Natur','蛋奶',1000,186,['skyr'],E('22694a2b-9b4d-48e5-8a92-3233c42daf7a_4311501187210_PER')],
    ['EDEKA','wrap','高蛋白卷饼','EDEKA Protein-Wraps','主食',320,126,['wrap'],E('a4e5af93-11aa-44ba-8c5a-36242e43b744_4311501043271_PER')],
    ['EDEKA','baguette','洋葱或辣椒法棍','Rustikales Baguette Zwiebel oder Peperoni','主食',300,79,['bread'],E('6b8674ad-4058-4a93-896c-ac5b30b44a9d_BO_Image_Rustikales_Peperonie_Baguette_300g_32')],
    ['EDEKA','vegetables','冷冻混合蔬菜','Leipziger Allerlei','蔬菜',1000,199,['mixedveg'],E('296dcff4-2aea-4a47-9647-a465d626e22d_4311501351123_PER')],
    ['EDEKA','salmon','冷冻有机三文鱼柳','EDEKA Bio Lachsfilet','海鲜',200,475,['salmon'],E('79d4aa80-45f7-4818-8e08-e890d1c4df4d_4311501623879_PER')],
    ['EDEKA','salmon-counter','挪威三文鱼柳（柜台）','Norwegisches Lachsfilet','海鲜',100,222,['salmon'],E('dd36f882-8e03-4ee4-bb83-3653ce04f1cd_40569_lachsfilet_hz')],
    ['EDEKA','cod','鳕鱼柳（柜台）','Kabeljau Loin','海鲜',100,349,['fishfillet','cod'],E('552980a6-6352-46b4-a119-a05b65daac7c_44879_Kabeljauloin_ohne_Haut_hz_2'),false,'2026-12-10'],
    ['EDEKA','sausage','维也纳香肠','Bauerngut Wiener Würstchen','肉类',200,199,['sausage'],E('d526b8fd-9788-49ef-8b7a-25c0228ea341_4008533204427')],
    ['EDEKA','ham','熟火腿','EDEKA Gourmet-Kochschinken','肉类',150,199,['ham'],E('76522914-a2e8-4b99-b8e8-0ca8149eb6af_4311501083284_PER')],
    ['EDEKA','roulade','牛肉卷用薄片','Bauerngut Rinderroulade','肉类',500,899,['roulade'],E('67dc60c4-cdb9-47e9-837a-5b5b7a77d0c5_9236_bg_rinderrouladen')],
    ['EDEKA','schnitzel','猪肉炸排用肉片','GUT&GÜNSTIG Schinkenschnitzel','肉类',500,449,['schnitzel','porklean'],E('c32717b1-4f93-41cb-9d1e-d907d558ddf1_4313249419271')],
    ['EDEKA','chicken','鸡胸肉','GUT&GÜNSTIG Hähnchen-Brustfilet','肉类',600,679,['chicken','chickenmeat'],E('a9024b5d-a41c-46b7-bb24-cc58eac7fafc_4003875121036')],
    ['EDEKA','drumstick','鸡小腿','Bauerngut Hähnchenunterkeulen','肉类',1000,499,['chickenthigh','drumstick'],E('26e0a715-a2da-4d80-a8ed-257bd2dfa312_11168_haehnchenunterschenkel_gewuerzt_deko'),true],
    ['EDEKA','turkey','火鸡排（柜台）','Bauerngut Putenschnitzel','肉类',100,129,['turkey'],E('619940d8-45d3-4ce6-9e6d-82599ab4cab7_60299_Putenschnitzel_13')],
    ['EDEKA','pasta','De Cecco 意面或千层面','De Cecco Pasta oder Lasagna','主食',500,149,['pasta','lasagna'],E('b99e1185-6ba6-461c-a4c1-7ad8ff1a551f_8001250120410_VOR')],
    ['EDEKA','cannedtomato','罐装番茄','Mutti Italienische Tomaten','调味品','300/400 g',149,['cannedtomato'],E('8abe3309-7d0a-4ba4-9188-dfa1d02df7ce_80042556_VOR')],
    ['EDEKA','pesto','意式青酱','EDEKA Herzstücke Pesto','调味品',190,149,['pesto'],E('fa7929a2-82e6-41d6-9112-cea88cbe5f24_4311501104538_PER')],
  ].map(([market,key,n,de,cat,size,price,ingredientKeys,photo,variable,start]) => ({id:market.toLowerCase()+'-'+key,market,n:german?de:n,de,cat:cat==='乳制品'?'蛋奶':cat,g:typeof size==='number'?size:undefined,qty:typeof size==='string'?size:size==null?'1 L':undefined,price,ingredientKeys,photo,variable,start:start||'2026-12-07',page:1,emoji:'🛒'}));

  const newRecipes = [
    ['frikadellen','德式煎肉饼','Frikadellen','肉类',['ground','egg','milk','shallot'],['面包','芥末','欧芹','香肠肉馅'],'RmYLoPByfJI','CALLEkocht'],
    ['kaesespaetzle','奶酪施瓦本面','Käsespätzle','主食',['egg','flour','cheese','shallot','butter'],['细香葱','肉豆蔻'],'w-_-HVuzlTI','CALLEkocht'],
    ['chili','墨西哥风味辣肉酱','Chili con Carne','肉类',['ground','pepper','corn','shallot'],['罐装番茄','红腰豆','番茄膏','甜椒粉'],'ox1cxjTkl94','Emmi kocht einfach'],
    ['bratkartoffeln','德式香煎土豆','Bratkartoffeln','主食',['potato','shallot','butter'],['培根','马郁兰'],'2eSBRP4AGBw','CALLEkocht'],
    ['lentil-soup','德式扁豆汤','Linsensuppe','汤粥',['potato','carrot','sausage'],['扁豆','培根','高汤'],'Y_3lIb50q-E','CALLEkocht'],
    ['pork-medallions','黑胡椒奶油猪里脊','Schweinemedaillons in Pfefferrahmsoße','肉类',['porkfilet','cream','garlic'],['高汤','绿胡椒','芥末','香草'],'epeu8A7vs08','natalie goes tasty'],
    ['shakshuka','番茄甜椒炖蛋','Shakshuka','蔬菜',['egg','pepper','shallot','oliveoil'],['罐装番茄','番茄膏','孜然'],'PBLBZnP2mo0','REWE Deine Küche'],
    ['lasagna','经典意式千层面','Lasagne al forno','主食',['lasagna','ground','cannedtomato','carrot','celery','milk','flour','butter','tomatopaste'],['帕玛森奶酪','培根','洋葱','肉豆蔻'],'am10EoRhreI','Emmi kocht einfach'],
    ['roulade','德式炖牛肉卷','Rinderrouladen','肉类',['roulade','pickles','shallot','tomatopaste'],['培根','芥末','红酒','蔬菜高汤'],'AghSLQ9RfXc','CALLEkocht'],
    ['flammkuchen','番茄西葫芦薄饼','Mediterraner Flammkuchen','主食',['flammkuchen','zucchini','tomato','cremefraiche','pesto','lemon'],['橄榄油','盐','胡椒'],'iX4tTu5JPpM','Thomas kocht'],
    ['brussels','培根洋葱抱子甘蓝','Rosenkohl mit Speck und Zwiebeln','蔬菜',['brussels','shallot'],['培根','肉豆蔻','盐','胡椒'],'Bvug5lz5jc4','CALLEkocht'],
    ['oven-chicken','烤鸡腿配土豆时蔬','Hähnchenschenkel mit Ofengemüse','肉类',['chickenthigh','potato','zucchini','pepper','shallot','oliveoil'],['迷迭香','百里香','甜椒粉'],'DcUcLEdQ3LQ','REWE Deine Küche'],
    ['kartoffelpuffer','德式土豆饼配苹果泥','Kartoffelpuffer mit Apfelmus','主食',['potato','egg','shallot','oats','oil','apple'],['糖','肉桂','苹果汁'],'e8cl8wEeu-o','CALLEkocht'],
    ['pork-neck-roast','香草烤猪颈肉','Schweinenackenbraten','肉类',['porkneck','tomato','shallot','garlic','oliveoil'],['酸豆','芥末','迷迭香','牛至'],'N7GcTPVI_CQ','CALLEkocht'],
  ].map(([id,name,nameDe,cat,ids,extra,youtubeId,author]) => ({id:'west-'+id,name:german?nameDe:name,nameDe,cat,ids,extra,youtubeId,author,cuisine:'Western',vid:'',sources:{youtube:'https://www.youtube.com/watch?v='+youtubeId},type:'已核对 YouTube 视频',note:'食材为独立整理的搭配建议；具体用量和做法以视频为准。'}));
  for(const [key,zh,de] of [['porkfilet','猪里脊','Schweinefilet'],['brussels','抱子甘蓝','Rosenkohl'],['lasagna','千层面片','Lasagneplatten'],['cannedtomato','罐装番茄','Dosentomaten'],['tomatopaste','番茄膏','Tomatenmark'],['roulade','牛肉卷用薄片','Rinderrouladen'],['pickles','腌黄瓜','Gewürzgurken'],['flammkuchen','薄饼面团','Flammkuchenteig'],['cremefraiche','法式酸奶油','Crème fraîche'],['pesto','意式青酱','Pesto'],['oil','食用油','Speiseöl'],['beefstock','牛肉高汤','Rinderfond']])ingredientNames[key]=german?de:zh;
  // Match cheap ingredients that are actually offered, not just free-text extras.
  for(const r of newRecipes){if(r.id==='west-chili'||r.id==='west-shakshuka'){r.ids.push('cannedtomato','tomatopaste');r.extra=r.extra.filter(s=>!['罐装番茄','番茄膏'].includes(s));}}
  for (const r of newRecipes) if (!recipe(r.id)) { recipes.push(r); dishGroups.push({id:r.id,name:r.name,variants:[r]}); }
  // The published snapshot is independent of the recipe catalog. Invalid or
  // unavailable snapshots never invent a price or extend an expired offer.
  const iso=s=>typeof s==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00:00Z'));
  const official=(m,s)=>{try{const u=new URL(s);return u.protocol==='https:'&&({Lidl:/^(?:www\.)?lidl\.de$/,REWE:/^(?:www\.)?rewe\.de$/,EDEKA:/^(?:www\.)?edeka\.de$/}[m]?.test(u.hostname));}catch{return false;}};
  function validSnapshot(s){
    if(!s||s.schema!==1||!iso(s.start)||!iso(s.end)||s.start>s.end||!iso(s.checkedAt)||!s.markets||!Array.isArray(s.products)||s.products.length>1500)return false;
    if(!['Lidl','REWE','EDEKA'].every(m=>s.markets[m]&&typeof s.markets[m].address==='string'&&official(m,s.markets[m].source)&&['partial','complete','unavailable'].includes(s.markets[m].coverage)))return false;
    const seen=new Set();for(const p of s.products){if(!p||!safeId(p.id)||seen.has(p.id)||!['Lidl','REWE','EDEKA'].includes(p.market)||typeof p.n!=='string'||typeof p.de!=='string'||typeof p.cat!=='string'||!Number.isInteger(p.price)||p.price<=0||p.price>100000||(!p.qty&&(!(p.g>0)||p.g>100000))||!iso(p.start)||!iso(p.end)||p.start<s.start||p.end>s.end||p.start>p.end||!Array.isArray(p.ingredientKeys)||p.ingredientKeys.some(k=>!safeId(k))||(p.plusPrice!=null&&(!Number.isInteger(p.plusPrice)||p.plusPrice<=0||p.plusPrice>p.price))||(p.photo&&!/^https:\/\//.test(p.photo)))return false;seen.add(p.id);}return true;
  }
  const snapshot=window.SPARK_WEEKLY;
  const oldStart=data.start;
  const previous=readLocal('sparkueche-v2-continuity',null);
  if(validSnapshot(snapshot)&&snapshot.start>=data.start){
    markets=snapshot.markets;
    const next={shop:'Lidl / REWE / EDEKA',address:'Berlin-Wedding',source:markets.Lidl.source,start:snapshot.start,end:snapshot.end,checkedAt:snapshot.checkedAt,reviewNote:snapshot.reviewNote,products:snapshot.products.map(p=>({...p,n:german?p.de:p.n}))};
    if(next.start===initialData.start&&data===initialData){Object.assign(initialData,next);data=initialData;}else data=next;
    if(oldStart!==data.start){
      const saved=readLocal('sparkueche-state-'+data.start,null);
      let carry=previous||{start:oldStart,favs:state.favs,budget:state.budget,plus:state.plus};if(!previous){let bestStart='';try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith('sparkueche-state-')){const st=k.slice(17);if(st<data.start&&st>bestStart){bestStart=st;carry=readLocal(k,carry)}}}}catch{}}if(carry&&(carry.favs?.length||carry.budget&&carry.budget!==40||carry.plus))window.__sparkMigrated=true;
      state=saved?{...defaults,...saved}:{...defaults,favs:[...(carry.favs||[])],budget:carry.budget||40,plus:!!carry.plus};
    }
  }else if(data===initialData&&data.start==='2026-12-07'){data.products.push(...offers.map(p=>({...p,end:data.end})));}
  else {renderAll();return;}
  const stale=p=>dateNow()>(p.end||data.end);
  const unpricedName=p=>p.de+' · '+(german?'Preis neu prüfen':'价格待核实');
  for(const p of data.products)if(stale(p)&&qty(p)>0){if(!state.checked[p.id]&&!state.extra.includes(unpricedName(p)))state.extra.push(unpricedName(p));delete state.picked[p.id];delete state.checked[p.id];}
  const originalSave=save;
  save=function(){originalSave();saveLocal('sparkueche-v2-continuity',{start:data.start,favs:state.favs,plan:state.plan,extra:state.extra,extraDone:state.extraDone,excludedPlan:state.excludedPlan,budget:state.budget,plus:state.plus,unpriced:items().filter(p=>!state.checked[p.id]).map(unpricedName)});};
  save();
  // Comparison groups are curated by equivalent ingredient, not the broad recipe aliases.
  const compareGroups = [
    ['pasta','干意面','Pasta (trocken)',['pasta','delverdepasta','rewe-pasta','edeka-pasta'],'kg'],
    ['tomato','小番茄','Kleine Tomaten',['tomato','cocktailtomato','edeka-tomato'],'kg'],
    ['broccoli','西兰花','Brokkoli',['broccoli','edeka-broccoli'],'kg'],
    ['mushroom','口蘑','Champignons',['mushroom','edeka-mushroom','edeka-white-mushroom'],'kg'],
    ['orange','橙子','Orangen',['orange','rewe-orange','edeka-orange'],'kg'],
    ['apple','苹果','Äpfel',['rewe-apple','edeka-apple'],'kg'],
    ['mandarin','橘子／克莱门氏柑','Mandarinen / Clementinen',['mandarin','edeka-mandarin'],'kg'],
    ['butter','纯黄油（含海盐款）','Butter (auch gesalzen)',['saltbutter','rewe-butter','edeka-butter'],'kg'],
    ['chicken','鸡胸肉／薄片','Hähnchenbrust / Ministeaks',['chicken','rewe-chicken','edeka-chicken'],'kg'],
    ['schnitzel','猪肉炸排用肉片','Schweineschnitzel',['schnitzel','edeka-schnitzel'],'kg'],
    ['porkroast','猪里脊烤肉','Schweinelachsbraten',['rewe-porkroast','edeka-porkroast'],'kg'],
    ['turkey','原味火鸡肉（不同切法）','Putenfleisch (versch. Zuschnitte)',['turkey','rewe-turkey','edeka-turkey'],'kg'],
    ['salmon','原味三文鱼（鲜/冻规格不同）','Lachs (frisch / TK)',['salmon','edeka-salmon','edeka-salmon-counter'],'kg'],
    ['creamfine','Rama 烹饪奶油替代品','Rama Cremefine zum Kochen',['creamfine','edeka-creamfine'],'l'],
    ['milk','牛奶（常温/鲜奶规格不同）','Milch (H-/Frischmilch)',['milk','edeka-milk'],'l'],
  ];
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
  const comparison=document.createElement('details');
  comparison.className='panel priceComparison';
  comparison.style.cssText='margin:12px 0;padding:12px 14px;min-width:0';
  comparison.innerHTML=`<summary class="toolSummary" style="cursor:pointer;font-weight:800;min-height:44px;display:flex;align-items:center;gap:8px"><span class="toolLabel">↔ ${german?'Preisvergleich':'跨超市比价'}</span> <span id="compareCount" class="count"></span></summary><p class="note">${german?'Vergleich nach Grundpreis, normale Angebote ohne App/Bonus. Sorten, Qualität und Packungsgrößen können abweichen. Spätere Angebote sind gekennzeichnet.':'统一按公斤或升比较普通优惠价，不含会员或积分。不同品牌、规格和品质仅供选购参考；未开始的优惠单独标注。'}</p><p class="note" id="compareFilterNote"></p><input id="compareSearch" class="search" style="width:100%;margin-bottom:10px" placeholder="${german?'Zutat suchen':'搜索比价食材'}"><div id="compareRows"></div>`;
  marketInfo.after(comparison);
  const unitAmount=(p,u)=>{if(u==='kg')return p.g>0?p.g/1000:0;const m=String(p.qty||'').match(/^(?:(\d+)\s*[×x]\s*)?(\d+(?:[.,]\d+)?)\s*(ml|l)$/i);return m?(Number(m[1]||1)*Number(m[2].replace(',','.'))/(m[3].toLowerCase()==='ml'?1000:1)):0;};
  const comparable=(ids,u,key)=>data.products.filter(p=>(ids.includes(p.id)||p.compareKey===key)&&unitAmount(p,u)>0).map(p=>({p,unitPrice:p.price/unitAmount(p,u),active:dateNow()>=(p.start||data.start)&&!stale(p)})).sort((a,b)=>a.unitPrice-b.unitPrice);
  function drawComparison(){
    const expanded=new Set([...$('compareRows').querySelectorAll('details[open]')].map(x=>x.querySelector('summary')?.textContent));
    const q=$('compareSearch').value.trim().toLowerCase();const goodsQ=($('offerSearch')?.value||'').trim().toLowerCase();const passes=p=>(market==='all'||storeOf(p)===market)&&(category==='全部'||category==='已选'&&qty(p)>0||p.cat===category||category===Number((p.start||data.start).slice(5,7))+'月'+Number((p.start||data.start).slice(-2))+'日起')&&(!goodsQ||(p.n+' '+p.de+' '+p.cat).toLowerCase().includes(goodsQ));const anyFilter=market!=='all'||category!=='全部'||!!goodsQ;const rows=compareGroups.map(([key,zh,de,ids,u])=>({name:german?de:zh,zh,de,u,offers:comparable(ids,u,key).filter(x=>passes(x.p))})).filter(g=>g.offers.length&&(new Set(g.offers.map(x=>storeOf(x.p))).size>1||anyFilter)&&(!q||[g.zh,g.de,...g.offers.map(x=>x.p.de)].join(' ').toLowerCase().includes(q)));const filterNote=$('compareFilterNote');if(filterNote)filterNote.textContent=anyFilter?(german?'Folgt den aktuellen Filtern (Markt/Kategorie/Suche).':'已跟随上方超市/类别/搜索筛选。'):(german?'Ohne Filter: alle Märkte.':'未筛选时比较全部超市。');
    $('compareCount').textContent=german?String(rows.length):rows.length+' 类';
    $('compareRows').innerHTML=rows.length?rows.map(g=>{const best=g.offers.find(x=>x.active)?.unitPrice;return `<details style="border-top:1px solid var(--line);padding:10px 0"><summary style="cursor:pointer;font-weight:700;min-height:36px">${esc(g.name)} · ${german?'ab':'最低有效价'} ${best===undefined?'—':euro(Math.round(best))+'/'+g.u}</summary>${g.offers.map(({p,unitPrice,active})=>`<div style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px;align-items:center;padding:9px 0;border-top:1px solid var(--line)"><div><strong>${esc(storeOf(p))} · ${esc(p.n)}</strong><div class="note">${esc(packageLabel(p))} · ${euro(p.price)} · ${euro(Math.round(unitPrice))}/${g.u}${active&&unitPrice===best?' · '+(german?'Günstigster aktuell':'当前最低'):' · '+(active?(german?'Gültig':'有效'):dateNow()>data.end?(german?'Abgelaufen':'已过期'):(german?'ab ':'起始日期 ')+(p.start||data.start).slice(5))}</div></div><button type="button" class="smallbtn" data-compare-id="${esc(p.id)}" aria-pressed="${!!qty(p)}" ${expired()?'disabled':''} style="min-width:44px;min-height:44px">${qty(p)?'✓':'+'}</button></div>`).join('')}</details>`;}).join(''):`<p class="note">${german?'Keine vergleichbaren Angebote für die aktuellen Filter.':'当前筛选下没有可比报价，调整筛选后再看。'}</p>`;
    for(const d of $('compareRows').querySelectorAll('details'))d.open=expanded.has(d.querySelector('summary')?.textContent);
  }
  comparison.addEventListener('input',event=>{if(event.target.id==='compareSearch')drawComparison();});
  comparison.addEventListener('click',event=>{const b=event.target.closest('[data-compare-id]');if(!b)return;track('compare-add','Comparison add');const open=[...$('compareRows').querySelectorAll('details')].map(d=>d.open);toggle(b.dataset.compareId);drawComparison();[...$('compareRows').querySelectorAll('details')].forEach((d,i)=>d.open=!!open[i]);});
  function drawMarkets() {
    controls.innerHTML = ['all',...Object.keys(markets)].map(m=>`<button type="button" class="${m===market?'active':''}" data-market="${m}" aria-pressed="${m===market}" style="min-height:44px">${m==='all'?(german?'Alle':'全部超市'):m} · ${data.products.filter(p=>m==='all'||storeOf(p)===m).length}</button>`).join('');
    marketInfo.innerHTML=Object.entries(markets).filter(([m])=>market==='all'||market===m).map(([m,v])=>{const u=v.flyer||v.source;const link=/^https:\/\//.test(u||'')?`<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" style="display:inline-block;margin:4px 12px 4px 0">${m} · ${german?'Angebote':'官方优惠'} ↗</a>`:`<span style="display:inline-block;margin:4px 12px 4px 0">${m}</span>`;return link+`<span>${v.coverage==='complete'?(german?'vollständig geprüft':'完整核对'):v.coverage==='unavailable'?(german?'nicht verfügbar':'暂不可用'):(german?'Teilauswahl':'部分收录')}</span> `;}).join('');
    drawComparison();
  }
  controls.addEventListener('click',event=>{const b=event.target.closest('[data-market]');if(!b)return;market=b.dataset.market;category='全部';track('market-filter','Market filter: '+market);renderHeader();renderGoods();});
  const oldPhoto=assumePhoto;
  assumePhoto=function(p,eager){if(!p.photo)return oldPhoto(p,eager);return `<span class="photo"><img alt="${esc(p.de)} · ${storeOf(p)}" src="${esc(p.photo)}" loading="${eager?'eager':'lazy'}"${eager?' fetchpriority="high"':''} decoding="async" referrerpolicy="no-referrer" style="inset:0;width:100%;height:100%;object-fit:contain" onerror="this.hidden=true;this.parentElement.textContent='🛒'"></span>`;};
  const oldGoods=renderGoods;
  const sourceLabel=p=>storeOf(p)+' · '+(german?'ab '+(p.start||data.start).slice(8)+'.'+(p.start||data.start).slice(5,7)+'.':Number((p.start||data.start).slice(5,7))+'月'+Number((p.start||data.start).slice(8))+'日起')+(stale(p)?(german?' · abgelaufen':' · 已过期'):'');
  const fixGoodsCards=()=>{for(const el of $('goods').querySelectorAll('button[data-product-id]')){if(el.dataset.chunkFixed)continue;el.dataset.chunkFixed='1';const p=get(el.dataset.productId);if(!p)continue;const source=el.querySelector('.source');if(storeOf(p)!=='Lidl'||!p.legacyPhoto){source.textContent=sourceLabel(p);if(p.plusPrice==null)el.querySelector('.priceTag').textContent=german?'Normalpreis':'普通优惠价';}else source.prepend('Lidl · ');if(stale(p))el.disabled=true;}};
  (window.__goodsChunkHooks=window.__goodsChunkHooks||[]).push(fixGoodsCards);
  renderGoods=function(){const products=data.products;try{if(market!=='all')data.products=products.filter(p=>storeOf(p)===market);oldGoods();}finally{data.products=products;}fixGoodsCards();drawMarkets();};
  const oldHeader=renderHeader;
  renderHeader=function(){oldHeader();const sn=$('shopName'),sa=$('shopAddress');if(sn)sn.textContent=market==='all'?'Lidl · REWE · EDEKA':market;if(sa)sa.textContent=market==='all'?'Berlin-Wedding':markets[market].address;const link=$('flyer')||document.querySelector('.statusFlyer');if(link){const mv=market==='all'?markets.Lidl:markets[market];const u=mv.flyer||mv.source;if(/^https:\/\//.test(u||'')){link.hidden=false;link.href=u;link.textContent=german?(market==='all'?'Prospekt':market+'-Prospekt'):(market==='all'?'宣传册':market+' 宣传册');}else link.hidden=true;}};
  const oldToggle=toggle;
  toggle=function(id){const p=get(id);if(p&&stale(p)){toastError(german?'Angebot abgelaufen':'该商品优惠已过期');return;}oldToggle(id);const el=[...$('goods').querySelectorAll('button[data-product-id]')].find(x=>x.dataset.productId===id);if(p&&el&&p.market)el.querySelector('.source').textContent=sourceLabel(p);drawComparison();};
  const oldCart=renderCart;
  renderCart=function(){oldCart();[...$('cartItems').querySelectorAll('.cartItem')].forEach((el,i)=>{const p=items()[i];if(p)el.querySelector('.info strong').prepend(storeOf(p)+' · ');});const totals=Object.entries(markets).map(([m])=>[m,items().filter(p=>storeOf(p)===m).reduce((s,p)=>s+qty(p)*price(p),0)]).filter(x=>x[1]>0);if(totals.length)$('cartTotals').insertAdjacentHTML('beforeend',`<div style="border-top:1px solid var(--line);padding-top:8px">${totals.map(([m,c])=>`<div style="display:flex;justify-content:space-between;margin:5px 0"><b>${m}</b><span>${euro(c)}</span></div>`).join('')}</div>`);};
  addPlanToCart=function(){if(expired()){toastError('该期价格已过期');return;}state.excludedPlan=[];for(const id of new Set(state.plan.flat())){const r=recipe(id);if(!r)continue;for(const k of r.ids){const p=resolveIngredient(k);if(p&&!state.picked[p.id])state.picked[p.id]=1;}for(const s of [...r.extra,...r.ids.filter(k=>!resolveIngredient(k)).map(ingredientLabel)])if(!state.extra.includes(s))state.extra.push(s);}save();renderAll();toast('已合并整包商品；多次用量请手动调整');};
  const oldText=cartText;
  cartText=function(){return oldText()+'\n'+Object.entries(markets).map(([m,v])=>m+': '+(v.flyer||v.source)).join('\n');};
  reminderLines=function(){return [...new Set([...items().filter(p=>!state.checked[p.id]).map(p=>`${storeOf(p)} · ${p.de} · ${reminderCanonicalText(packageLabel(p))} × ${qty(p)}`),...allExtras().filter(s=>!state.extraDone[s]).map(reminderCanonicalText)].filter(Boolean))];};
  const oldImport=importData;
  importData=async function(e){await oldImport(e);if(data!==initialData){market='all';controls.remove();marketInfo.remove();comparison.remove();renderGoods=oldGoods;renderHeader=oldHeader;toggle=oldToggle;renderCart=oldCart;cartText=oldText;renderAll();}};
  // Prefer selected products first, then current offers and affordable normal packages.
  resolveIngredient=function(key){const candidates=[...new Map([...(ingredientAliases[key]||[key]).map(get).filter(Boolean),...data.products.filter(p=>p.ingredientKeys?.includes(key))].map(p=>[p.id,p])).values()].filter(p=>!stale(p));const active=p=>dateNow()>=(p.start||data.start)&&!stale(p);return candidates.find(p=>qty(p)>0)||candidates.sort((a,b)=>Number(active(b))-Number(active(a))||Number(a.g===100)-Number(b.g===100)||price(a)-price(b))[0]||null;};
  renderAll();if(window.__sparkMigrated&&!window.__sparkMigratedShown){window.__sparkMigratedShown=true;toast(german?'Deine Favoriten und Budgeteinstellung wurden wiederhergestellt':'已恢复你的收藏与预算设置')}
})();
