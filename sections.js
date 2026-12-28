{
 const volume=document.querySelector('#volume')
 if(volume){
  const minutes=document.querySelector('#minutes'),hours=document.querySelector('#hours')
  function recalculate(){
   const total=volume.valueAsNumber*minutes.valueAsNumber/60
   const valid=volume.validity.valid&&minutes.validity.valid&&Number.isFinite(total)
   hours.textContent=valid?total.toLocaleString('en',{maximumFractionDigits:2})+' hours per month':'Enter nonnegative values and a whole case count.'
  }
  volume.oninput=minutes.oninput=recalculate
  recalculate()
 }
}
{
 const filter=document.querySelector('#workflow')
 if(filter){
  function updateModules(){
   const group=filter.selectedIndex-1
   const first=group<0?0:core[group]
   const last=group<0?modules.length:core[group+1]
   document.querySelector('#moduleList').innerHTML=modules.slice(first,last).map((name,i)=>row(icon(moduleIcons[first+i])+name,'m'+(first+i))).join('')
  }
  filter.onchange=updateModules
  updateModules()
 }
}
