{
 const one=s=>document.querySelector(s)
 const all=s=>[...document.querySelectorAll(s)]
 function choice(key,paint){
  const buttons=all('[data-'+key+']')
  if(!buttons.length)return
  buttons.forEach((b,i)=>b.onclick=()=>{
    buttons.forEach(x=>x.setAttribute('aria-pressed',x===b))
    paint(i)
  })
  buttons[0].onclick()
 }
 function product(el,id){
  el.href=pageFor('m'+id)
  el.innerHTML='Explore '+modules[id]+icon('arrow-right')
 }
 let page=0
 all('[data-page]').forEach(b=>b.onclick=()=>{
  const spreads=all('.spread')
  page=(page+Number(b.dataset.page)+spreads.length)%spreads.length
  spreads.forEach((s,i)=>s.hidden=page!==i)
  one('#leaf').textContent='0'+(page+1)+' / 02'
 })
 choice('issue',i=>{
  one('#answer4').textContent=['Keep the request for missing information and the reply with the case so the next reviewer can see what changed.','Reuse the reporting workflow for scheduled summaries. Run a separate query when a new question comes up.','Compare related cases side by side and record why the team chose to investigate further.'][i]
  product(one('#go4'),[0,4,9][i])
 })
 choice('branch',i=>{
  all('.fork path').forEach((p,j)=>p.classList.toggle('trace',i===j))
  one('.result3 p').textContent=i?'Signal reviewers compare the record with related cases before deciding whether to investigate.':'Reporting teams include the record in the summary for its reporting period.'
  product(one('#route'),i?9:4)
 })
 if(one('#units')){
  const vol=one('#volume'),mins=one('#minutes')
  function plot(){
   const hours=Number(vol.value)*Number(mins.value)/60
   const scale=Math.max(1,Math.ceil(hours/40))
   const valid=vol.value!==''&&mins.value!==''&&vol.validity.valid&&mins.validity.valid&&Number.isFinite(hours)
   one('#units').innerHTML=Array.from({length:40},(_,i)=>'<span style="--fill:'+(valid?Math.round(Math.min(Math.max(hours/scale-i,0),1)*100):0)+'%"></span>').join('')
   one('#unitScale').textContent=valid?'Each block represents '+scale+(scale===1?' hour':' hours'):''
  }
  vol.addEventListener('input',plot);mins.addEventListener('input',plot);plot()
  one('#resetHours').onclick=()=>{vol.value=120;mins.value=5;vol.dispatchEvent(new Event('input'))}
  function count(){
   const n=all('.preflight input:checked').length
   one('progress').value=n
   one('#done').textContent=n+' of 3 reviewed'
  }
  all('.preflight input').forEach(b=>b.onchange=count);count()
 }
 choice('lens',i=>{
  const dots=Array.from({length:48},(_,j)=>{
   const angle=j*2.4,r=12+Math.sqrt(j)*16
   const x=i?160+r*Math.cos(angle):48+j%8*32,y=i?133+r*Math.sin(angle):44+Math.floor(j/8)*34
   return '<circle cx="'+x+'" cy="'+y+'" r="'+(j===20?10:6)+'" fill="'+(j===20?'#ff7858':(i&&j%6===2?'#86e4ff':'#4977ae'))+'"/>'
  }).join('')
  one('#constellation').innerHTML='<svg viewBox="0 0 320 265" aria-hidden="true">'+dots+'</svg>'
  one('.lens5 figcaption').textContent=i?'Orange marks the case under review. Light blue marks cases selected for comparison.':'Orange marks the case included in the May report. Each dot represents one fictional case.'
 })
 if(one('#topic5')){
  const t=one('#topic5')
  t.onchange=()=>one('#advice').textContent=['List the records you need to preserve. Decide who will compare a sample of migrated cases against the originals.','Separate setup and validation from subscription fees, upgrades and support. Compare both options over the same period.','Ask your IT team to review access controls, backup schedules and how a restore is tested.'][t.selectedIndex]
  t.onchange()
 }
}
