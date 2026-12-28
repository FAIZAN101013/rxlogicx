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
