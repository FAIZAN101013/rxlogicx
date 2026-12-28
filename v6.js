let taskIndex=0
const query6=$('#find6')

const taskNames=['All modules',...groups]
$('#tasks6').innerHTML=taskNames.map((name,i)=>'<button aria-controls="moduleList">'+name+'<small>'+[14,4,5,4,1][i]+'</small></button>').join('')
const choices6=[...$('#tasks6').children]
function filterModules(){
 const group=taskIndex-1, found=findItems(query6.value,catalog.slice(0,14))
 choices6.forEach((b,i)=>b.setAttribute('aria-pressed',i===group+1))
 $('#moduleList').innerHTML=modules.map((name,i)=>{
  const j=core.findLastIndex(start=>i>=start)
  if((group>=0 && group!==j)||!found.items.includes(catalog[i]))return ''
  return row(icon(moduleIcons[i])+name,'m'+i)
 }).join('')
 const n=$('#moduleList').childElementCount
 $('#empty6').hidden=n>0
 $('#near6').hidden=!(found.near&&n)
 $('#count6').textContent=(found.near&&n?'No exact match. Closest: ':'')+n+(n===1?' module':' modules')
}
choices6.forEach((b,i)=>b.onclick=()=>{taskIndex=i;filterModules()})

query6.oninput=filterModules
$('#reset6').onclick=()=>{query6.value='';taskIndex=0;filterModules();query6.focus()}
filterModules()
$('#domains').innerHTML=domains.map((name,i)=>btn(icon(symbols[i])+'<span>'+name+'</span>'+icon('arrow-up-right'),'d'+i)).join('')

const reduced6=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('.gallery a').forEach((button,i)=>{
 let preview
 function stop(){
  if(!preview)return
  preview.pause()
  preview.remove()
  preview=null
 }
 function play(){
  if(reduced6.matches||preview)return
  const video=document.createElement('video')
  preview=video
  video.muted=true
  video.playsInline=true
  video.setAttribute('aria-hidden','true')
  video.src=['card6-0.mp4','report6.mp4','card6-2.mp4'][i]
  video.className='motion6'
  video.onended=video.onerror=()=>{if(preview===video)stop()}
  button.append(video)
  video.play().catch(()=>{if(preview===video)stop()})
 }
 button.addEventListener('pointerenter',e=>{if(e.pointerType!=='touch')play()})
 button.addEventListener('focus',()=>{if(button.matches(':focus-visible'))play()})
 for(const event of ['blur','pointerleave','click'])button.addEventListener(event,stop)
 reduced6.addEventListener('change',stop)
})
const month=$('#month'), counts=[4,7,6,10,12,9,16,14,17,21,19,28]
const months='January February March April May June July August September October November December'.split(' ')
const stages=['Intake','Reporting','Signal review']
let current=0
$('#bars').innerHTML=counts.map(count=>'<span style="height:'+count/28*100+'%"></span>').join('')
$('#steps').innerHTML=stages.map(label=>'<button>'+label+'</button>').join('')
function paintStory(){
 const index=month.value-1, name=months[index], total=counts[index]
 const notes=[
  'A report arrives on 14 '+name+'. The reviewer checks when the event began and records the case.',
  'The team includes this case in the '+name+' summary alongside '+(total-1)+' other reports.',
  'The reviewer compares this case with the other '+(total-1)+' reports from '+name+' to decide whether to investigate a pattern.'
 ]
 month.setAttribute('aria-valuetext',name)
 $('#reading').textContent=name+' · '+total+' reports'
 Array.from($('#bars').children).forEach((bar,i)=>bar.classList.toggle('selected',i===index))
 Array.from($('#steps').children).forEach((button,i)=>button.setAttribute('aria-pressed',i===current))
 $('#story').innerHTML=row(modules[core[current]],'m'+core[current])+'<p>'+notes[current]+'</p>'
 $('#advance').innerHTML=['Prepare the report','Review related cases','Back to intake'][current]+icon('arrow-right')
 $('#source').textContent='“The event began on 12 '+name+'. We received the report on 14 '+name+'.”'
 $('#guess').textContent='14 '+name
 $('#date').textContent='12 '+name
}
Array.from($('#steps').children).forEach((button,i)=>button.onclick=()=>{current=i;paintStory()})
$('#advance').onclick=()=>{current=(current+1)%3;paintStory()}
month.oninput=paintStory
paintStory()
