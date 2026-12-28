// Use V1's product data and dialogs with direct task links in this layout.
$('#tasks').innerHTML=core.slice(0,3).map((n,i)=>btn(
 icon(typeof moduleIcons==='undefined'?['clipboard-list','chart-column','activity'][i]:moduleIcons[n])+
 '<span>'+groups[i]+'</span><small>'+info[n]+'</small><b>'+modules[n]+icon('arrow-right')+'</b>', 'm'+n
)).join('')
const decision=$('#correct')
document.querySelectorAll('.equation > :not(:first-child)').forEach(el=>el.insertAdjacentHTML('beforebegin','<span aria-hidden="true">×</span>'))
let reviewed=false
// Only the original V4 still hides the decision behind a button.
if(decision)decision.onclick=()=>{
 reviewed=!reviewed
 $('#review').innerHTML=reviewed?'Corrected event date <strong>12 May</strong><small>14 May was the receipt date.</small>':'Suggested event date <strong>14 May</strong>'
 decision.innerHTML=(reviewed?'Review again':'Show reviewer’s decision')+icon('arrow-right')
}
document.querySelectorAll('i').forEach(i=>i.setAttribute('aria-hidden','true'))
