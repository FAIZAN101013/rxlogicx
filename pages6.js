// Interactions for the inner pages. Without JavaScript each example shows its finished state.
const press=(buttons,at)=>buttons.forEach((b,i)=>b.setAttribute('aria-pressed',i===at))
const time6=()=>new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'})

// Platform: module directory
if($('#groups6')){
 const chips=[...$('#groups6').children],rows=[...$('#directory6').children]
 const filter=at=>{press(chips,at);rows.forEach(r=>{r.hidden=at>0&&+r.dataset.group!==at-1})}
 $('#groups6').hidden=false
 chips.forEach((b,i)=>b.onclick=()=>filter(i))
 // A link to one module must work even while the list is filtered.
 const reveal=()=>{const row=rows.find(r=>'#'+r.id===location.hash);if(row){filter(0);row.scrollIntoView({block:'center'});row.focus({preventScroll:true})}}
 addEventListener('hashchange',reveal);reveal()
 document.addEventListener('click',e=>{const a=e.target.closest('a[href*="#pv-"]');if(a&&a.hash===location.hash)reveal()})
}
if($('.fields6')){
 const reveal=()=>{const row=document.getElementById(location.hash.slice(1));if(row?.matches('article'))row.focus({preventScroll:true})}
 addEventListener('hashchange',reveal);reveal()
}

// PV Case Management: one case, four steps
if($('#casesteps6')){
 const steps=[...$('#casesteps6').querySelectorAll('button')],set=(f,t)=>{$('[data-f='+f+']').textContent=t}
 const states=[
  ['Not stated','New','The clinic’s email says when the rash began, but not how the patient is now.'],
  ['Asked the clinic','Waiting for reply','The reviewer asks the clinic for the outcome. The question stays with the case.'],
  ['Recovered on 15 May','Ready for review','The clinic replies two days later. The answer goes into the same record.'],
  ['Recovered on 15 May','Reviewed','The reviewer checks the full record and closes the case. It is now ready for reports and signal review.']
 ]
 const go=at=>{press(steps,at);['outcome','status','note'].forEach((f,i)=>set(f,states[at][i]));$('#record6').classList.toggle('gap6',at<2)}
 steps.forEach((b,i)=>b.onclick=()=>go(i));go(0)
}

// PV Reports: two questions
if($('#questions6')){
 const tabs=[...$('#questions6').children],answers=[...document.querySelectorAll('[data-answer]')]
 const go=at=>{press(tabs,at);answers.forEach((a,i)=>{a.hidden=i!==at})}
 $('#questions6').hidden=false;tabs.forEach((b,i)=>b.onclick=()=>go(i));go(0)
}

// PV Signal: record a decision
if($('#decide6')){
 const options=[...$('#decide6').querySelectorAll('button')]
 const notes=['Look again when the two missing replies arrive.','Ask for the two missing outcomes and compare the doses.','Record why the pattern does not need more review.']
 $('#decide6').hidden=false
 options.forEach((b,i)=>b.onclick=()=>{press(options,i);$('#recorded6').innerHTML='<strong>Recorded at '+time6()+': '+b.textContent+'.</strong> Next step: '+notes[i]})
}

// PVOne.AI: accept or correct
if($('#review6')){
 const [accept,correct]=$('#review6').children,first=$('#history6').firstElementChild.outerHTML
 const log=(who,what)=>$('#history6').insertAdjacentHTML('beforeend','<li><span>'+who+', '+time6()+'</span>'+what+'</li>')
 $('#history6').innerHTML=first;$('#review6').hidden=false;$('#verdict6').textContent='Nothing is recorded until you decide.'
 accept.onclick=()=>{
  press([accept,correct],0);log('You','Accepted 14 May')
  $('#verdict6').textContent='Look again: 14 May is the day the report arrived. The event began on 12 May. You can still correct it.'
 }
 correct.onclick=()=>{
  press([accept,correct],1);log('You','Corrected to 12 May')
  $('#verdict6').textContent='Correct. The report says the event began on 12 May. The AI suggestion stays in the history.'
 }
 // Pressing the same choice twice should not add a second entry.
 for(const b of [accept,correct]){const run=b.onclick;b.onclick=()=>{if(b.getAttribute('aria-pressed')!=='true')run()}}
}

// Request a Demo
const fields6=[
 ['name','Name','text','name','Enter your name.'],
 ['email','Work email','email','email','Enter your work email.'],
 ['organization','Organization','text','organization','Enter your organization.'],
 ['country','Country','text','country-name','Enter your country.']
]
if($('#demo6')){
 const wanted=new URLSearchParams(location.search),products=[...modules,'PVOne.AI']
 const pick=(name,options,first)=>'<select id="demo-'+name+'" name="'+name+'"><option value="">'+first+'</option>'+options.map(x=>'<option value="'+slug(x)+'"'+(slug(x)===wanted.get(name)?' selected':'')+'>'+x.replace('&','&amp;')+'</option>').join('')+'</select>'
 $('#demo6').innerHTML='<form novalidate><p class="practice6">This is a prototype. Use made-up details. Nothing will be sent.</p>'+
  '<div class="field6"><label for="demo-product">What would you like to see?</label>'+pick('product',products,'The whole platform')+'</div>'+
  '<div class="field6"><label for="demo-domain">Your field (optional)</label>'+pick('domain',domains,'Choose a field')+'</div>'+
  fields6.map(([id,label,type,fill])=>'<div class="field6"><label for="demo-'+id+'">'+label+'</label><input id="demo-'+id+'" name="'+id+'" type="'+type+'" autocomplete="'+fill+'" required maxlength="254" aria-describedby="error-'+id+'"><span class="error6" id="error-'+id+'"></span></div>').join('')+
  '<label class="consent6"><input type="checkbox" name="marketing"><span>Email me RxLogix news and event invitations (optional)</span></label>'+
  '<button class="cta">Preview my request</button>'+
  '<div class="formlinks6"><a href="'+live+'rxlogix-privacy-policy/" target="_blank" rel="noopener">Privacy policy (opens a new tab)'+icon('arrow-up-right')+'</a>'+
  '<details><summary>Need to report a side effect?</summary>'+needed6.safety[1]+'</details></div></form>'
 const form=$('#demo6 form'),inputs=fields6.map(([id])=>form.elements[id])
 function describe(){
  const i=products.findIndex(x=>slug(x)===form.elements.product.value),box=$('#chosen6')
  box.hidden=false
  box.innerHTML=i<0?'<strong>The whole platform</strong>Cases, reports and signals, with all 14 modules.':'<strong>'+products[i]+'</strong>'+(info[i]||'See how AI suggestions are checked and recorded.')
 }
 form.elements.product.onchange=describe;describe()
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
  const text=name=>form.elements[name].value&&form.elements[name].selectedOptions[0].text
  const product=text('product')||'The whole platform',domain=text('domain')
  $('#demo6').innerHTML='<div class="done6"><h2 tabindex="-1">Your request is ready</h2><dl><div><dt>Demo</dt><dd></dd></div>'+(domain?'<div><dt>Field</dt><dd></dd></div>':'')+'</dl><p>This is a prototype, so no request was sent and nothing was saved.</p><a class="cta" href="'+page('platform')+'">Back to the platform'+icon('arrow-right')+'</a></div>'
  const values=$('#demo6').querySelectorAll('dd');values[0].textContent=product;if(domain)values[1].textContent=domain
  $('#demo6 h2').focus();scrollTo(0,0)
 }
}
