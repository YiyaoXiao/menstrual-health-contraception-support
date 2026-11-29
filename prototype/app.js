(()=>{
'use strict';
const M=window.CycleModel;
const C=M.catalog;
let chooser={methodId:null,subtypeId:null,query:'',mode:'brands',brandId:null};
const $=(q,root=document)=>root.querySelector(q);
const $$=(q,root=document)=>[...root.querySelectorAll(q)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icons={right:'<path d="m9 5 7 7-7 7"/>',left:'<path d="m15 5-7 7 7 7"/>',down:'<path d="m6 9 6 6 6-6"/>',search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/>',trends:'<path d="M4 3v18h17M8 16v-5m5 5V7m5 9V4"/>',method:'<path d="m8 4 12 12a5 5 0 0 1-7 7L1 11a5 5 0 0 1 7-7Z" transform="translate(2 -2) scale(.9)"/><path d="m8 15 7-7"/>',insights:'<path d="M9 18h6m-5 3h4M8 15a7 7 0 1 1 8 0c-1 1-1 2-1 3H9c0-1 0-2-1-3Z"/>',arrow:'<path d="M4 12h16m-6-6 6 6-6 6"/>'};
const icon=(name,cls='')=>`<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[name]}</svg>`;
const dateLabel=(key,opts={month:'long',day:'numeric',year:'numeric'})=>M.parseDate(key).toLocaleDateString('en-US',opts);
let state=M.seed();try{const saved=localStorage.getItem(M.KEY);if(saved)state=M.hydrate(saved)}catch{}
let aiPreview=null;
let aiBusy=false;
let aiConsent=false;
let route='onboarding',selected='2026-10-05',month=9,year=2026,trendStart=6,draft=null,searchOpen=false,toastTimer,returnFocus;
const screen=$('#screen'),modal=$('#modal');
function persist(){try{if(state.remember)localStorage.setItem(M.KEY,JSON.stringify(state));else localStorage.removeItem(M.KEY)}catch{toast('Changes are available for this visit. Browser storage is unavailable.')}}
function toast(message){clearTimeout(toastTimer);const t=$('#toast');t.textContent=message;t.classList.add('visible');toastTimer=setTimeout(()=>t.classList.remove('visible'),3200)}
function header(title,subtitle=''){return `<p class="brand">CYCLE NOTES</p><h1>${title}</h1>${subtitle?`<p class="subtext">${subtitle}</p>`:''}`}
function chip(label,active,action,value=label){return `<button class="chip" data-action="${action}" data-value="${esc(value)}" aria-pressed="${active}">${esc(label)}${active?'<span class="chip-mark" aria-hidden="true">✓</span>':''}</button>`}
function primary(label,action){return `<button class="primary" data-action="${action}">${label}${icon('arrow')}</button>`}
function searchField(onboard=false){const d=C.detail(state);return `<div class="search-control"><input id="method-search" class="field search-input" type="text" role="combobox" aria-label="${onboard?'Choose a current contraception method':'Search method, ingredient, or brand'}" aria-expanded="false" aria-controls="method-options" aria-autocomplete="list" autocomplete="off" placeholder="${onboard?'Search your birth control brand or method':'Search your birth control brand or method'}" value="${onboard?esc(d.label||M.method(state.method)?.name||''):''}">${icon(onboard?'down':'search','search-icon')}<div id="method-dropdown" class="search-dropdown" hidden><div id="chooser-heading"></div><div id="method-options" class="search-results" role="listbox" aria-label="Contraception choices"></div><div id="chooser-footer" class="dropdown-foot"></div></div></div>${onboard&&state.method&&state.method!=='none'?`<p class="selection-caption">${esc([M.method(state.method)?.name,d.family,d.strength].filter(Boolean).join(' · '))}</p>`:''}`}
function onboarding(){return `${header('Make it yours','Choose what you want to track.<br>You can update these choices later.')}<div class="field-group"><label class="field-label" for="method-search">Current contraception</label>${searchField(true)}</div><div class="field-group"><label class="field-label" for="cycle-length">Typical cycle length</label><select id="cycle-length" class="field">${['Not sure / varies','Under 21 days','21–24 days','25–28 days','29–32 days','33–35 days','Over 35 days','No current periods'].map(x=>`<option${state.cycle===x?' selected':''}>${x}</option>`).join('')}</select></div><h2 class="section-label">What would you like to track?</h2><div class="chips two">${M.TRACKING.map(x=>chip(x,state.tracking.includes(x),'track')).join('')}</div><button class="text-link onboard-privacy" data-action="privacy">Privacy & data preferences</button>${primary('Continue','continue')}<p class="fine onboard-footer">Share only what you choose.</p>`}
function calendar(){const entries=state.entries;const e=entries[selected];const monthLabel=new Date(year,month,1).toLocaleDateString('en-US',{month:'long',year:'numeric'});return `${header('Your calendar')}<div class="month-heading"><h2>${monthLabel}</h2><div class="month-controls"><button class="icon-button" data-action="month-prev" aria-label="Previous month">${icon('left')}</button><button class="icon-button" data-action="month-next" aria-label="Next month">${icon('right')}</button></div></div><div class="weekdays" aria-hidden="true">${['M','T','W','T','F','S','S'].map(x=>`<span>${x}</span>`).join('')}</div><div class="calendar-grid" aria-label="${monthLabel}">${M.monthCells(year,month).map(k=>{if(!k)return'<span></span>';const rec=entries[k],bleeding=rec?.bleeding&&rec.bleeding!=='None';return `<button class="calendar-day${k===selected?' selected':''}" data-action="select-date" data-value="${k}" aria-label="${dateLabel(k)}${rec?', entry saved':''}${bleeding?', bleeding logged':''}" aria-pressed="${k===selected}"><span class="day-number">${M.parseDate(k).getDate()}</span>${rec?`<span class="dots"><i class="dot${bleeding?'':' hollow'}"></i></span>`:''}</button>`}).join('')}</div><div class="legend"><span><i class="dot"></i> Bleeding logged</span><span><i class="dot hollow"></i> Other entry</span></div><div class="calendar-actions">${primary((e?'Edit ':'Log ')+dateLabel(selected,{month:'long',day:'numeric'}),'log')}</div>${e?`<p class="record-summary">${esc([e.bleeding&&e.bleeding+' bleeding',...e.symptoms,e.pillStatus&&'Pill: '+e.pillStatus,e.emergencyPill&&('Emergency pill taken'+(e.emergencyBrand?' ('+e.emergencyBrand+')':''))].filter(Boolean).join(' · ')||'Entry saved')}${e.notes?' · Note added':''}</p>`:''}<div class="soft-card"><h3>From your records</h3><p>Your example records include headache entries and a method-change date.</p><button class="text-link" data-action="go-insights">Review insight →</button></div><p class="fine" style="margin-top:17px">Select a date to add or review your daily check-in.</p>`}
// Method-specific daily tracking. Determine eligibility from the selected method,
// not from a brand name alone; unknown methods do not assume daily pill use.
function usesDailyPill(){
 const method=M.method(state.method), detail=C.detail(state);
 const descriptor=[state.method,method?.name,method?.description,detail.family].filter(Boolean).join(' ').toLowerCase();
 if(/\b(iud|intrauterine|patch|ring|implant|injection|injectable|shot|condom|barrier|diaphragm|steriliz|vasectomy|none|unknown|emergency)\b/.test(descriptor))return false;
 return /\b(pill|oral contracept|combined oral|progestin.only pill|pop|coc)\b/.test(descriptor);
}
function freshDraft(){const entry=state.entries[selected];draft=entry?JSON.parse(JSON.stringify(entry)):{bleeding:null,symptoms:[],intensity:null,notes:'',metrics:{}};if(!draft.metrics)draft.metrics={};draft.pillStatus=draft.pillStatus||null;draft.emergencyPill=draft.emergencyPill===true;draft.emergencyBrand=draft.emergencyBrand||''}
function daily(){if(!draft)freshDraft();if(!usesDailyPill())draft.pillStatus=null;const symptoms=state.tracking.filter(t=>['Cramping','Headache'].includes(t));const metrics=state.tracking.filter(t=>['Mood','Energy','Sleep'].includes(t));const selectedHeadache=draft.symptoms.includes('Headache');const canSave=M.hasEntryContent(draft);return `<button class="back-link" data-action="back-calendar">${icon('left')} Calendar</button>${header('Daily check-in',dateLabel(selected,{weekday:'long',month:'long',day:'numeric'}))}${state.tracking.includes('Bleeding')?`<div class="section-heading"><h2>Bleeding</h2><button class="text-link" data-action="terms">Learn terms</button></div><div class="bleeding-row">${['Spotting','Light'].map(x=>chip(x,draft.bleeding===x,'bleeding')).join('')}</div><div class="bleeding-row">${['Moderate','Heavy'].map(x=>chip(x,draft.bleeding===x,'bleeding')).join('')}</div>`:''}${symptoms.length?`<div class="section-heading"><h2>Symptoms</h2></div><div class="chips two">${symptoms.map(x=>chip(x,draft.symptoms.includes(x),'symptom')).join('')}</div>`:''}${selectedHeadache?`<div class="intensity"><span class="field-label">Headache intensity <span class="optional">optional</span></span><div class="chips three">${['Mild','Moderate','Severe'].map(x=>chip(x,draft.intensity===x,'intensity')).join('')}</div></div>`:''}${metrics.map(m=>`<div class="submetric"><span class="field-label">${m}</span><div class="chips three">${({Mood:['Low','Neutral','Good'],Energy:['Low','Medium','High'],Sleep:['Poor','Fair','Good']}[m]).map(v=>chip(v,draft.metrics[m]===v,'metric',m+':'+v)).join('')}</div></div>`).join('')}${usesDailyPill()?`<section class="pill-log"><div class="section-heading"><h2>Birth control pill</h2></div><p class="fine">If you use a daily pill, record what happened today.</p><div class="chips two">${M.PILL_STATUSES.map(x=>chip(x,draft.pillStatus===x,'pill-status')).join('')}</div><p class="fine">Choose one. Tap again to clear. These options record what happened; they are not instructions for taking a dose.</p></section>`:''}<section class="emergency-log"><div class="section-heading"><h2>Emergency contraception</h2></div><div class="chips">${chip('Emergency pill taken',draft.emergencyPill,'emergency-pill')}</div>${draft.emergencyPill?`<div class="field-group"><label class="field-label" for="emergency-brand">Brand name <span class="optional">optional</span></label><input class="field" id="emergency-brand" maxlength="100" placeholder="e.g. Plan B, or another brand" value="${esc(draft.emergencyBrand)}"></div>`:''}<p class="fine">Record on the date you took it. You can leave the brand blank if you are unsure.</p></section><div class="daily-notes"><label class="field-label" for="daily-note">Notes <span class="optional">optional</span></label><textarea class="field" id="daily-note" maxlength="1200" placeholder="Add anything you want to remember">${esc(draft.notes)}</textarea></div><div class="daily-footer"><button class="primary" data-action="save-entry"${canSave?'':' disabled'}>Save entry${icon('arrow')}</button></div>${state.entries[selected]?'<button class="text-link" data-action="delete-entry">Delete this entry</button>':''}<p class="fine">Use example information while exploring this prototype.</p>`}
function methodPage(){return `${header('Your contraception')}<div class="field-group" style="margin-top:24px"><label class="field-label" for="method-search">Find your birth control</label>${searchField()}<p class="fine chooser-explainer">Search the name on your packaging. Ingredients are matched automatically.</p></div><h2 class="section-label">Current selection</h2><div class="soft-card method-card">${selectionSummary()}<button class="text-link" data-action="edit-method">${state.method?'Change selection':'Choose a method'} →</button></div><div class="field-group method-date"><label class="field-label" for="method-date">Started or changed</label><input class="field date-input" type="date" id="method-date" value="${esc(state.methodDate)}" min="1900-01-01" max="2100-12-31"></div><button class="outline subtle method-info" data-action="method-info">Method information${icon('right')}</button>`}
function selectionSummary(){const m=M.method(state.method),d=C.detail(state);if(!m)return '<p>Search your brand or choose a general method.</p>';if(state.method==='none')return '<h3>No current method</h3>';return `<div class="brand-summary"><span class="selection-row-label">YOUR BIRTH CONTROL</span><h3>${esc(d.label||m.name)}</h3><p>${esc(d.strength||(state.brandId?'Strength not specified':d.label?'Strength not confirmed':'Brand not specified'))}</p><p class="selection-family">${esc(d.family||m.name)}</p>${d.ingredients?`<details class="ingredient-details"><summary>Ingredients & method details</summary><p>${esc(m.name)}</p><p>${esc(d.ingredients)}</p></details>`:''}</div>`}
function trends(){const bars=M.trend(state.entries,2026,trendStart),max=Math.max(6,...bars.map(x=>x.count));return `${header('History & trends')}<div class="trend-range"><p class="subtext">${trendStart===6?'July – September':'August – October'} 2026</p><button data-action="trend-range">${trendStart===6?'View Oct →':'← View Jul'}</button></div><h2 class="chart-heading">Headache entries</h2><p class="chart-subtitle">Days with a recorded headache</p><div class="chart-box" role="img" aria-label="${bars.map(x=>x.label+': '+x.count+' recorded headache days').join(', ')}">${bars.map(x=>`<div class="bar-column"><span class="bar-value">${x.count}</span><div class="bar" style="height:${x.count/max*150}px"></div><span class="bar-month">${x.label}</span></div>`).join('')}</div><p class="method-marker">${state.method&&state.method!=='none'?'Method changed':'Example method-change date'}: ${dateLabel(state.methodDate,{month:'long',day:'numeric'})}</p><p class="trend-fine">These counts reflect recorded entries.<br>Unlogged days are not symptom-free days.</p><button class="outline subtle" data-action="go-insights">Review personalized insight${icon('right')}</button><p class="fine">Includes the sample records and your demo check-ins.</p>`}
function aiPayload(){
 const d=C.detail(state);
 const entries=Object.entries(state.entries).sort(([a],[b])=>a.localeCompare(b)).map(([date,e])=>({
  date,bleeding:e.bleeding||null,symptoms:[...e.symptoms],headacheIntensity:e.intensity||null,
  metrics:{...e.metrics},pillStatus:e.pillStatus||null,emergencyPill:!!e.emergencyPill,
  emergencyBrand:e.emergencyBrand||null,source:e.source||'unknown'
 }));
 return {schemaVersion:1,context:{method:state.method||null,subtypeId:state.subtypeId||null,
  productId:state.productId||null,methodLabel:d.label||M.method(state.method)?.name||null,
  methodFamily:d.family||null,methodStartDate:state.methodDate||null,cycleLength:state.cycle},
  entries,limitations:['Demo records may be synthetic','Missing dates mean unlogged, not symptom-free',
  'Pill status does not establish timing or number of missed active pills']};
}
function previewInsight(){
 const data=aiPayload(), entries=data.entries;
 const bleeding=entries.filter(e=>e.bleeding), missed=entries.filter(e=>e.pillStatus==='Missed'),
 emergency=entries.filter(e=>e.emergencyPill),headaches=entries.filter(e=>e.symptoms.includes('Headache'));
 return {summary:`Across ${entries.length} logged days, there are ${bleeding.length} bleeding entries, ${headaches.length} headache entries, ${missed.length} missed-pill entries, and ${emergency.length} emergency-contraception entries.`,
  explanation:'These are descriptive counts only. Unlogged days cannot be treated as symptom-free, and the records cannot determine what caused any bleeding or symptom.',
  missingInformation:'For contraception-specific guidance, more details may be needed, including the exact method, timing and type of missed pills, and symptom severity.',
  safety:'This is a simulated educational preview, not medical advice. Severe or concerning symptoms require appropriate medical evaluation.',
  mode:'LOCAL PREVIEW — NO API CALL'};
}
function safeAiPayload(){
 const data=aiPayload();
 // Do not send free-text notes or unneeded identifiers. Preserve a brand only when the
 // user explicitly recorded emergency contraception, so the server can distinguish it.
 data.entries=data.entries.slice(-120).map(({date,bleeding,symptoms,intensity,metrics,pillStatus,emergencyPill,emergencyBrand,source})=>({date,bleeding,symptoms,intensity,metrics,pillStatus,emergencyPill,emergencyBrand,source}));
 return data;
}
async function callAI(kind,question=''){
 if(!aiConsent){toast('Please confirm synthetic-data consent first.');return null;}
 if(aiBusy)return null;
 aiBusy=true;
 try{
  const response=await fetch('/api/ai',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({kind,question,payload:safeAiPayload(),syntheticOnly:true})});
  const data=await response.json();
  if(!response.ok)throw new Error(data.error||'API request failed');
  return data.text;
 }catch(err){toast('AI request failed: '+err.message);return null}
 finally{aiBusy=false}
}
async function generateLiveInsight(){
 const btn=$('[data-action="generate-ai"]');if(btn){btn.disabled=true;btn.textContent='Generating…'}
 const result=await callAI('insight');
 if(result!==null){aiPreview={summary:result,explanation:'',missingInformation:'',safety:'Educational prototype only. Not medical advice.',mode:'LIVE LLM RESPONSE'};render()}
 else if(btn){btn.disabled=false;btn.textContent='Generate AI Insight'}
}
function renderPreview(){if(!aiPreview)return '';return `<div class="ai-result" aria-live="polite"><span class="answer-label">${esc(aiPreview.mode)}</span><p>${esc(aiPreview.summary)}</p><p>${esc(aiPreview.explanation)}</p><p><strong>What is missing:</strong> ${esc(aiPreview.missingInformation)}</p><p class="fine">${esc(aiPreview.safety)}</p></div>`}
function insights(){const counts=M.insight(state.entries,state.methodDate);return `${header('Your insight','Based on your example records')}<div class="insight-card"><h2>A look at your records</h2><p>${counts.total?`${counts.before} headache ${counts.before===1?'day was':'days were'} logged before ${dateLabel(state.methodDate,{month:'long',day:'numeric',year:'numeric'})}, and ${counts.after} on or after that date.`:'There are no headache entries in these records yet.'}</p></div><p class="insight-caption">${state.method&&state.method!=='none'?'This is your recorded method-change date.':'This uses the example method-change date in your profile. You can edit that date at any time.'}<br><br>These counts do not show that contraception caused a change. The time periods and frequency of logging may differ.</p><section class="ai-preview-section"><h2>AI-assisted insights</h2><p class="fine">Phase 2: a real API call sends structured synthetic demo records to OpenAI. Do not enter real health information.</p><label class="toggle-row"><input id="ai-consent" type="checkbox" ${aiConsent?'checked':''}><span>I confirm all records are synthetic demo data and agree to send the selected structured fields to OpenAI for this test.</span></label><button class="primary" data-action="generate-ai" ${aiBusy||!aiConsent?'disabled':''}>Generate AI Insight ${icon('arrow')}</button>${renderPreview()}</section><div class="insight-actions"><button class="outline" data-action="go-trends">Review symptom history${icon('right')}</button><button class="outline" data-action="method-info">View method information${icon('right')}</button><button class="outline" data-action="follow-up">Ask a follow-up question${icon('right')}</button></div><p class="fine insight-footer">Prototype · AI responses are not medical advice</p>`}
const pages={onboarding,calendar,daily,method:methodPage,trends,insights};
function render(focus=false){searchOpen=false;const scroll=screen.scrollTop;screen.innerHTML=pages[route]();const nav=$('#bottom-nav');nav.className='bottom-nav';nav.innerHTML=route==='onboarding'||route==='daily'?'':[['calendar','Calendar'],['trends','Trends'],['method','Method'],['insights','Insights']].map(([key,label])=>`<a href="#${key}" ${route===key?'aria-current="page"':''}>${icon(key)}<span>${label}</span></a>`).join('');$$('.screen-links a').forEach(a=>{if(a.dataset.route===route)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});screen.scrollTop=focus?0:scroll;document.title=({'onboarding':'Make it yours',calendar:'Your calendar',daily:'Daily check-in',method:'Your contraception',trends:'History & trends',insights:'Your insight'}[route])+' · Cycle Notes';if(focus)screen.focus({preventScroll:true})}
function go(next){if(!pages[next])next='onboarding';if(route!==next){draft=null;location.hash=next}else render(true)}
function fromHash(){const next=location.hash.slice(1);route=pages[next]?next:state.completed?'calendar':'onboarding';draft=null;render(true)}
window.addEventListener('hashchange',fromHash);
function closeSearch(){const dd=$('#method-dropdown');if(dd)dd.hidden=true;const input=$('#method-search');if(input){input.setAttribute('aria-expanded','false');if(route==='onboarding')input.value=C.detail(state).label||M.method(state.method)?.name||'';else input.value=''}searchOpen=false}
function searchResults(query=''){
 chooser.query=query;const q=query.trim(),b=C.brand(chooser.brandId),g=C.subtype(chooser.subtypeId),m=M.method(chooser.methodId);
 const option=(title,desc,action,id,meta='')=>`<button type="button" role="option" class="method-option chooser-option" data-action="${action}" data-value="${esc(id)}" aria-selected="false"><span><strong>${esc(title)}</strong><small>${esc(desc)}</small>${meta?`<small class="option-meta">${esc(meta)}</small>`:''}</span>${icon('right')}</button>`;
 const heading=q?'Matching brands':b?'Which strength is on your pack?':chooser.mode==='methods'?'Choose the method you know':m?m.name:'Find your brand';
 $('#chooser-heading').innerHTML=`<div class="chooser-context">${q||b||m||chooser.mode==='methods'?`<button class="chooser-back" data-action="chooser-back" aria-label="Back">${icon('left')}</button>`:''}<div><strong>${esc(heading)}</strong><small>${b?esc(b.name)+' · You can choose “I’m not sure”.':'Choose a name you recognize. No ingredient knowledge needed.'}</small></div></div>`;
 let html='';
 if(!q&&chooser.mode==='methods')html=M.METHODS.map(x=>option(x.name,x.description,'browse-method',x.id)).join('');
 else if(!q&&b)html=b.variants.map(p=>option(p.brand,p.strength,'select-product',p.id,p.pack)).join('');
 else {const hits=q?C.search(q).products:C.products;const ids=new Set(hits.map(p=>p.id));const brands=C.brands.filter(x=>x.variants.some(p=>ids.has(p.id))&& (q||!m||C.subtype(x.subtype).method===m.id)&& (q||!g||x.subtype===g.id));html=brands.map(x=>{const st=C.subtype(x.subtype);return option(x.name,x.variants.length>1?'Multiple strengths · choose next':x.variants[0].strength,'select-brand',x.id,st.family+' · '+st.ingredients)}).join('');if(!html)html='<p class="empty-search">No matching brand in this prototype. You can still save your general method below.</p>';}
 $('#method-options').innerHTML=html;$('#method-options').scrollTop=0;
 $('#chooser-footer').innerHTML=b&&!q?'<button data-action="unknown-strength">I’m not sure of the strength</button><p>We’ll save the brand without guessing a strength.</p>':m&&!q?`<button data-action="save-partial">Save ${esc(m.name)} — I don’t know the brand</button><p>You can add the brand later.</p>`:`<button data-action="browse-methods">I don’t know the brand · Browse by method</button><p><button data-action="unknown">I’m not sure of my method</button></p>`;
}
function selectBrand(id){const b=C.brand(id);if(!b)return;if(b.variants.length===1){selectProduct(b.variants[0].id);return}chooser={mode:'brands',brandId:id,methodId:C.subtype(b.subtype).method,subtypeId:b.subtype,query:''};$('#method-search').value='';searchOpen=true;$('#method-dropdown').hidden=false;$('#method-search').setAttribute('aria-expanded','true');searchResults();$('#method-search').focus({preventScroll:true})}
function unknownStrength(){const b=C.brand(chooser.brandId);if(!b)return;Object.assign(state,C.selection(C.subtype(b.subtype).method,b.subtype));state.brandId=b.id;persist();closeSearch();render();toast('Brand saved · strength not specified')}
function browseMethods(){chooser={mode:'methods',methodId:null,subtypeId:null,brandId:null,query:''};$('#method-search').value='';$('#method-dropdown').hidden=false;$('#method-search').setAttribute('aria-expanded','true');searchOpen=true;searchResults();$('#method-search').focus({preventScroll:true})}
function browseMethod(id){if(id==='none'){selectMethod('none');return}chooser={mode:'brands',brandId:null,methodId:id,subtypeId:null,query:''};$('#method-search').value='';searchOpen=true;$('#method-dropdown').hidden=false;$('#method-search').setAttribute('aria-expanded','true');searchResults();$('#method-search').focus({preventScroll:true})}
function browseSubtype(id){const g=C.subtype(id);if(!g)return;chooser={mode:'brands',brandId:null,methodId:g.method,subtypeId:id,query:''};$('#method-search').value='';searchOpen=true;$('#method-dropdown').hidden=false;$('#method-search').setAttribute('aria-expanded','true');searchResults();$('#method-search').focus({preventScroll:true})}
function chooserBack(){if(chooser.query){chooser.query=''}else if(chooser.brandId){chooser.brandId=null;chooser.subtypeId=null}else if(chooser.methodId){chooser.methodId=null;chooser.subtypeId=null;chooser.mode='methods'}else{chooser.mode='brands'}$('#method-search').value='';searchResults();$('#method-search').focus({preventScroll:true})}
function selectProduct(id){const p=C.product(id);if(!p)return;const g=C.subtype(p.subtype);saveSelection(g.method,g.id,p.id)}
function saveSelection(methodId,subtypeId=null,productId=null){Object.assign(state,C.selection(methodId,subtypeId,productId));persist();closeSearch();render();toast(productId?'Product, ingredient, and method saved':'Selection saved · add more details anytime');$('#method-search')?.focus({preventScroll:true})}
function savePartial(){saveSelection(chooser.methodId||'unknown',chooser.subtypeId)}
function openSearch(query=''){if(!$('#method-dropdown'))return;chooser={mode:'brands',brandId:null,methodId:null,subtypeId:null,query};$('#method-dropdown').hidden=false;$('#method-search').setAttribute('aria-expanded','true');searchOpen=true;searchResults(query)}
function selectMethod(id){saveSelection(id)}
function dialog(title,body){closeSearch();if(!modal.open)returnFocus=document.activeElement;$('#modal-content').innerHTML=`<div class="modal-heading"><h2 id="modal-title">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Close dialog">×</button></div><div class="modal-body">${body}</div>`;if(!modal.open)modal.showModal()}
function privacy(){dialog('Privacy & data',`<p>Phase 2 uses synthetic demo records. Local changes stay in this browser unless you explicitly enable and trigger an AI request; selected structured fields then go to OpenAI. Never use real participant data.</p><label class="toggle-row"><input id="remember-data" type="checkbox"${state.remember?' checked':''}><span>Remember my demo changes in this browser</span></label><p class="fine">Turn this off to keep changes only until you refresh or close this page.</p><p class="modal-note">Use made-up information for testing. “Restart demo” clears your changes and restores the example records.</p>${primary('Done','close-modal')}`)}
function settings(){dialog('Your preferences',`<button class="setting-row" data-action="edit-preferences">Tracking & cycle preferences${icon('right')}</button><button class="setting-row" data-action="privacy">Privacy & data${icon('right')}</button><button class="setting-row" data-action="restart">Restart demo${icon('right')}</button><p class="modal-note">CYCLE NOTES · Prototype 03<br>Synthetic demo data and live LLM responses.</p>`)}
function methodInfo(){const d=C.detail(state);dialog('Method information',`${selectionSummary()}${d.product?`<div class="product-spec"><h3>Product specification</h3><p>${esc(d.product.specification)}</p><p>${esc(d.product.pack)}</p><a class="source-link" href="${esc(d.product.source)}" target="_blank" rel="noopener noreferrer">View product label ↗</a></div>`:'<p class="modal-note">Save a specific product to see its ingredients and strength. An unspecified product stays unspecified.</p>'}<p style="margin-top:20px"><strong>Started or changed</strong><br>${dateLabel(state.methodDate)}</p><p class="fine">Prototype catalog · selected U.S. products.<br>Product details identify your entry; they are not instructions for use.</p><button class="outline" data-action="edit-method-from-dialog">Change selection${icon('right')}</button>`)}
function editMethod(){if(modal.open)closeModal();if(!$('#method-search')){go('method');setTimeout(editMethod,0);return}const input=$('#method-search');input.value='';input.focus({preventScroll:true});openSearch();input.scrollIntoView?.({block:'nearest',behavior:'smooth'})}
function terms(){dialog('Recording bleeding',`<p>Choose the label that best describes your own experience for this day.</p><dl><dt>Spotting</dt><dd>You would describe it as spots or traces.</dd><dt>Light, moderate, or heavy</dt><dd>Your own description of flow. This demo does not measure or estimate blood loss.</dd></dl><p class="modal-note">These are logging labels, not a medical assessment.</p>${primary('Got it','close-modal')}`)}
const questions=['What does this insight mean?','Could my method be the cause?','What could I record next?'];
function followUp(){dialog('Ask a follow-up',`<p>Choose a question. With consent, the app will send synthetic structured records to the LLM API.</p><div class="question-list">${questions.map((q,i)=>`<button data-action="question" data-value="${i}" aria-pressed="false">${q}</button>`).join('')}</div><div id="answer" aria-live="polite"></div><p class="fine" style="margin-top:18px">LIVE API · synthetic data only</p>`)}
async function answer(index){
 if(!aiConsent){toast('Confirm synthetic-data consent on the Insights page first.');return;}
 const box=$('#answer');if(box)box.textContent='Asking the AI…';
 const result=await callAI('question',questions[index]);
 if(result!==null && $('#answer')){
  $$('[data-action="question"]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.value)===index)));
  $('#answer').innerHTML=`<div class="answer-box"><span class="answer-label">LIVE LLM RESPONSE</span>${esc(result)}</div>`;
 }else if($('#answer'))$('#answer').textContent='Unable to generate an answer.';
}
function unusedLocalAnswer(index){
 const payload=aiPayload(),records=payload.entries;
 const headache=records.filter(x=>x.symptoms.includes('Headache')).length;
 const bleeding=records.filter(x=>x.bleeding).length;
 const missed=records.filter(x=>x.pillStatus==='Missed').length;
 const answers=[
  `This preview summarizes ${headache} headache entries and ${bleeding} bleeding entries across ${records.length} logged days. The counts are not diagnoses, and unlogged days are unknown.`,
  `Your current records include ${missed} missed-pill entries. These records cannot establish whether contraception caused symptoms. An actual clinical explanation would need method-specific evidence and additional details.`,
  `You could record bleeding type, symptoms, severity, contraception timing, and relevant dates. Only record what you are comfortable sharing. Do not interpret missing entries as no symptoms.`
 ];
 $$('[data-action="question"]').forEach(b=>b.setAttribute('aria-pressed',String(Number(b.dataset.value)===index)));
 $('#answer').innerHTML=`<div class="answer-box"><span class="answer-label">LOCAL PREVIEW — NOT GPT</span>${esc(answers[index]||'No preview available.')}</div>`;
}

function closeModal(){modal.close();returnFocus?.focus?.({preventScroll:true})}
function restartPrompt(){dialog('Restart the demo?',`<p>This will clear your demo changes in this browser and restore the starting example records.</p>${primary('Restart demo','confirm-restart')}<button class="outline subtle" data-action="close-modal">Keep exploring</button>`)}
function changeMonth(offset){const d=new Date(year,month+offset,1);year=d.getFullYear();month=d.getMonth();selected=M.dateKey(d);render()}
function updateDraft(action,value){if(action==='pill-status'&&usesDailyPill())draft.pillStatus=draft.pillStatus===value?null:value;if(action==='emergency-pill'){draft.emergencyPill=!draft.emergencyPill;if(!draft.emergencyPill)draft.emergencyBrand=''}if(action==='bleeding')draft.bleeding=draft.bleeding===value?null:value;if(action==='symptom'){draft.symptoms=draft.symptoms.includes(value)?draft.symptoms.filter(x=>x!==value):[...draft.symptoms,value];if(!draft.symptoms.includes('Headache'))draft.intensity=null}if(action==='intensity')draft.intensity=draft.intensity===value?null:value;if(action==='metric'){const[k,v]=value.split(':');if(draft.metrics[k]===v)delete draft.metrics[k];else draft.metrics[k]=v}render();const target=$$('[data-action="'+action+'"]').find(x=>x.dataset.value===value);target?.focus({preventScroll:true})}
document.addEventListener('click',e=>{
 const input=e.target.closest('#method-search');if(input){if(searchOpen)closeSearch();else{if(route==='onboarding')input.value='';openSearch(input.value)}return}
 if(searchOpen&&!e.target.closest('.search-control'))closeSearch();
 const b=e.target.closest('[data-action]');if(!b)return;const a=b.dataset.action,v=b.dataset.value;
 switch(a){
 case'track':state.tracking=state.tracking.includes(v)?state.tracking.filter(x=>x!==v):[...state.tracking,v];persist();render();$$('[data-action="track"]').find(x=>x.dataset.value===v)?.focus({preventScroll:true});break;
 case'continue':state.completed=true;persist();go('calendar');break;
 case'privacy':privacy();break;case'close-modal':closeModal();break;
 case'select-method':selectMethod(v);break;case'unknown':selectMethod('unknown');break;
 case'select-brand':selectBrand(v);break;case'unknown-strength':unknownStrength();break;case'browse-methods':browseMethods();break;
 case'browse-method':browseMethod(v);break;case'browse-subtype':browseSubtype(v);break;case'select-product':selectProduct(v);break;case'chooser-back':chooserBack();break;case'save-partial':savePartial();break;
 case'month-prev':changeMonth(-1);break;case'month-next':changeMonth(1);break;
 case'select-date':selected=v;render();$('[data-value="'+v+'"]')?.focus({preventScroll:true});break;
 case'log':go('daily');break;case'back-calendar':go('calendar');break;
 case'pill-status':case'emergency-pill':case'bleeding':case'symptom':case'intensity':case'metric':updateDraft(a,v);break;
 case'save-entry':if(!usesDailyPill())draft.pillStatus=null;if(!M.hasEntryContent(draft))break;M.saveEntry(state,selected,draft);persist();go('calendar');toast('Entry saved · '+dateLabel(selected,{month:'short',day:'numeric'}));break;
 case'delete-entry':dialog('Delete this entry?',`<p>Remove the check-in for ${dateLabel(selected)}?</p>${primary('Delete entry','confirm-delete')}<button class="outline subtle" data-action="close-modal">Keep entry</button>`);break;
 case'confirm-delete':delete state.entries[selected];persist();closeModal();go('calendar');toast('Entry removed');break;
 case'go-insights':go('insights');break;case'go-trends':go('trends');break;
 case'edit-method':editMethod();break;case'edit-method-from-dialog':editMethod();break;

 case'choose-another':closeModal();if(route!=='method')go('method');setTimeout(()=>{const s=$('#method-search');if(s){s.value='';s.focus();openSearch()}},0);break;
 case'method-info':methodInfo();break;case'terms':terms();break;
 case'trend-range':trendStart=trendStart===6?7:6;render();break;
 case'generate-ai':generateLiveInsight();break;
 case'follow-up':followUp();break;case'question':answer(Number(v));break;
 case'edit-preferences':closeModal();go('onboarding');break;case'restart':restartPrompt();break;
 case'confirm-restart':aiConsent=false;aiPreview=null;state=M.seed();selected='2026-10-05';year=2026;month=9;trendStart=6;persist();closeModal();draft=null;go('onboarding');toast('Demo restarted');break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='emergency-brand')draft.emergencyBrand=e.target.value.slice(0,100);if(e.target.id==='method-search'){if(!searchOpen)openSearch(e.target.value);else searchResults(e.target.value)}if(e.target.id==='daily-note'){draft.notes=e.target.value;const canSave=M.hasEntryContent(draft);$('[data-action="save-entry"]').disabled=!canSave}});
document.addEventListener('change',e=>{if(e.target.id==='ai-consent'){aiConsent=e.target.checked;render()} if(e.target.id==='cycle-length'){state.cycle=e.target.value;persist()}if(e.target.id==='method-date'){if(e.target.value&&e.target.checkValidity()){state.methodDate=e.target.value;persist();toast('Method-change date updated')}else{e.target.value=state.methodDate;toast('Choose a complete date between 1900 and 2100.')}}if(e.target.id==='remember-data'){state.remember=e.target.checked;persist()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&searchOpen){e.preventDefault();closeSearch();$('#method-search')?.focus()}if(e.target.id==='method-search'&&['ArrowDown','Enter'].includes(e.key)){e.preventDefault();if(!searchOpen)openSearch(route==='onboarding'?'':e.target.value);$('#method-options .method-option')?.focus()}else if(e.target.closest('.method-option')&&['ArrowDown','ArrowUp'].includes(e.key)){e.preventDefault();const options=$$('.method-option'),i=options.indexOf(e.target.closest('.method-option'));options[(i+(e.key==='ArrowDown'?1:options.length-1))%options.length]?.focus()}});
document.addEventListener('focusin',e=>{if(searchOpen&&!e.target.closest('.search-control'))closeSearch()});
modal.addEventListener('click',e=>{if(e.target===modal){const r=modal.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closeModal()}});
$('#app-menu').addEventListener('click',settings);$('#restart-demo').addEventListener('click',restartPrompt);$('#privacy-footer').addEventListener('click',privacy);
fromHash();
})();
