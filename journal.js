const features=[
 [9,'science','Scientist reviewing data beside a microscope','Which cases belong together?'],
 [0,'pipette','A laboratory worker using a pipette','Following up on a missing date'],
 [4,'report4','A printed safety report with a line chart','Preparing a periodic summary']]
let selected=0
function feature(i){
 selected=(i+features.length)%features.length
 const [id,img,alt,name]=features[selected]
 $('figure img').src=img+'.webp';$('figure img').alt=alt
 $('#position').textContent=(selected+1)+' / 3';$('#caption').textContent=name
 $('#feature').innerHTML='Explore '+modules[id]+icon('arrow-up-right')
 $('#feature').href=pageFor('m'+id)
}
$('#back').onclick=()=>feature(selected-1)
$('#next').onclick=()=>feature(selected+1)
feature(0)
$('#index').innerHTML=groups.map((g,i)=>'<details><summary>'+g+'</summary>'+modules.slice(core[i],core[i+1]).map((m,j)=>row(m,'m'+(core[i]+j))).join('')+'</details>').join('')
