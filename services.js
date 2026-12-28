// Shared by V3, V3.1, V4, V4.1 and V5: product data, menus, search, panels, demo form and film.
// Styles are in services.css. V6 has its own copy in services6.js and v6.js.
const $=s=>document.querySelector(s)
const groups=['Manage cases','Prepare reports','Detect signals','Share data']
const modules=['Case Management','Triage','Gateway','Portal','Reports','Central','Quality','Publisher','Agreements','Signal','Risk Manager','Analytics','Clinical','DataHub'].map(x=>'PV '+x)
const info=['Follow a safety report from intake through follow-up and review.','Prioritize incoming reports and see which ones need attention first.','Track safety data exchanges and acknowledgements.','Ask for missing information and bring responses back into case review.','Prepare periodic safety summaries and answer one-off reporting questions.','See pending work and identify tasks that need attention.','Track a quality issue from the first finding to resolution.','Bring tables into a report and prepare it for publication.','Track partner obligations, owners and due dates.','Review related cases together and record the decision on a safety signal.','Connect a risk to a mitigation plan and follow-up measures.','Compare safety data across populations and reporting periods.','Review safety events by clinical study group.','Bring data from multiple sources together for reporting and signal analysis.']
const domains=['Human Health','Animal Health','Medical Devices','Cosmetovigilance','Product Safety & Complaints','Medical Affairs','Medical Inquiries','Medication Errors']
const symbols=['heart-pulse','paw-print','stethoscope','droplet','package-check','microscope','messages-square','pill']
const core=[0,4,9,13], mapping=[0,0,1,9,6,11,3,4]
const icon=n=>'<i aria-hidden="true">'+icons[n]+'</i>'
const btn=(label,action,cl='')=>'<button class="'+cl+'" data-open="'+action+'">'+label+'</button>'
const row=(label,action)=>btn(label+icon('arrow-up-right'),action,'row')
const list=(arr,key,start=0)=>arr.map((x,i)=>btn(x,key+(i+start))).join('')
const dialog=$('dialog'), panel=$('#panel'), drop=$('#dropdown')
document.querySelectorAll('[data-i]').forEach(i=>{i.innerHTML=icons[i.dataset.i];i.ariaHidden='true'})
const modulesWithIcons=groups.map((x,i)=>'<div><strong>'+x+'</strong>'+modules.slice(core[i],core[i+1]).map((name,j)=>btn(icon(moduleIcons[core[i]+j])+name,'m'+(core[i]+j))).join('')+'</div>').join('')
if($('#domains'))$('#domains').innerHTML=domains.map((x,i)=>row(icon(symbols[i])+x,'d'+i)).join('')
const products=groups.map((x,i)=>'<div><strong>'+x+'</strong>'+list(modules.slice(core[i],core[i+1]),'m',core[i])+'</div>').join('')
const live='https://rxlogix.com/'
const menuIntro=text=>'<p class="menu-intro">'+text+'</p>'
const menuItem=(label,note,url)=>url?'<a href="'+live+url+'"><span>'+label+icon('arrow-up-right')+'<small>'+note+'</small></span></a>':''
const menuText={
 platform:'Software for managing safety cases, preparing reports and detecting signals.',
 solutions:'Choose your field to see which product to start with.',
 interact:'Watch a product session, read a customer story or find an event.'
}
const resources=menuItem('Webinars','Past and upcoming product sessions','webinars/')+
 menuItem('Case Studies','How safety teams changed their systems','case-study/')+
 menuItem('Events','Conferences and user meetings','events/')+
 btn('<span>Podcasts<small>Conversations about drug safety</small></span>','podcasts')+
 btn('<span>Platform film<small>20-second silent preview</small></span>','film')
const company=btn('About RxLogix','about')+'<a href="'+live+'">Visit RxLogix '+icon('arrow-up-right')+'</a>'
const languages='<a href="#main">English</a><span lang="ja">日本語（準備中）</span>'
const menus={
 platform:menuIntro(menuText.platform)+products,
 solutions:menuIntro(menuText.solutions)+list(domains,'d'),
 interact:menuIntro(menuText.interact)+resources,
 company,
 language:languages,
 mobile:'<div>'+btn('Search','search')+''+btn('All 14 modules','modules')+'<a href="#ai">PVOne.AI</a></div>'+
  '<h2>Platform</h2>'+menuIntro(menuText.platform)+products+
  '<h2>Solutions</h2>'+menuIntro(menuText.solutions)+list(domains,'d')+
  '<h2>Interact</h2>'+menuIntro(menuText.interact)+resources+
  '<h2>Company</h2>'+company+'<div>'+languages+'</div>'
}

// Search. Exact matches rank by name, then task words, then description.
// Only when nothing matches do we look for near-miss spellings.
const aliases={0:'pvcm manage cases case intake',4:'pvr aggregate reporting prepare reports',9:'detect signals signal detection'}
const plain=text=>text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim()
const catalog=[
 ...modules.map((name,i)=>({name,words:(aliases[i]||'')+' '+groups[core.findLastIndex(start=>i>=start)],text:info[i],action:'m'+i})),
 ...domains.map((name,i)=>({name,words:'',text:'',action:'d'+i})),
 {name:'PVOne.AI',words:'ai artificial intelligence',text:'',href:'#ai'},
 {name:'Webinars',words:'recordings',text:'',href:live+'webinars/'},
 {name:'Case Studies',words:'customer stories',text:'',href:live+'case-study/'},
 {name:'Events',words:'conferences',text:'',href:live+'events/'},
 {name:'Platform film',words:'video',text:'',action:'film'}
]
function distance(a,b){
 // Edit distance that counts two swapped letters as one mistake.
 const d=Array.from({length:a.length+1},(_,i)=>[i])
 for(let j=0;j<=b.length;j++)d[0][j]=j
 for(let i=1;i<=a.length;i++)for(let j=1;j<=b.length;j++){
  d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+(a[i-1]===b[j-1]?0:1))
  if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])d[i][j]=Math.min(d[i][j],d[i-2][j-2]+1)
 }
 return d[a.length][b.length]
}
function findItems(text,items){
 const q=plain(text.slice(0,80))
 if(!q)return {items:text.trim()?[]:items,near:false}
 const exact=items.map(x=>({x,rank:[x.name,x.words,x.text].findIndex(part=>plain(part).includes(q))})).filter(r=>r.rank>=0)
 if(exact.length)return {items:exact.sort((a,b)=>a.rank-b.rank).map(r=>r.x),near:false}
 const allowed=word=>word.length<4?0:word.length<6?1:2
 const close=items.map(x=>{
  const name=plain(x.name),known=[...new Set((name+' '+plain(x.words)).split(' '))]
  const whole=distance(q.replace(/ /g,''),name.replace(/ /g,''))
  let score=0
  for(const word of q.split(' ')){
   const best=Math.min(...known.map(k=>distance(word,k)))
   score+=best<=allowed(word)?best:Infinity
  }
  return {x,score:Math.min(score,whole<=allowed(q.replace(/ /g,''))?whole:Infinity)}
 }).filter(r=>r.score<Infinity).sort((a,b)=>a.score-b.score)
 return {items:close.filter(r=>r.score===close[0].score).slice(0,3).map(r=>r.x),near:true}
}
let trigger
document.querySelectorAll('[data-menu]').forEach(b=>{b.setAttribute('aria-expanded',false);b.setAttribute('aria-controls','dropdown')})
function closeMenu(){
 drop.hidden=true;drop.replaceChildren()
 if(trigger)trigger.setAttribute('aria-expanded',false)
 trigger=null
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();return}
 if(e.key==='Escape'&&trigger){trigger.focus();closeMenu()}
 if(e.key==='Tab'&&trigger){
  // Keep keyboard order: menu button, its items, then the next control in the header.
  const items=[...drop.querySelectorAll('a,button')],at=document.activeElement
  let next
  if(at===trigger&&!e.shiftKey)next=items[0]
  else if(at===items[0]&&e.shiftKey)next=trigger
  else if(at===items.at(-1)&&!e.shiftKey){
   const bar=[...document.querySelectorAll('header a,header button')].filter(x=>x.offsetParent&&!drop.contains(x))
   next=bar[bar.indexOf(trigger)+1]
   closeMenu()
  }
  if(next){e.preventDefault();next.focus()}
 }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenu()})
document.addEventListener('click',e=>{
 const menu=e.target.closest('[data-menu]'),action=e.target.closest('[data-open]')
 const prev=trigger
 if(action&&trigger)trigger.focus()
 closeMenu()
 if(menu&&menu!==prev){
  trigger=menu;menu.setAttribute('aria-expanded',true)
  drop.innerHTML='<div class="wrap menu-grid">'+menus[menu.dataset.menu]+'</div>';drop.hidden=false;drop.scrollTop=0
 }
 if(action)openPanel(action.dataset.open)
 if(e.target.closest('.close')||e.target===dialog||e.target.closest('dialog a[href^="#"]'))dialog.close()
})
function show(title,html){
 panel.innerHTML='<h2 id="heading">'+title+'</h2>'+html
 dialog.setAttribute('aria-labelledby','heading')
 if(!dialog.open)dialog.showModal()
 else{$('#heading').tabIndex=-1;$('#heading').focus()}
 dialog.scrollTop=0
}
// Placeholders. RxLogix must supply the approved wording for each of these.
const pending={
 podcasts:['Podcasts','<p>RxLogix has no podcast page yet. Episodes will appear here, each with a player and a transcript.</p>'],
 trust:['Trust Center','<p>RxLogix will supply its approved security, privacy and compliance information for this page.</p><a class="row" href="'+live+'cloud-operations/hosting/">Hosting and security on rxlogix.com'+icon('arrow-up-right')+'</a>'],
 cookies:['Cookie choices','<p>This prototype sets no cookies, so there is nothing to choose here. RxLogix will supply the cookie categories and the consent tool.</p>'],
 safety:['Safety reporting','<p>This prototype cannot receive safety reports. RxLogix will supply the approved instructions and contact details.</p>']
}
function openPanel(key){
 const i=+key.slice(1)
 if(/^m\d+$/.test(key))return show(modules[i],'<p>'+info[i]+'</p>'+btn('Request a Demo','demo'+i,'cta')+row('All 14 modules','modules'))
 if(/^d\d+$/.test(key))return show(domains[i],'<p>'+info[mapping[i]]+'</p><small>Suggested starting point</small>'+row(modules[mapping[i]],'m'+mapping[i]))
 if(key==='core')return show('3 core products','<div class="core-list">'+[0,4,9].map(n=>'<div>'+row(modules[n],'m'+n)+'<p>'+info[n]+'</p></div>').join('')+'</div>'+row('All 14 modules','modules'))
 if(pending[key])return show(pending[key][0],pending[key][1])
 if(key==='areas')return show('Explore eight domains','<div class="choices">'+domains.map((name,i)=>row(name,'d'+i)).join('')+'</div>')
 if(key==='modules')return show('14 connected modules','<div class="choices">'+modulesWithIcons+'</div>')
 if(key==='about')return show('About RxLogix','<p>RxLogix develops software for drug safety teams. Its platform connects case management, reporting and signal review.</p>'+row('Explore the platform','modules'))
 if(key==='privacy')return show('Demo privacy','<p>This prototype does not save or send form entries. Use fictional details only. External links open the RxLogix website.</p>')
 if(key==='search'){
  show('Search RxLogix','<label>Product, task or domain<input type="search" autofocus autocomplete="off" spellcheck="false" maxlength="80"></label><p id="near" role="status"></p><div id="results"></div>')
  const input=panel.querySelector('input')
  input.oninput=()=>{
   const found=findItems(input.value,catalog)
   $('#near').textContent=!found.items.length?'No matches. Try a task like “prepare reports”.':found.near?'No exact match. Did you mean '+found.items.map(x=>x.name).join(' or ')+'?':input.value.trim()?found.items.length+(found.items.length===1?' result':' results'):''
   $('#results').innerHTML=found.items.map(x=>x.action?row(x.name,x.action):'<a class="row" href="'+x.href+'">'+x.name+icon('arrow-up-right')+'</a>').join('')||row('Browse all 14 modules','modules')
  }
  input.onkeydown=e=>{if(e.key==='Enter'&&input.value.trim()){e.preventDefault();$('#results').firstElementChild.click()}}
  input.oninput();input.focus()
 }
 if(key.startsWith('demo'))openDemo(key)
 if(key==='film')playCaseFilm()
}

const fields=[
 ['name','Name','text','name','Enter your name.'],
 ['email','Work email','email','email','Enter your work email.'],
 ['organization','Organization','text','organization','Enter your organization.'],
 ['country','Country','text','country-name','Enter your country.']
]
function openDemo(key){
 show('Request a Demo','<small>Prototype only. Use fictional details. Nothing will be sent.</small><form novalidate>'+
  fields.map(([id,label,type,fill])=>'<div class="field"><label for="demo-'+id+'">'+label+'</label><input id="demo-'+id+'" name="'+id+'" type="'+type+'" autocomplete="'+fill+'" required maxlength="254" aria-describedby="error-'+id+'"><span class="field-error" id="error-'+id+'"></span></div>').join('')+
  '<div class="field"><label for="demo-product">Product interest</label><select id="demo-product" name="product"><option>Entire platform</option>'+modules.map((x,j)=>'<option'+(key==='demo'+j?' selected':'')+'>'+x+'</option>').join('')+'</select></div>'+
  '<label class="consent"><input type="checkbox" name="marketing"><span>Email me RxLogix news and event invitations (optional)</span></label>'+
  '<button class="cta">Preview confirmation</button>'+
  '<div class="form-links"><a href="'+live+'rxlogix-privacy-policy/" target="_blank" rel="noopener">Privacy policy (opens a new tab)'+icon('arrow-up-right')+'</a>'+
  '<details><summary>Safety reporting</summary>'+pending.safety[1]+'</details></div></form>')
 const form=panel.querySelector('form'),inputs=fields.map(([id])=>form.elements[id])
 function check(input,i){
  const value=input.value.trim()
  const message=!value?fields[i][4]:input.type==='email'&&(input.validity.typeMismatch||!/@[^@]+\.[^@.]+$/.test(value))?'Enter an email address like name@example.com.':''
  $('#error-'+input.name).textContent=message
  if(message)input.setAttribute('aria-invalid','true')
  else input.removeAttribute('aria-invalid')
  return !message
 }
 inputs.forEach((input,i)=>input.addEventListener('input',()=>{if(input.hasAttribute('aria-invalid'))check(input,i)}))
 form.onsubmit=e=>{
  e.preventDefault()
  const wrong=inputs.filter((input,i)=>!check(input,i))
  if(wrong.length)return wrong[0].focus()
  show('Demo request preview','<p>You selected '+form.elements.product.value+'. This completes the practice form. No request was sent.</p><button class="close-form cta">Return to homepage</button>')
  $('.close-form').onclick=()=>{dialog.close();location.hash='main'}
 }
}

// Film. It opens on a still image and waits for Play.
function playCaseFilm(){
 const reels=[
  ['RxLogix','One case, from intake to review.','A fictional example of how a safety team uses RxLogix.'],
  ['PV Case Management','A report arrives on 14 May.','The reviewer checks the source to find when the event began.'],
  ['PVOne.AI','The event began on 12 May.','AI suggests the receipt date. The reviewer checks the report and corrects it.'],
  ['PV Reports','The case joins the May report.','The team uses the reviewed case alongside 11 other reports.'],
  ['PV Signal','Does the pattern need a closer look?','The reviewer compares related cases and records whether to investigate.']
 ]
 show('Platform film','<div class="film-stage"><div class="film-scene"><div class="film-still"><video src="case-film6.mp4" poster="film-poster6.webp" preload="metadata" playsinline muted aria-hidden="true"></video></div><button id="film-start" aria-label="Play film">'+icon('circle-play')+'</button><div class="film-caption"></div></div><div class="film-failed" role="alert"></div>'+
 '<div class="film-player"><button id="toggle">Play</button><input type="range" min="0" max="20" step="0.1" value="0" aria-label="Playback position"><span></span><button id="film-captions" aria-pressed="true">Captions<span aria-hidden="true">On</span></button></div>'+
 '<div class="film-chapters" role="group" aria-label="Film chapters">'+reels.map((r,i)=>'<button aria-label="Go to '+r[0]+'">'+r[0]+'</button>').join('')+'</div></div>'+
 '<details class="film-script"><summary>Transcript</summary>'+reels.map(r=>'<p><b>'+r[0]+'</b> '+r[1]+' '+r[2]+'</p>').join('')+'</details>')
 const seek=$('.film-player input'),toggle=$('#toggle'),clock=$('.film-player>span'),captions=$('#film-captions'),start=$('#film-start')
 const movie=$('.film-still video'),chapters=[...panel.querySelectorAll('.film-chapters button')]
 let scene=-1
 function render(){
  const sec=movie.currentTime
  const index=Math.min(4,Math.floor(sec/4))
  if(scene!==index){
   scene=index
   chapters.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
   $('.film-caption').textContent=reels[index][1]
  }
  if(sec>0||!movie.paused)start.hidden=true
  toggle.textContent=movie.ended||sec>=20?'Replay':movie.paused?'Play':'Pause'
  seek.value=sec
  clock.textContent='0:'+String(Math.floor(sec)).padStart(2,'0')+' / 0:20'
  seek.style.setProperty('--played',sec*5+'%')
 }
 function play(){
  if(movie.ended||movie.currentTime>=20)movie.currentTime=0
  movie.play().catch(render)
 }
 for(const event of ['timeupdate','play','pause','ended','seeked','loadedmetadata'])movie.addEventListener(event,render)
 seek.oninput=()=>{movie.currentTime=+seek.value;render()}
 chapters.forEach((b,i)=>b.onclick=()=>{movie.currentTime=i*4;render()})
 start.onclick=()=>{play();toggle.focus()}
 captions.onclick=()=>{
  const on=captions.getAttribute('aria-pressed')!=='true'
  captions.setAttribute('aria-pressed',on)
  captions.lastElementChild.textContent=on?'On':'Off'
  $('.film-caption').hidden=!on
 }
 movie.onerror=()=>{
  $('.film-player').hidden=$('.film-chapters').hidden=start.hidden=$('.film-caption').hidden=true
  $('.film-script').open=true
  $('.film-failed').innerHTML='The film didn’t load. Read the transcript below, or <button>try again</button>.'
  $('.film-failed button').onclick=playCaseFilm
 }
 toggle.onclick=()=>{if(movie.paused)play();else movie.pause();render()}
 dialog.addEventListener('close',()=>movie.pause(),{once:true})
 render()
 start.focus()
}
