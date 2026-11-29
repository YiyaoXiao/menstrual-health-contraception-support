(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.CycleCatalog=factory()})(typeof globalThis!=='undefined'?globalThis:this,function(){
'use strict';
const label=id=>'https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid='+id;
const subtypes=[];const products=[];
function group(id,method,family,ingredients,keywords=''){subtypes.push({id,method,family,ingredients,name:ingredients,keywords})}
function item(id,subtype,brand,strength,specification,pack,source,aliases=''){products.push({id,subtype,brand,strength,specification,pack,source,aliases})}
group('pill-lng-ee','pill','Combined pill','Levonorgestrel + ethinyl estradiol','COC estrogen EE 左炔诺孕酮 炔雌醇');
group('pill-nea-ee','pill','Combined pill','Norethindrone acetate + ethinyl estradiol','COC estrogen EE norethisterone acetate 醋酸炔诺酮');
group('pill-ngm-ee','pill','Combined pill','Norgestimate + ethinyl estradiol','COC estrogen EE 诺孕酯');
group('pill-dsg-ee','pill','Combined pill','Desogestrel + ethinyl estradiol','COC estrogen EE 去氧孕烯');
group('pill-drsp-ee','pill','Combined pill','Drospirenone + ethinyl estradiol','COC estrogen EE 屈螺酮');
group('pill-dng-ev','pill','Combined pill','Estradiol valerate + dienogest','COC multiphasic estrogen 戊酸雌二醇 地诺孕素');
group('pill-drsp-e4','pill','Combined pill','Drospirenone + estetrol','COC estrogen E4 屈螺酮 雌四醇');
group('pill-net','pill','Progestin-only pill','Norethindrone','POP mini pill no estrogen norethisterone 炔诺酮');
group('pill-ng','pill','Progestin-only pill','Norgestrel','POP mini pill no estrogen 炔诺孕酮');
group('pill-drsp','pill','Progestin-only pill','Drospirenone','POP mini pill no estrogen 屈螺酮');
group('iud-lng','iud','Hormonal IUD','Levonorgestrel','LNG IUS intrauterine hormonal 左炔诺孕酮');
group('iud-cu','iud','Nonhormonal IUD','Copper','copper Cu hormone free 铜');
group('implant-eng','implant','Progestin-only implant','Etonogestrel','single rod ENG 依托孕烯');
group('patch-ngmn-ee','patch','Combined patch','Norelgestromin + ethinyl estradiol','estrogen EE transdermal');
group('patch-lng-ee','patch','Combined patch','Levonorgestrel + ethinyl estradiol','estrogen EE transdermal');
group('ring-eng-ee','ring','Combined vaginal ring','Etonogestrel + ethinyl estradiol','estrogen EE vaginal');
group('ring-sa-ee','ring','Combined vaginal ring','Segesterone acetate + ethinyl estradiol','estrogen EE reusable vaginal');
group('injection-im','injection','Intramuscular (IM) injection','Medroxyprogesterone acetate','DMPA progestin only muscle shot 醋酸甲羟孕酮');
group('injection-sc','injection','Subcutaneous (SC) injection','Medroxyprogesterone acetate','DMPA progestin only subQ skin shot 醋酸甲羟孕酮');
group('condom-external','condom','Barrier method','External condom','male condom');
group('condom-internal','condom','Barrier method','Internal condom','female condom');
item('aviane-100-20','pill-lng-ee','Aviane','0.1 mg / 20 mcg','Per active tablet: levonorgestrel 0.1 mg + ethinyl estradiol 20 mcg.','28-tablet pack · 21 hormone tablets + 7 inactive tablets',label('411e6e51-b435-4f86-b39f-3377f009b0e9'),'0.10 mg 0.02 mg 100 mcg');
item('junel-fe-1-20','pill-nea-ee','Junel Fe 1/20','1 mg / 20 mcg','Per hormone tablet: norethindrone acetate 1 mg + ethinyl estradiol 20 mcg.','28-tablet pack · 21 hormone tablets + 7 nonhormonal iron tablets',label('ea62a66e-d45d-11be-e053-2a95a90a7801'),'0.02 mg');
item('junel-fe-1-5-30','pill-nea-ee','Junel Fe 1.5/30','1.5 mg / 30 mcg','Per hormone tablet: norethindrone acetate 1.5 mg + ethinyl estradiol 30 mcg.','28-tablet pack · 21 hormone tablets + 7 nonhormonal iron tablets',label('0428e1fd-3e1b-44fe-83fe-cf6be0915552'),'0.03 mg');
item('sprintec','pill-ngm-ee','Sprintec','0.25 mg / 35 mcg','Per active tablet: norgestimate 0.25 mg + ethinyl estradiol 35 mcg.','28-tablet pack · 21 hormone tablets + 7 inactive tablets',label('d9252820-131a-4870-8b11-945d1bfd5659'),'0.035 mg');
item('apri','pill-dsg-ee','Apri','0.15 mg / 30 mcg','Per active tablet: desogestrel 0.15 mg + ethinyl estradiol 30 mcg.','28-tablet pack · 21 hormone tablets + 7 inactive tablets',label('a9e08f9b-9862-4c2c-8302-53dc82d85126'),'0.03 mg');
item('yaz','pill-drsp-ee','Yaz','3 mg / 20 mcg','Per active tablet: drospirenone 3 mg + ethinyl estradiol 20 mcg.','28-tablet pack · 24 hormone tablets + 4 inactive tablets',label('065f33e4-b587-4e66-b896-ca9ab7b7c876'),'0.02 mg');
item('yasmin','pill-drsp-ee','Yasmin','3 mg / 30 mcg','Per active tablet: drospirenone 3 mg + ethinyl estradiol 30 mcg.','28-tablet pack · 21 hormone tablets + 7 inactive tablets',label('bc2be936-aa7e-4eb2-868d-a65970d85b79'),'0.03 mg');
item('natazia','pill-dng-ev','Natazia','Multiphasic · variable strengths','Pack sequence: 2 tablets estradiol valerate 3 mg; 5 tablets estradiol valerate 2 mg + dienogest 2 mg; 17 tablets estradiol valerate 2 mg + dienogest 3 mg; 2 tablets estradiol valerate 1 mg; 2 inactive tablets.','28-tablet pack · 26 hormone tablets + 2 inactive tablets',label('02c91fba-9c47-43ef-ac78-e82369798834'));
item('nextstellis','pill-drsp-e4','Nextstellis','3 mg / 14.2 mg','Per active tablet: drospirenone 3 mg + estetrol 14.2 mg.','28-tablet pack · 24 hormone tablets + 4 inactive tablets',label('c5270073-d083-4109-ae4b-156986175e0a'));
item('camila','pill-net','Camila','0.35 mg','Per tablet: norethindrone 0.35 mg.','28 hormone tablets · no inactive tablets',label('b6ae15fd-6be0-48c6-8f8d-793fba0dbc87'),'350 mcg');
item('opill','pill-ng','Opill','0.075 mg','Per tablet: norgestrel 0.075 mg.','28 hormone tablets per blister · no inactive tablets',label('69dfa2ac-6a7e-4587-929c-9acabd97973b'),'75 mcg');
item('slynd','pill-drsp','Slynd','4 mg','Per active tablet: drospirenone 4 mg.','28-tablet pack · 24 hormone tablets + 4 inactive tablets',label('db32bc55-f295-4d87-9dbb-0a2f45573dcf'));
item('mirena','iud-lng','Mirena','52 mg total','Levonorgestrel 52 mg is the total amount in the device, not a daily dose.','Intrauterine system','https://www.mirenahcp.com/');
item('liletta','iud-lng','Liletta','52 mg total','Levonorgestrel 52 mg is the total amount in the device, not a daily dose.','Intrauterine system','https://www.liletta.com/');
item('kyleena','iud-lng','Kyleena','19.5 mg total','Levonorgestrel 19.5 mg is the total amount in the device, not a daily dose.','Intrauterine system','https://www.kyleena-us.com/');
item('skyla','iud-lng','Skyla','13.5 mg total','Levonorgestrel 13.5 mg is the total amount in the device, not a daily dose.','Intrauterine system','https://www.skyla-us.com/');
item('paragard','iud-cu','Paragard','Copper T380A','Copper-bearing intrauterine device; contains no contraceptive hormone.','T-shaped copper IUD','https://www.paragard.com/');
item('nexplanon','implant-eng','Nexplanon','68 mg total','Etonogestrel 68 mg is the total amount in the implant, not a daily dose.','Single radiopaque implant rod','https://www.nexplanon.com/');
item('xulane','patch-ngmn-ee','Xulane','150 / 35 mcg per day','Labeled delivery: norelgestromin 150 mcg/day + ethinyl estradiol 35 mcg/day.','Transdermal patch',label('f7848550-086a-43d8-8ae5-047f4b9e4382'));
item('twirla','patch-lng-ee','Twirla','40 / 10 mcg per day','Current label (June 2026): levonorgestrel 40 mcg/day + ethinyl estradiol 10 mcg/day.','Transdermal patch',label('bcaf8db0-1750-425d-b008-255b5e7a9cc6'));
item('nuvaring','ring-eng-ee','NuvaRing','120 / 15 mcg per day','Average release: etonogestrel 120 mcg/day + ethinyl estradiol 15 mcg/day during the labeled in-use period.','Vaginal ring',label('55eb60e3-6f4d-40a3-8ee6-e7fd2d0c7d97'),'0.120 mg 0.015 mg');
item('annovera','ring-sa-ee','Annovera','150 / 13 mcg per day','Average release: segesterone acetate 150 mcg/day + ethinyl estradiol 13 mcg/day during the labeled in-use period.','Reusable vaginal system','https://www.accessdata.fda.gov/drugsatfda_docs/label/2018/209627s000lbl.pdf','0.15 mg 0.013 mg');
item('depo-im','injection-im','Depo-Provera CI','150 mg/mL · IM','Medroxyprogesterone acetate 150 mg in 1 mL; intramuscular formulation.','Injectable suspension','https://labeling.pfizer.com/ShowLabeling.aspx?id=522','DMPA');
item('depo-sc','injection-sc','Depo-subQ Provera 104','104 mg/0.65 mL · SC','Medroxyprogesterone acetate 104 mg in 0.65 mL; subcutaneous formulation.','Injectable suspension','https://labeling.pfizer.com/ShowLabeling.aspx?id=549','DMPA subq');
const brands=[...new Set(products.map(p=>p.id.startsWith('junel-fe-')?'junel-fe':p.id))].map(id=>{const variants=products.filter(p=>(p.id.startsWith('junel-fe-')?'junel-fe':p.id)===id);return {id,name:id==='junel-fe'?'Junel Fe':variants[0].brand,subtype:variants[0].subtype,variants}});
const brand=id=>brands.find(b=>b.id===id)||null;
const subtype=id=>subtypes.find(x=>x.id===id)||null;
const product=id=>products.find(x=>x.id===id)||null;
const normalize=s=>String(s||'').toLowerCase().normalize('NFKD').replace(/[–—-]/g,' ').replace(/[^a-z0-9.\u3400-\u9fff]+/g,' ').trim();
function matches(text,q){const hay=normalize(text);return normalize(q).split(/\s+/).every(token=>hay.includes(token))}
function search(q){return {subtypes:subtypes.filter(s=>matches([s.family,s.ingredients,s.keywords,s.method].join(' '),q)),products:products.filter(p=>{const s=subtype(p.subtype);return matches([p.brand,p.strength,p.aliases,s.family,s.ingredients,s.keywords,s.method].join(' '),q)})}}
function selection(methodId,subtypeId=null,productId=null){const s=subtype(subtypeId),p=product(productId);if(subtypeId&&(!s||s.method!==methodId))throw new Error('Subtype does not belong to this method');if(productId&&(!p||p.subtype!==subtypeId))throw new Error('Product does not belong to this subtype');return {method:methodId,subtypeId,productId,brandId:null,product:''}}
function detail(state){const s=subtype(state.subtypeId),p=product(state.productId);return {subtype:s,product:p,label:p?p.brand:brand(state.brandId)?.name||state.product||'',family:s?.family||'',ingredients:s?.ingredients||'',strength:p?.strength||''}}
return {brands,brand,subtypes,products,subtype,product,search,selection,detail};
});
