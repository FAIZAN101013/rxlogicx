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
  return row(icon(['clipboard-list','file-chart-line','activity','database'][j])+name,'m'+i)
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
// Every link to the module list opens all 14, whatever was filtered before.
document.addEventListener('click',e=>{
 if(!e.target.closest('a[href="#modules"]'))return
 query6.value='';taskIndex=0;filterModules()
})
$('#domains').innerHTML=domains.map((name,i)=>btn(icon(symbols[i])+'<span>'+name+'</span>'+icon('arrow-up-right'),'d'+i)).join('')

const reduced6=matchMedia('(prefers-reduced-motion: reduce)')
document.querySelectorAll('.gallery button').forEach((button,i)=>{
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
function playCaseFilm(){
 const reels=[
  ['study0','RxLogix','One case, from intake to review.','A fictional example of how a safety team uses RxLogix.'],
  ['pipette','PV Case Management','A report arrives on 14 May.','The reviewer checks the source to find when the event began.'],
  ['study29','PVOne.AI','The event began on 12 May.','AI suggests the receipt date. The reviewer checks the report and corrects it.'],
  ['science','PV Reports','The case joins the May report.','The team uses the reviewed case alongside 11 other reports.'],
  ['cells','PV Signal','Does the pattern need a closer look?','The reviewer compares related cases and records whether to investigate.']
 ]
 show('Platform film','<div class="stage6"><div class="theater6"><div class="still6"><video src="case-film6.mp4" poster="film-poster6.webp" preload="metadata" playsinline muted aria-hidden="true"></video></div><button id="start6" aria-label="Play film">'+icon('circle-play')+'</button><div class="caption6"></div></div><div class="failed6" role="alert"></div>'+
 '<div class="player6"><button id="toggle">Play</button><input type="range" min="0" max="20" step="0.1" value="0" aria-label="Playback position"><span></span><button id="captions6" aria-pressed="true">Captions<span aria-hidden="true">On</span></button></div>'+
 '<div class="chapters6" role="group" aria-label="Film chapters">'+reels.map((r,i)=>'<button aria-label="Go to '+r[1]+'">'+r[1]+'</button>').join('')+'</div></div>'+
 '<details class="script6"><summary>Transcript</summary>'+reels.map(r=>'<p><b>'+r[1]+'</b> '+r[2]+' '+r[3]+'</p>').join('')+'</details>')
 const seek=$('.player6 input'),toggle=$('#toggle'),clock=$('.player6>span'),captions=$('#captions6'),start=$('#start6')
 const movie=$('.still6 video'),chapters=[...panel.querySelectorAll('.chapters6 button')]
 let scene=-1
 function render(){
  const sec=movie.currentTime
  const index=Math.min(4,Math.floor(sec/4))
  if(scene!==index){
   scene=index
   chapters.forEach((b,i)=>b.setAttribute('aria-pressed',i===index))
   $('.caption6').textContent=reels[index][2]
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
  $('.caption6').hidden=!on
 }
 movie.onerror=()=>{
  $('.player6').hidden=$('.chapters6').hidden=start.hidden=$('.caption6').hidden=true
  $('.script6').open=true
  $('.failed6').innerHTML='The film didn’t load. Read the transcript below, or <button>try again</button>.'
  $('.failed6 button').onclick=playCaseFilm
 }
 toggle.onclick=()=>{if(movie.paused)play();else movie.pause();render()}
 dialog.addEventListener('close',()=>movie.pause(),{once:true})
 render()
 start.focus()
}
