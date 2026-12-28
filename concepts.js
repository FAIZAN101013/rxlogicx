if(document.querySelector('.lab')){
 const views=[
 ['Signal review','Cases linked to one alert','Review related cases',9,[4,6,5,9,8,13,11,14,18,16,24,28]],
 ['Case intake','New reports received','Explore case intake',0,[20,15,24,22,28,18,16,14,18,22,14,17]],
 ['Reporting','Reports prepared','Explore periodic reporting',4,[3,4,5,8,3,4,6,9,5,6,8,12]]]
 let half=false
 function chart(stage){
 const [title,label,action,id,values]=views[stage]
 const data=half?values.slice(6):values
 const max=Math.ceil(Math.max(...data)/10)*10
 const points=data.map((v,j)=>[j*600/(data.length-1),140-v/max*140])
 const line=points.map(pair=>pair.join(',')).join(' ')
 const months='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ').slice(-data.length)
 const bars=points.map(([x,y],j)=>'<rect x="'+(x-12)+'" width="24" y="'+y+'" height="'+(140-y)+'" rx="3" fill="#f97738"><title>'+months[j]+' '+data[j]+'</title></rect>').join('')
 const curve='<polygon points="0,140 '+line+' 600,140" fill="#fff1e9"/><polyline points="'+line+'" fill="none" stroke="#e5560c" stroke-width="3"/>'+points.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#fff" stroke="#e5560c" stroke-width="2"><title>'+months[j]+' '+data[j]+'</title></circle>').join('')
 $('.display').innerHTML='<div class="paneltop"><h2>'+title+'</h2><select aria-label="Time period"><option>Full year</option><option>Jul – Dec</option></select></div><div class="chartlabel">'+label+' <output id="reading"></output></div><svg class="plot" role="img" aria-label="'+data.map((v,j)=>months[j]+' '+v).join(', ')+'" viewBox="-36 -10 656 180">'+[0,1,2].map(n=>'<path stroke="#d9dfe8" d="M0 '+70*n+'h600"/><text x="-34" y="'+(70*n+4)+'">'+(max-n*max/2)+'</text>').join('')+(stage?bars:curve)+points.map(([x,y],j)=>'<text x="'+x+'" y="164" text-anchor="middle">'+months[j]+'</text>').join('')+'</svg>'+btn(action+icon('arrow-right'),'m'+id,'link')
 const plot=$('.plot')
 const pointsUI=plot.querySelectorAll(stage?'rect':'circle')
 const slider=document.createElement('input')
 slider.type='range';slider.min=0;slider.max=data.length-1;slider.value=slider.max
 slider.className='month';slider.setAttribute('aria-label','Inspect month')
 plot.insertAdjacentElement('afterend',slider)
 function inspect(j){
  slider.value=j
  pointsUI.forEach((point,k)=>point.classList.toggle('chosen',k===j))
  const text=months[j]+' · '+data[j]
  slider.setAttribute('aria-valuetext',text)
  $('#reading').textContent=text
 }
 slider.oninput=()=>inspect(+slider.value)
 function inspectPointer(e){
  const box=plot.getBoundingClientRect()
  const j=Math.round(((e.clientX-box.left)/box.width*656-36)/600*(data.length-1))
  inspect(Math.max(0,Math.min(data.length-1,j)))
 }
 plot.onpointermove=e=>{if(e.pointerType==='mouse')inspectPointer(e)}
 plot.onclick=inspectPointer
 inspect(data.length-1)
 const select=$('.display select')
 select.selectedIndex=Number(half)
 select.onchange=()=>{half=!!select.selectedIndex;chart(stage);$('.display select').focus()}
 }
 document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{
 document.querySelectorAll('[data-stage]').forEach(other=>other.setAttribute('aria-pressed',other===b))
 chart(+b.dataset.stage)
 })
 chart(0)
}
