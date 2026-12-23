const $=q=>document.querySelector(q)
const menu=$('#menu'),nav=$('nav'),toggle=$('#toggle'),panel=$('#mega'),dialog=$('dialog')
function expand(open){panel.hidden=!open;toggle.setAttribute('aria-expanded',open)}
function mobile(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);expand(false)}
toggle.onclick=()=>expand(panel.hidden)
menu.onclick=()=>mobile(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!e.target.closest('nav,#menu'))mobile(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')mobile(false)})
matchMedia('(max-width:950px)').onchange=()=>mobile(false)
let index
const input=$('dialog input'),results=$('#results')
function search(){
 results.replaceChildren()
 const words=input.value.toLowerCase().trim().split(/\s+/)
 for(const item of index){
 if(!words.every(w=>JSON.stringify(item).toLowerCase().includes(w)))continue
 const a=document.createElement('a');a.className='result';a.href=item.url;a.textContent=item.title;results.append(a)
 }
 if(!results.children.length)results.textContent='Nessun risultato. Prova con un altro termine.'
}
$('#search').onclick=async()=>{
 dialog.showModal();input.focus()
 try{index??=await fetch('/search.json').then(r=>r.json());search();input.oninput=search}
 catch{results.textContent='Ricerca non disponibile. Riprova tra poco.'}
}
$('#close').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&& !dialog.getBoundingClientRect().containsPoint?.(e)) {
const b=dialog.getBoundingClientRect()
if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()
}}
const track=$('.track'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
if(track){
 const [prev,next]=$('#browse').children
 function update(){prev.disabled=track.scrollLeft<2;next.disabled=track.scrollLeft+track.clientWidth>=track.scrollWidth-2}
 function move(d){track.scrollBy({left:d*(track.children[1].offsetLeft-track.children[0].offsetLeft),behavior:reduce.matches?'instant':'smooth'})}
 prev.onclick=()=>move(-1);next.onclick=()=>move(1);track.onscroll=update;new ResizeObserver(update).observe(track)
}
if($('.hero')){
 const copy=$('#copy'),img=$('.cover'),link=copy.querySelector('a')
 const slides=[['cover',copy.querySelector('h1').innerHTML,copy.querySelector('p').textContent,'#servizi','Esplora i servizi'],['3','Spazi puliti,<br><em>ogni giorno.</em>','Pulizia e sanificazione per cliniche, uffici, alberghi, condomini e abitazioni private.','/pulizia-e-sanificazione/','Pulizia e igiene'],['4','Dagli impianti<br><em>al verde.</em>','Manutenzione di edifici, parchi e giardini per famiglie, aziende e strutture sanitarie.','/manutenzione-impianti-e-giardinaggio/','Manutenzione']]
 let idx=0
 function slide(d){
 idx=(idx+d+3)%3
 const [src,title,p,url,cta]=slides[idx]
 img.src='/'+src+'.webp';img.classList.toggle('alternate',!!idx)
 copy.querySelector('h1').innerHTML=title;copy.querySelector('p').textContent=p;link.href=url;link.firstChild.textContent=cta+' '
 $('.count span').textContent='0'+(idx+1);$('.count i').style.setProperty('--x',idx*100+'%')
 if(!reduce.matches)for(const el of [copy,img])el.animate([{opacity:.25},{opacity:1}],{duration:420})
 }
 $('#slides button').onclick=()=>slide(-1);$('#slides button:last-child').onclick=()=>slide(1)
 let start
 $('.hero').ontouchstart=e=>start=e.touches[0]
 $('.hero').ontouchend=e=>{const t=e.changedTouches[0],x=t.clientX-start.clientX;if(Math.abs(x)>Math.max(55,Math.abs(t.clientY)*2))slide(x<0?1:-1)}
}
const form=$('form')
if(form){
const status=form.querySelector('[role=status]'),button=form.querySelector('button')
form.oninput=()=>status.replaceChildren()
form.onsubmit=async e=>{
 e.preventDefault()
 const data=Object.fromEntries(new FormData(form))
 if(!data.nome.trim()||data.messaggio.trim().length<10){status.textContent='Inserisci il nome e almeno 10 caratteri nel messaggio.';return}
 button.disabled=true;status.textContent='Preparazione in corso…'
 try{
 const response=await fetch('/api/contact',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data),signal:AbortSignal.timeout(12000)})
 const result=await response.json()
 if(!response.ok||!result.sent)throw Error()
 form.reset();status.textContent='Grazie, richiesta inviata a DN1 Service.'
 }catch{
 const a=document.createElement('a')
 a.textContent='Apri la bozza email ↗'
 a.href='mailto:commerciale@dn1service.it?subject='+encodeURIComponent(data.tipo+' · '+data.servizio)+'&body='+encodeURIComponent([data.nome,data.email,data.telefono,'',data.messaggio].join('\n'))
 status.replaceChildren('Invio diretto non confermato. Puoi inviare la richiesta dal tuo programma di posta a commerciale@dn1service.it.',a)
 }finally{button.disabled=false}
}
}
document.querySelectorAll('#filters button').forEach((btn,i)=>btn.onclick=()=>{
 document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',b===btn))
 document.querySelectorAll('.story').forEach((a,j)=>a.hidden=!!i&&j===1)
})
