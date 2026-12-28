// V6 copy of services.js. V3.1, V4.1 and V5 still use services.js.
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
const products=groups.map((x,i)=>'<div><strong>'+x+'</strong>'+list(modules.slice(core[i],core[i+1]),'m',core[i])+'</div>').join('')
const live='https://rxlogix.com/'
const intro6=text=>'<p class="intro6">'+text+'</p>'
const item6=(label,note,url)=>url?'<a href="'+live+url+'"><span>'+label+icon('arrow-up-right')+'<small>'+note+'</small></span></a>':''
const about6={
 platform:'Software for managing safety cases, preparing reports and detecting signals.',
 solutions:'Choose your field to see which product to start with.',
 interact:'Watch a product session, read a customer story or find an event.'
}
const resources=item6('Webinars','Past and upcoming product sessions','webinars/')+
 item6('Case Studies','How safety teams changed their systems','case-study/')+
 item6('Events','Conferences and user meetings','events/')+
 btn('<span>Podcasts<small>Conversations about drug safety</small></span>','podcasts')+
 btn('<span>Platform film<small>20-second silent preview</small></span>','film')
const company=btn('About RxLogix','about')+'<a href="'+live+'">Visit RxLogix '+icon('arrow-up-right')+'</a>'
const languages='<a href="#main">English</a><span lang="ja">日本語（準備中）</span>'
const menus={
 platform:intro6(about6.platform)+products,
 solutions:intro6(about6.solutions)+list(domains,'d'),
 interact:intro6(about6.interact)+resources,
 company,
 language:languages,
 mobile:'<div>'+btn('Search','search')+'<a href="#modules">All 14 modules</a><a href="#ai">PVOne.AI</a></div>'+
  '<h2>Platform</h2>'+intro6(about6.platform)+products+
  '<h2>Solutions</h2>'+intro6(about6.solutions)+list(domains,'d')+
  '<h2>Interact</h2>'+intro6(about6.interact)+resources+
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
   const bar=[...document.querySelectorAll('.bar a,.bar button')].filter(x=>x.offsetParent)
   next=bar[bar.indexOf(trigger)+1]
   closeMenu()
  }
  if(next){e.preventDefault();next.focus()}
 }
})
document.addEventListener('focusin',e=>{if(!e.target.closest('header'))closeMenu()})
document.addEventListener('click',e=>{
 const menu=e.target.closest('[data-menu]'),action=e.target.closest('[data-open]'),tab=e.target.closest('[data-task]')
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
const needed6={
 podcasts:['Podcasts','<p>RxLogix has no podcast page yet. Episodes will appear here, each with a player and a transcript.</p>'],
 trust:['Trust Center','<p>RxLogix will supply its approved security, privacy and compliance information for this page.</p><a class="row" href="'+live+'cloud-operations/hosting/">Hosting and security on rxlogix.com'+icon('arrow-up-right')+'</a>'],
 cookies:['Cookie choices','<p>This prototype sets no cookies, so there is nothing to choose here. RxLogix will supply the cookie categories and the consent tool.</p>'],
 safety:['Safety reporting','<p>This prototype cannot receive safety reports. RxLogix will supply the approved instructions and contact details.</p>']
}
function openPanel(key){
 const i=+key.slice(1)
 if(/^m\d+$/.test(key))return show(modules[i],'<p>'+info[i]+'</p>'+btn('Request a Demo','demo'+i,'cta')+row('All 14 modules','modules'))
 if(/^d\d+$/.test(key))return show(domains[i],'<p>'+info[mapping[i]]+'</p><small>Suggested starting point</small>'+row(modules[mapping[i]],'m'+mapping[i]))
 if(key==='core')return show('3 core products','<div class="core6">'+[0,4,9].map(n=>'<div>'+row(modules[n],'m'+n)+'<p>'+info[n]+'</p></div>').join('')+'</div>'+row('All 14 modules','modules'))
 if(needed6[key])return show(needed6[key][0],needed6[key][1])
 if(key==='modules')return show('14 connected modules','<div class="choices">'+products+'</div>')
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
 if(key.startsWith('demo'))openDemo6(key)
 if(key==='film')playCaseFilm()
}

const fields6=[
 ['name','Name','text','name','Enter your name.'],
 ['email','Work email','email','email','Enter your work email.'],
 ['organization','Organization','text','organization','Enter your organization.'],
 ['country','Country','text','country-name','Enter your country.']
]
function openDemo6(key){
 show('Request a Demo','<small>Prototype only. Use fictional details. Nothing will be sent.</small><form novalidate>'+
  fields6.map(([id,label,type,fill])=>'<div class="field6"><label for="demo-'+id+'">'+label+'</label><input id="demo-'+id+'" name="'+id+'" type="'+type+'" autocomplete="'+fill+'" required maxlength="254" aria-describedby="error-'+id+'"><span class="error6" id="error-'+id+'"></span></div>').join('')+
  '<div class="field6"><label for="demo-product">Product interest</label><select id="demo-product" name="product"><option>Entire platform</option>'+modules.map((x,j)=>'<option'+(key==='demo'+j?' selected':'')+'>'+x+'</option>').join('')+'</select></div>'+
  '<label class="consent6"><input type="checkbox" name="marketing"><span>Email me RxLogix news and event invitations (optional)</span></label>'+
  '<button class="cta">Preview confirmation</button>'+
  '<div class="formlinks6"><a href="'+live+'rxlogix-privacy-policy/" target="_blank" rel="noopener">Privacy policy (opens a new tab)'+icon('arrow-up-right')+'</a>'+
  '<details><summary>Safety reporting</summary>'+needed6.safety[1]+'</details></div></form>')
 const form=panel.querySelector('form'),inputs=fields6.map(([id])=>form.elements[id])
 function check(input,i){
  const value=input.value.trim()
  const message=!value?fields6[i][4]:input.type==='email'&&(input.validity.typeMismatch||!/@[^@]+\.[^@.]+$/.test(value))?'Enter an email address like name@example.com.':''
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
