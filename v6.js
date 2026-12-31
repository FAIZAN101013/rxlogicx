// Draws curved lines inside a box and redraws them when its size changes.
function wires6(host,pairs){
 const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
 svg.setAttribute('class','wires6');svg.setAttribute('aria-hidden','true')
 host.prepend(svg)
 const draw=()=>{
  const box=host.getBoundingClientRect()
  svg.innerHTML=pairs().map(([from,to,side,cl])=>{
   const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),midY=r=>r.top-box.top+r.height/2,midX=r=>r.left-box.left+r.width/2
   let x=midX(a),y=midY(a),u,v,c
   if(side==='down'){y=a.bottom-box.top;u=midX(b);v=b.top-box.top;c=[x,(y+v)/2,u,(y+v)/2]}
   else{x=(side==='right'?a.right:a.left)-box.left;u=(side==='right'?b.left:b.right)-box.left;v=midY(b);c=[(x+u)/2,y,(x+u)/2,v]}
   return '<path class="'+cl+'" d="M'+x+' '+y+'C'+c+' '+u+' '+v+'"/><circle class="'+cl+'" r="4" cx="'+u+'" cy="'+v+'"/>'
  }).join('')
 }
 new ResizeObserver(draw).observe(host)
 document.fonts.ready.then(draw)
 return draw
}
// Module map: PV DataHub in the middle, the other modules around it by task.
let group6=-1
const map6=$('#moduleList')
const node6=i=>btn(icon(moduleIcons[i])+'<span>'+modules[i]+'</span>','m'+i,'node6'+([0,4,9].includes(i)?' core6':''))
map6.innerHTML=[0,1,2].map(g=>'<div class="set6 set'+g+'"><button aria-pressed="false">'+groups[g]+'<small>'+(core[g+1]-core[g])+'</small></button><div>'+modules.slice(core[g],core[g+1]).map((_,i)=>node6(core[g]+i)).join('')+'</div></div>').join('')+'<div class="center6">'+node6(13)+'<p id="about6" aria-hidden="true"></p></div>'
const nodes6=[...map6.querySelectorAll('.node6')],sets6=[...map6.querySelectorAll('.set6>button')]
nodes6.forEach((node,i)=>{
 node.setAttribute('aria-description',info[i])
 if(node.matches('.core6'))node.insertAdjacentHTML('beforeend','<span class="sr6">, core product</span>')
})
const drawMap6=wires6(map6,()=>nodes6.slice(0,13).map((node,i)=>{
 const g=core.findLastIndex(start=>i>=start)
 return [nodes6[13],node,['left','down','right'][g],'line'+g+(node.inert?' off6':'')]
}))
function filterModules(){
 nodes6.forEach((node,i)=>node.inert=group6>=0&&group6!==core.findLastIndex(start=>i>=start))
 sets6.forEach((b,i)=>b.setAttribute('aria-pressed',i===group6))
 $('#count6').textContent=nodes6.filter(node=>!node.inert).length+' modules'
 drawMap6()
}
sets6.forEach((b,i)=>b.onclick=()=>{group6=group6===i?-1:i;filterModules()})
filterModules()
$('#domains').innerHTML=domains.map((name,i)=>btn(icon(symbols[i])+'<span>'+name+'<small>Start with '+modules[mapping[i]]+'</small></span>'+icon('arrow-up-right'),'d'+i)).join('')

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
// Rash reports after Product A. January to May match the PV Signal page.
const rash6=[0,1,0,1,4,2,3,2,3,4,3,5]
const months='January February March April May June July August September October November December'.split(' ')
const stages=['Intake','Reporting','Signal review']
let current=0
// Lines from the dates in the email to the two decisions.
const drawProof6=wires6($('.proof6'),()=>$('#began6')?[[$('#got6'),$('.offer6'),'right','guess6'],[$('#began6'),$('#decision'),'right','fact6']]:[])
$('#bars').innerHTML=counts.map(()=>'<span><b></b></span>').join('')
$('#steps').innerHTML=stages.map(label=>'<button><span class="dot6"></span>'+label+'<small></small></button>').join('')
function paintStory(){
 const index=month.value-1, name=months[index], total=counts[index]
 const sofar=counts.slice(0,index+1).reduce((a,b)=>a+b), period=index?'January to '+name:name
 const rashes=(rash6[index]||'No')+' rash report'+(rash6[index]===1?'':'s')
 const series=current===2?rash6:counts, top=Math.max(...series)
 month.setAttribute('aria-valuetext',name)
 $('#view6').textContent='Fictional data · '+['Reports received','Cases in the report','Skin rash after Product A'][current]
 $('#reading').textContent=[name+' · '+total+' reports',period+' · '+sofar+' cases',name+' · '+rashes][current]
 Array.from($('#bars').children).forEach((bar,i)=>{
  bar.classList.toggle('selected',i===index)
  bar.classList.toggle('covered6',current===1&&i<index)
  bar.style.height=series[i]/top*88+'%'
  bar.firstChild.textContent=series[i]
 })
 Array.from($('#steps').children).forEach((button,i)=>{
  button.setAttribute('aria-pressed',i===current)
  button.classList.toggle('done6',i<current)
  button.lastElementChild.textContent=['Received 14 '+name,'In a report of '+sofar+' cases',rashes+' in '+name][i]
 })
 $('#progress6').textContent='Case '+String(index+1).padStart(2,'0')+'14'
 $('#story').innerHTML=row(modules[core[current]],'m'+core[current])
 $('#advance').innerHTML=['Prepare the report','Review related cases','Back to intake'][current]+icon('arrow-right')
 $('#source').innerHTML='A patient '+(rash6[index]?'developed a rash':'felt dizzy')+' after taking Product A. It began on <mark id="began6">12 '+name+'</mark>'
 $('#got6').textContent='14 '+name
 drawProof6()
 $('#guess').textContent='14 '+name
 $('#date').textContent='12 '+name
}
Array.from($('#steps').children).forEach((button,i)=>button.onclick=()=>{current=i;paintStory()})
$('#advance').onclick=()=>{current=(current+1)%3;paintStory()}
month.oninput=paintStory
paintStory()

// Customer logos: a second copy of the list makes the loop seamless.
const belt6=$('.belt6'),copy6=belt6.firstElementChild.cloneNode(true)
copy6.setAttribute('aria-hidden','true')
belt6.append(copy6)

// Pointing at a module lights up its line, and the circle says what the module does. Pointing at the circle lights up everything.
function glow6(e){
 const i=nodes6.indexOf(e.target.closest?.('.node6')),over=['pointerover','focusin'].includes(e.type),on=over&&i>=0&&i<13,all=over&&i===13
 map6.classList.toggle('all6',all)
 map6.classList.toggle('focus6',on)
 nodes6.forEach((node,j)=>node.classList.toggle('hot6',on&&i===j))
 map6.querySelectorAll('.wires6 path').forEach((line,j)=>line.classList.toggle('hot6',all||on&&i===j))
 $('#about6').textContent=on?info[i]:''
}
for(const type of ['pointerover','pointerout','focusin','focusout'])map6.addEventListener(type,glow6)

// Closing picture: scattered reports gather into a signal. It plays for about four seconds when it scrolls into view.
const dots6=$('#dots6'),ink6=dots6.getContext('2d')
let cloud6=[],begun6=0,frame6=0,pointer6=null,wide6=0,high6=0
const middle6=.5
let beat6=[],base6=0,tall6=0
const shape6=[[0,0],[.3,0],[.36,-.16],[.41,.1],[.46,-.05],[.5,-1],[.55,.42],[.59,-.12],[.63,0],[1,0]]
function pulse6(x){
 const i=beat6.findIndex(p=>p[0]>=x),b=beat6[Math.max(i,1)],a=beat6[Math.max(i,1)-1]
 return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])
}
// Dots are spaced by length along the line, so the steep parts stay solid.
function along6(t){
 const size=i=>Math.hypot((beat6[i+1][0]-beat6[i][0])*wide6,(beat6[i+1][1]-beat6[i][1])*tall6)
 const lengths=beat6.slice(1).map((_,i)=>size(i)),all=lengths.reduce((a,b)=>a+b)
 let left=t*all,i=0
 while(i<lengths.length-1&&left>lengths[i])left-=lengths[i++]
 return beat6[i][0]+(beat6[i+1][0]-beat6[i][0])*left/lengths[i]
}
function seed6(){
 const scale=Math.min(devicePixelRatio||1,2)
 wide6=dots6.clientWidth;high6=dots6.clientHeight
 // The line runs below the heading, across the full width.
 const wide=wide6>760
 base6=high6*(wide?.73:.76);tall6=high6*(wide?.4:.3)
 beat6=shape6.map(([x,y])=>[x===0||x===1?x:middle6+(x-.5)*(wide?.7:1),y])
 dots6.width=wide6*scale;dots6.height=high6*scale
 ink6.setTransform(scale,0,0,scale,0,0)
 const n=wide6>760?760:360
 cloud6=Array.from({length:n},(_,i)=>{
  const loose=i%6===0,x=along6(Math.random()),near=Math.abs(x-middle6)<(wide?.045:.055)
  return {loose,x:Math.random()*wide6,y:Math.random()*high6,
   u:x*wide6+(Math.random()-.5)*7,v:base6+pulse6(x)*tall6+(Math.random()-.5)*7,
   wait:x*1500+Math.random()*500,r:near?1.4+Math.random()*2:1+Math.random()*1.6,
   color:loose?'#3d5a77':near?'#ff7a42':'#8fb4cc',swing:(Math.random()-.5)*160}
 })
}
function paint6(now){
 frame6=0
 const t=reduced6.matches?9999:now-begun6
 ink6.clearRect(0,0,wide6,high6)
 for(const d of cloud6){
  const k=d.loose?0:Math.min(1,Math.max(0,(t-d.wait)/2000)),e=k*k*(3-2*k)
  let x=d.x+(d.u-d.x)*e,y=d.y+(d.v-d.y)*e+Math.sin(e*Math.PI)*d.swing
  if(d.loose)x+=Math.min(t,4000)/4000*d.swing*.4
  if(pointer6){
   const a=x-pointer6[0],b=y-pointer6[1],far=Math.hypot(a,b)||1
   if(far<90){x+=a/far*(90-far)*.6;y+=b/far*(90-far)*.6}
  }
  ink6.fillStyle=d.color;ink6.beginPath();ink6.arc(x,y,d.r,0,7);ink6.fill()
 }
 if(t<4100)ask6()
}
function ask6(){if(!frame6)frame6=requestAnimationFrame(paint6)}
new ResizeObserver(()=>{seed6();ask6()}).observe(dots6)
new IntersectionObserver(([e])=>{if(e.isIntersecting){begun6=performance.now();ask6()}},{threshold:.35}).observe(dots6)
dots6.parentElement.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||reduced6.matches)return;const r=dots6.getBoundingClientRect();pointer6=[e.clientX-r.left,e.clientY-r.top];ask6()})
dots6.parentElement.addEventListener('pointerleave',()=>{pointer6=null;ask6()})
