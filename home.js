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
$('#domains').innerHTML=domains.map((x,i)=>row(icon(symbols[i])+x,'d'+i)).join('')
$('#tasks').innerHTML=core.slice(0,3).map((n,i)=>'<button data-task="'+i+'"><span>'+groups[i]+'<small>'+modules[n]+'</small></span>'+icon(['clipboard-list','chart-column','activity'][i])+'</button>').join('')
function task(i){
 document.querySelectorAll('[data-task]').forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 const n=core[i]
 $('#preview').innerHTML='<div class="sheet"><strong>'+modules[n]+'</strong><p>'+info[n]+'</p><hr><small>Example workflow</small>'+['Report received → Follow-up requested → Case reviewed','Select reporting period → Review tables → Prepare summary','Alert raised → Review related cases → Record decision'][i]+'<br>'+btn('Explore '+modules[n]+icon('arrow-right'),'m'+n,'link')+'</div>'
}
task(0)
const products=groups.map((x,i)=>'<div><strong>'+x+'</strong>'+list(modules.slice(core[i],core[i+1]),'m',core[i])+'</div>').join('')
const resources='<a href="https://rxlogix.com/webinars/">Webinars '+icon('arrow-up-right')+'</a>'+btn('Platform film','film')
const company=btn('About RxLogix','about')+'<a href="https://rxlogix.com/">Visit RxLogix '+icon('arrow-up-right')+'</a>'
const languages='<a href="#main">English</a><span lang="ja">日本語（準備中）</span>'
const menus={platform:products,solutions:list(domains,'d'),interact:resources,company,language:languages,mobile:'<div>'+btn('Search','search')+'<a href="#platform">Platform</a></div>'+products+'<div><strong>Solutions</strong>'+list(domains,'d')+'</div><div><a href="#ai">PVOne.AI</a>'+resources+company+languages+'</div>'}
let trigger,timer
document.querySelectorAll('[data-menu]').forEach(b=>{b.setAttribute('aria-expanded',false);b.setAttribute('aria-controls','dropdown')})
function closeMenu(){
 drop.hidden=true;drop.replaceChildren()
 if(trigger)trigger.setAttribute('aria-expanded',false)
 trigger=null
}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&dialog.open){e.preventDefault();dialog.close();return}
 if(e.key==='Escape'&&trigger){trigger.focus();closeMenu()}
 if(e.key==='Tab'&&trigger===document.activeElement&&!e.shiftKey){e.preventDefault();drop.querySelector('a,button').focus()}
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
 if(tab)task(+tab.dataset.task)
 if(action)openPanel(action.dataset.open)
 if(e.target.closest('.close')||e.target===dialog)dialog.close()
})
dialog.onclose=()=>clearInterval(timer)
function show(title,html){
 panel.innerHTML='<h2 id="heading">'+title+'</h2>'+html
 dialog.setAttribute('aria-labelledby','heading')
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function openPanel(key){
 clearInterval(timer)
 const i=+key.slice(1)
 if(/^m\d+$/.test(key))return show(modules[i],'<p>'+info[i]+'</p>'+btn('Request a Demo','demo'+i,'cta')+row('All modules','modules'))
 if(/^d\d+$/.test(key))return show(domains[i],'<p>'+info[mapping[i]]+'</p><small>Suggested starting point</small>'+row(modules[mapping[i]],'m'+mapping[i]))
 if(key==='modules')return show('Connected modules','<div class="choices">'+products+'</div>')
 if(key==='about')return show('About RxLogix','<p>RxLogix develops software for drug safety teams. Its platform connects case management, reporting and signal review.</p>'+row('Explore the platform','modules'))
 if(key==='privacy')return show('Demo privacy','<p>This prototype does not save or send form entries. Use fictional details only. External links open the RxLogix website.</p>')
 if(key==='search'){
  show('Search RxLogix','<label>Product, task or domain<input type="search" autofocus></label><div id="results"></div>')
  const input=panel.querySelector('input')
  input.oninput=()=>{
   const q=input.value.trim().toLowerCase().replace('reprots','reports')
   $('#results').innerHTML=[...modules,...domains,'PVOne.AI','Webinars'].map((x,j)=>{
    const terms=[x,info[j],({0:'pvcm manage cases',4:'pvr aggregate reporting prepare reports',9:'detect signals signal detection'})[j]].join(' ').toLowerCase()
    return !terms.includes(q)?'':j<22?row(x,j<14?'m'+j:'d'+(j-14)):'<a class="row" onclick="this.closest(\'dialog\').close()" href="'+(j===22?'#ai':'https://rxlogix.com/webinars/')+'">'+x+'</a>'
   }).join('')||'<p>No matches. Try a task like “prepare reports”.</p>'+row('Browse all modules','modules')
  };input.oninput();input.focus()
 }
 if(key.startsWith('demo')){
  show('Request a Demo','<small>Prototype only. Use fictional details. Nothing will be sent.</small><form autocomplete="off">'+['Name','Work email','Organization','Country'].map((x,j)=>'<label>'+x+'<input required type="'+(j===1?'email':'text')+'"></label>').join('')+'<label>Product interest<select><option>Entire platform</option>'+modules.map((x,j)=>'<option '+(key==='demo'+j?'selected':'')+'>'+x+'</option>').join('')+'</select></label><button class="cta">Preview confirmation</button></form>')
  panel.querySelector('form').onsubmit=e=>{e.preventDefault();show('Demo request preview','<p>You selected '+panel.querySelector('select').value+'. This completes the practice form. No request was sent.</p><button class="close-form cta">Return to homepage</button>');$('.close-form').onclick=()=>{dialog.close();location.hash='main'}}
 }
 if(key==='film'){
  const frames=[['RxLogix','You discover medicines. We power drug safety.'],...core.slice(0,3).map(n=>[modules[n],info[n]]),['PVOne.AI','AI suggests a field. A reviewer checks the source and makes the decision.']]
  show('Platform film','<small>Silent concept preview · 20 seconds</small><div id="scene"></div><input aria-label="Playback position" type="range" min="0" max="20" value="0"><button id="toggle" class="cta">Pause</button><details><summary>Transcript</summary>'+frames.map(f=>'<p>'+f.join(' — ')+'</p>').join('')+'</details>')
  const seek=panel.querySelector('input'),toggle=$('#toggle')
  function paint(){const f=frames[Math.min(4,Math.floor(seek.value/4))];$('#scene').innerHTML='<b>'+f[0]+'</b>'+f[1]}
  function play(){if(+seek.value===20)seek.value=0;paint();toggle.textContent='Pause';timer=setInterval(()=>{seek.value++;paint();if(+seek.value===20){clearInterval(timer);toggle.textContent='Replay'}},1000)}
  toggle.onclick=()=>{if(toggle.textContent==='Pause'){clearInterval(timer);toggle.textContent='Play'}else play()}
  seek.oninput=paint;play()
 }
}

