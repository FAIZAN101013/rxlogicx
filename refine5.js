const chapters=[
 ['Complete the case','What information is missing?','The initial report describes an event but gives no date. The reviewer asks the reporter when it began.','The reporter confirms 12 May. The reviewer records it as the event date.',0],
 ['Prepare the report','Which period includes the event?','The team checks the 12 May event date against the dates covered by the monthly safety summary.','The team includes the case in the May summary and checks the entry against the source.',4],
 ['Review the signal','Does the pattern need another look?','A reviewer compares the case with similar reports flagged for assessment.','The reviewer records the reasons for further assessment. A signal alone does not establish a cause.',9]]
$('#chapters').innerHTML=chapters.map(([title],i)=>'<button data-part="'+i+'"><small>0'+(i+1)+'</small>'+title+icon('arrow-right')+'</button>').join('')
function draw(i){
 document.querySelectorAll('[data-part]').forEach((el,j)=>el.setAttribute('aria-pressed',i===j))
 const [title,question,context,decision,id]=chapters[i]
 $('#story').innerHTML='<div class="caseHead"><span>'+modules[id]+'</span><span>'+(i+1)+' / 3</span></div><h3>'+question+'</h3><p>'+context+'</p><blockquote><strong>Decision</strong>'+decision+'</blockquote>'+btn('Explore '+modules[id]+icon('arrow-up-right'),'m'+id,'explore')+'<button id="advance">'+(i===2?'Start again':'Next decision')+icon('arrow-right')+'</button>'
 $('#advance').onclick=()=>{draw((i+1)%3);$('#advance').focus({preventScroll:true})}
}
document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>draw(+b.dataset.part))
draw(0)
$('#domain').innerHTML=domains.map(x=>'<option>'+x+'</option>').join('')
$('#domain').onchange=()=>{const id=mapping[$('#domain').selectedIndex];$('#match').innerHTML='<p>'+info[id]+'</p>'+btn('Explore '+modules[id]+icon('arrow-up-right'),'m'+id,'explore')}
$('#domain').onchange()

