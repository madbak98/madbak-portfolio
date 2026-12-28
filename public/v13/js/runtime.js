/* MADBAK V13.1 studio runtime. Booted by the Next.js client after markup mounts. */
(function () {
  if (window.__MB_V13_BOOTED) return;
  window.__MB_V13_BOOTED = true;

  const intervals = [];
  const timeouts = [];
  const rafs = [];
  const origSetInterval = window.setInterval.bind(window);
  const origSetTimeout = window.setTimeout.bind(window);
  const origRaf = window.requestAnimationFrame.bind(window);
  const origAdd = EventTarget.prototype.addEventListener;
  const abort = new AbortController();

  window.setInterval = function (fn, ms, ...rest) {
    const id = origSetInterval(fn, ms, ...rest);
    intervals.push(id);
    return id;
  };
  window.setTimeout = function (fn, ms, ...rest) {
    const id = origSetTimeout(fn, ms, ...rest);
    timeouts.push(id);
    return id;
  };
  window.requestAnimationFrame = function (fn) {
    const id = origRaf(fn);
    rafs.push(id);
    return id;
  };
  EventTarget.prototype.addEventListener = function (type, listener, options) {
    if (listener && typeof listener === "object" && "handleEvent" in listener) {
      const opts = typeof options === "boolean" ? { capture: options } : { ...(options || {}) };
      if (!opts.signal) opts.signal = abort.signal;
      return origAdd.call(this, type, listener, opts);
    }
    const opts = typeof options === "boolean" ? { capture: options } : { ...(options || {}) };
    if (!opts.signal) opts.signal = abort.signal;
    return origAdd.call(this, type, listener, opts);
  };

  window.__MB_V13_CLEANUP = function () {
    abort.abort();
    intervals.forEach((id) => origSetInterval && clearInterval(id));
    timeouts.forEach((id) => clearTimeout(id));
    rafs.forEach((id) => cancelAnimationFrame(id));
    EventTarget.prototype.addEventListener = origAdd;
    window.setInterval = origSetInterval;
    window.setTimeout = origSetTimeout;
    window.requestAnimationFrame = origRaf;
    window.onscroll = null;
    window.__MB_V13_BOOTED = false;
  };

  try {
    if (!document.querySelector(".grain") || !document.getElementById("landing")) {
      window.__MB_V13_BOOTED = false;
      return;
    }

const $=s=>document.querySelector(s)
requestAnimationFrame(()=>{
 const g=$('.grain').getContext('2d'),noise=g.createImageData(600,500)
 for(let i=0;i<noise.data.length;i+=4){noise.data.fill(Math.random()*255,i,i+3);noise.data[i+3]=255}g.putImageData(noise,0,0)
})
function clock(){$('time').textContent='GLOBAL / UTC  /  '+new Date().toLocaleTimeString('en-GB',{timeZone:'UTC'})}clock();setInterval(clock,1000)
const projects=[['SIGMA','Sigma','WEB DESIGN + DEVELOPMENT','https://sigmaa.pro','#case2'],['OTHER SIDE','Siavash Mahmoudi','INTERACTIVE ART GALLERY','https://siavashmahmoudi.art','#case0'],['HQ','Ashkan Nobakht','VIRTUAL OFFICE / IN DEVELOPMENT','','#case1']],buttons=[...document.querySelectorAll('.works .row button')],reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
buttons.forEach((b,i)=>b.onclick=()=>scrollTo(0,$('#work').offsetTop+i*($('#work').offsetHeight-$('.works').offsetHeight)/3+2))
let prev=-1
const face=$('.face');let mood=0,last=0
function change(n){face.dataset.mood=mood=n;const next=face.children[n];const show=()=>{if(mood!==n)return;for(let i=0;i<4;i++)face.children[i].hidden=i!==n};if(next&&!next.complete){next.loading='eager';const ready=next.decode?next.decode():Promise.resolve();ready.then(show).catch(show)}else show()}
const bubble=$('#hello'),word=$('#hello em')
let timer
function greet(){
 clearTimeout(timer)
 let i=0,phrase='Welcome to my studio.',beats=[110,85,135,100,170,270,95,110,160,110,155,120,170,240,130,100]
 function speak(){
 let active=!reduce&&!document.hidden&&mood===0&&scrollY<innerHeight*.16&&!$('#landing').hidden&&i<beats.length
 face.children[3].hidden=!active||i%2===1
 bubble.classList.toggle('speaking',active&&i%2===0)
 word.textContent=active?phrase.slice(0,Math.ceil((i+1)*phrase.length/beats.length)):phrase
 if(active)timer=setTimeout(speak,beats[i++])
 }
 speak()
}
change(0);face.onclick=()=>{change((mood+1)%3);bubble.hidden=mood!==0;if(!mood)greet()}
const warmFaces=()=>{for(let i=1;i<4;i++){const img=face.children[i];if(!img)continue;img.loading='eager';if(img.decode)img.decode().catch(()=>{})}}
if('requestIdleCallback' in window)requestIdleCallback(warmFaces,{timeout:2500});else setTimeout(warmFaces,900)
const shots=['/v13/assets/2cae9abb4052c381.webp','/v13/assets/eff366bce5fdd9d8.webp','/v13/assets/b1d73bcd0fdc053e.webp','/v13/assets/11bc441eb3eaad79.webp','/v13/assets/d8f6f5501feddc27.webp','/v13/assets/089c6a1cc6d230e3.webp','/v13/assets/1e73ea2ad90d203d.webp','/v13/assets/bcaa4f7237a8bec2.webp','/v13/assets/d7c486db31cf1783.webp']
const poster=$('#poster')
let slide=0
function showShot(n){
 slide=n%3
 const shot=$('#poster .shot')
 shot.src=shots[prev*3+slide]
 shot.alt=projects[prev][1]+' — view '+(slide+1)
 $('#frameCount').textContent='VIEW 0'+(slide+1)+' / 03   →'
 if(!reduce&&shot.animate)shot.animate([{opacity:.45,transform:'scale(1.02)'},{opacity:1,transform:'none'}],{duration:270})
}
poster.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();showShot(slide+1)}}

let startX=null,mode=0
poster.onpointerdown=e=>{startX=e.clientX;poster.setPointerCapture(e.pointerId)}
poster.onpointercancel=()=>startX=null
poster.onpointerup=e=>{if(startX===null)return;let dx=e.clientX-startX;startX=null;if(Math.abs(dx)<9)showShot(slide+1);else if(Math.abs(dx)>45)buttons[Math.max(0,Math.min(2,prev+(dx<0?1:-1)))].click()}
for(let el of [poster,face,...document.querySelectorAll('.mbDisk')]){
 el.addEventListener('pointermove',e=>{
 if(reduce||e.pointerType==='touch')return
 let b=el.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5
 el.style.rotate=(-y)+' '+x+' 0.01 '+Math.hypot(x,y)*7+'deg'
 el.style.translate=x*12+'px '+y*9+'px'
 })
 el.addEventListener('pointerleave',()=>{el.style.rotate='none';el.style.translate='none'})
}
const layers=[...document.querySelectorAll('#about h2,main h2,#contact>a:first-of-type')]
function camera(){
 if(reduce)return
 layers.forEach((el,i)=>{
 if(!el.offsetWidth)return
 const d=Math.max(-1,Math.min(1,(el.offsetTop+el.offsetHeight/2-scrollY-innerHeight/2)/innerHeight))
 el.style.translate=((i%2?-1:1)*d*2)+'vw '+(d*3)+'vh'
 el.style.scale=1-.065*Math.abs(d)
 })
}
function render(){
camera()
if($('#landing').hidden)return
let h=$('.pin').offsetHeight,t=reduce?0:Math.min(1,scrollY/h/.6)
let stage=Math.min(3,Math.floor(t*4));if(stage!==last){last=stage;change([0,1,2,1][stage]);bubble.hidden=stage!==0;if(!stage)greet()}
bubble.style.opacity=Math.max(0,1-t*5)
face.style.transform='scale('+(1+t*.75)+')';$('.copy').style.opacity=1-t;$('.copy').style.marginLeft=-t*25+'vw'
let work=$('#work'),nearWork=scrollY+innerHeight*1.35>work.offsetTop
if(nearWork){
let f=Math.max(0,Math.min(2.999,3*(scrollY-work.offsetTop)/(work.offsetHeight-$('.works').offsetHeight))),k=Math.floor(f),p=projects[k]
if(k!==prev){prev=k;showShot(0);$('.details strong').textContent=p[1];$('.details span').textContent=p[2];$('.details a').href=p[4];buttons.forEach((b,i)=>b.className=i===k?'on':'')}
if(!reduce){let z=Math.sin((f-k)*Math.PI);poster.style.transform='scale('+(0.96+z*.04)+') rotateY('+Math.sin(f*2*Math.PI)*3+'deg)'}
}
}
function hydrateShots(scope){
 (scope||document).querySelectorAll('[data-shot]').forEach(img=>{if(img.dataset&&!img.getAttribute('src'))img.src=shots[+img.dataset.shot]})
}
const grid=$('#grid')
function paint(e){
let w=grid.width=grid.clientWidth,h=grid.height=grid.clientHeight,pen=grid.getContext('2d')
let x=e?.offsetX??w*.51,y=e?.offsetY??h*.52
for(let i=10;i<w;i+=19)for(let j=10;j<h;j+=19){
let dx=i-x,dy=j-y,d=Math.hypot(dx,dy),q=Math.max(0,1-d/160),f=1+q*q*(mode===0?6:mode===1?-.95:0),twist=mode===2?q*2.6:0
pen.fillStyle=q>.6?'#ffb399':q>.25?'#ff9eb4':q?'#c2a5ed':'#7fa9ed'
pen.fillRect(x+(dx*Math.cos(twist)-dy*Math.sin(twist))*f,y+(dy*Math.cos(twist)+dx*Math.sin(twist))*f,4+9*q,4+9*q)
}}
grid.onpointermove=grid.onpointerdown=paint
const modes=[...document.querySelectorAll('#modes button')]
modes.forEach((b,i)=>b.onclick=()=>{mode=i;syncCode();modes.forEach(x=>x.setAttribute('aria-pressed',x===b));paint()})

const form=$('#briefForm')
const osRoot=$('#brief')
const osServiceInputs=[...form.querySelectorAll('input[name=service]')]
const osSelected=()=>osServiceInputs.filter(i=>i.checked).map(i=>i.value)
const osChat=$('#speech11')
$('#avatar11').src=face.children[1].src
function osUpdate(){
 const services=osSelected(),budget=form.elements.budget.value,timeline=form.elements.timeline.value
 $('#os-summary-service').textContent=services.join(' / ')||'Not selected'
 $('#os-summary-budget').textContent=budget||"Let's discuss"
 $('#os-summary-timeline').textContent=timeline||'Flexible'
 $('#os-service-error').hidden=services.length>0||$('#os-service-error').hidden
 if(services.length===0)osChat.textContent="Hey! Pick the services you're interested in, then tell me a little about your idea."
 else if(!form.elements.idea.value.trim())osChat.textContent=services.length>1?"Nice combination. Tell me how these services fit into your project.": "Got it! What's the idea, who's it for, and what should it achieve?"
 else if(!form.elements.client.value.trim()||!form.elements.email.value.trim())osChat.textContent="That’s a good start. Leave your contact details so I can get back to you."
 else osChat.textContent="Looks good. Review your request, then send it over when you're ready."
}
function osSetStatus(review=false){
 $('#os-state').textContent=review?'REVIEW':'DRAFT'
 $('#os-draft-status').textContent=review?'Ready to send / not sent':'Draft / not sent'
}
function osEdit(focus=false){
 $('#review').hidden=true;form.hidden=false;osSetStatus(false);osUpdate()
 if(focus)form.querySelector('input[name=service]').focus({preventScroll:true})
}
form.addEventListener('input',osUpdate)
form.addEventListener('change',osUpdate)
function osPreselect(n){
 osEdit(false)
 if(n>=1&&n<=3){osServiceInputs[n-1].checked=true;osUpdate()}
}
window.addEventListener('message',event=>{
 const f=document.getElementById('madbak-services-frame')
 if(!f||event.source!==f.contentWindow||!event.data)return
 if(event.data.type==='madbak-services-height'){
  const h=Number(event.data.height);if(Number.isFinite(h)&&h>0&&h<12000)f.style.height=Math.ceil(h)+'px'
 }
 if(event.data.type==='madbak-project-brief'){
  osPreselect(Number(event.data.service)||0)
  location.hash='brief';osRoot.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'})
 }
})
document.querySelectorAll('[data-service]').forEach(b=>b.onclick=()=>osPreselect(+b.dataset.service))
$('#edit11').onclick=()=>osEdit(true)
form.onsubmit=e=>{
 e.preventDefault()
 const services=osSelected()
 if(!services.length){$('#os-service-error').hidden=false;osServiceInputs[0].focus();return}
 const {client,email,idea,budget,timeline}=form.elements
 for(const f of [idea,client,email]){if(!f.value.trim()){f.value='';f.reportValidity();return}}
 const note=['Hi Babak,',idea.value.trim(),'Project: '+services.join(', ')+'\nBudget: '+(budget.value||'To discuss')+'\nTimeline: '+(timeline.value||'Flexible'),client.value.trim()+'\n'+email.value.trim()].join('\n\n')
 $('#letter').textContent=note
 $('#mail').href='mailto:madbak98@gmail.com?subject='+encodeURIComponent(services.join(', ')+' / '+client.value.trim())+'&body='+encodeURIComponent(note)
 $('#copyBrief').textContent='Copy request'
 form.hidden=true;$('#review').hidden=false;osSetStatus(true)
 osChat.textContent="Your brief is ready. Open the draft in your email app or copy the text — nothing is sent automatically."
 $('#os-review-title').focus({preventScroll:true});$('#os-project').scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest'})
}
osUpdate()
async function copyText(value,button,source){
 try{await navigator.clipboard.writeText(value);button.textContent='Copied ✓'}catch{let r=document.createRange();r.selectNodeContents(source);getSelection().removeAllRanges();getSelection().addRange(r);button.textContent='Selected — copy manually'}
}
$('#copyBrief').onclick=e=>copyText($('#letter').textContent,e.currentTarget,$('#letter'))

const replies=["I’m Babak. MADBAK means The Mad One Is Back.","I design identities and code playful websites.","I sketch the idea, build a demo and test it on a phone.","Have a project in mind? Press A to tell me about it."]
let code='const mode=0;\n'+paint.toString()+'\nconst grid=document.querySelector("#grid");\ngrid.onpointermove=grid.onpointerdown=paint;paint()'
function syncCode(){const js=code.replace('const mode=0;', 'const mode='+mode+';');$('#source').textContent=js;$('#download').href='data:text/javascript;charset=utf-8,'+encodeURIComponent(js)}
syncCode()

$('#search').oninput=e=>{
 let count=0;document.querySelectorAll('#lab .line').forEach(x=>{x.hidden=!x.textContent.toLowerCase().includes(e.target.value.toLowerCase().trim());if(!x.hidden)count++})
 document.querySelectorAll('#lab h4').forEach(h=>{let a=h.nextElementSibling;h.hidden=true;while(a&&a.matches('.line')){if(!a.hidden)h.hidden=false;a=a.nextElementSibling}})
 $('#count').textContent=count+' results'
}
document.querySelectorAll('.study').forEach(el=>el.onpointermove=e=>{if(!reduce)el.style.setProperty('--drag',((e.clientX-el.getBoundingClientRect().left)/el.clientWidth-.5)*60+'deg')})
const routes=['journal','lab','works','case0','case1','case2','case3','case4','case5']
history.scrollRestoration='manual'
const positions=new Map()
let entry=history.state?.mbKey||'start',serial=0
if(!history.state?.mbKey)history.replaceState({mbKey:entry},'')
function remember(){
 const w=$('#work'),span=w.offsetHeight-$('.works').offsetHeight
 const ratio=span>0?(scrollY-w.offsetTop)/span:-1
 positions.set(entry,{y:scrollY,ratio,slide})
}
function route(saved){
 const hash=location.hash.slice(1),sub=routes.includes(hash)
 for(const id of [...routes,'landing'])$('#'+id).hidden=id!==(sub?hash:'landing')
 const el=document.getElementById(hash)
 let y=saved?.y??(sub||!el?0:el.getBoundingClientRect().top+scrollY)
 if(saved&&saved.ratio>=0&&saved.ratio<=1){
   y=$('#work').offsetTop+saved.ratio*($('#work').offsetHeight-$('.works').offsetHeight)
 }
 window.scrollTo({top:y,left:0,behavior:'instant'})
 if(hash==='lab')paint()
 if(hash==='works'||hash.startsWith('case'))hydrateShots(document.getElementById(hash))
 render()
 if(saved&&saved.ratio>=0&&saved.ratio<=1&&slide!==saved.slide)showShot(saved.slide)
 if(!sub&&scrollY===0){change(0);bubble.hidden=false;greet()}
 if(sub){const title=el.querySelector('h2');if(title){title.tabIndex=-1;title.focus({preventScroll:true})}}
 window.dispatchEvent(new Event('mbroute'))
}
function navigate(hash){
 if(hash!==location.hash){
  remember()
  const next='view'+(++serial)
  history.pushState({mbKey:next},'',hash)
  entry=next
 }
 route()
}
document.addEventListener('click',e=>{
 const link=e.target.closest('a[href^="#"]')
 if(!link||e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||!document.getElementById(link.hash.slice(1)))return
 e.preventDefault()
 navigate(link.hash)
})
window.addEventListener('popstate',e=>{
 remember()
 entry=e.state?.mbKey||'view'+(++serial)
 if(!e.state?.mbKey)history.replaceState({mbKey:entry},'')
 route(positions.get(entry))
})
let scrollTick=false
onscroll=()=>{
 if(scrollTick)return
 scrollTick=true
 requestAnimationFrame(()=>{scrollTick=false;render()})
}
onresize=()=>{render();if(grid.clientWidth)paint()}
route()
const device=$('.console'),lcd=$('.lcd'),portrait=$('.lcd img')
const touchConsole98=matchMedia('(max-width: 1024px), (any-pointer: coarse) and (max-width: 1600px)')
const cross98=device.querySelector('.cross')
const controls98=['up','left','right','down','a98','b98','select98','start98','power']
let channel=0,powerOn=true,reading=false,classic=false
const topics=['WHO AM I?','WHAT I DO','MY PROCESS','HIRE ME']
const portraitSources98=[0,1,2].map(i=>face.children[i].src)
let shownPortrait98=-1,screenFlash98=null
const entries98=topics.map((_,i)=>$('#entry'+i))
const channel98=$('#channel'),hand98=$('#handUI'),reply98=$('#reply'),hint98=$('#hint')
function text98(el,value){if(el.textContent!==value)el.textContent=value}
function screen98(){
 device.classList.toggle('reading',reading);device.classList.toggle('off',!powerOn)
 device.classList.toggle('classic',classic)
 $('#power').setAttribute('aria-pressed',String(powerOn))
 $('#select98').setAttribute('aria-pressed',String(classic))
 text98(channel98,(reading?topics[channel]:'MADBAK OS')+'    0'+(channel+1)+'/04')
 const portraitIndex=[1,0,2,1][channel]
 if((!touchConsole98.matches||(!reading&&powerOn))&&shownPortrait98!==portraitIndex){
  shownPortrait98=portraitIndex;portrait.src=portraitSources98[portraitIndex]
 }
 hand98.hidden=reading
 for(let i=0;i<4;i++)entries98[i].classList.toggle('picked',i===channel)
 reply98.hidden=!reading
 text98(reply98,reading?replies[channel]:topics[channel])
 text98(hint98,reading?(channel===3?'A BRIEF   B MENU':'A NEXT   B MENU'):'↕︎ MOVE   A OPEN')
 // Avoid changing opacity/compositing of the complete LCD on touch hardware.
 if(screenFlash98){screenFlash98.cancel();screenFlash98=null}
 if(!touchConsole98.matches&&!reduce&&powerOn&&lcd.animate)screenFlash98=lcd.animate([{opacity:.4},{opacity:1}],{duration:130})
}
function press98(id){
 if(id==='power'){powerOn=!powerOn;reading=false;channel=0}
 else if(!powerOn){if(id!=='start98')return;powerOn=true;reading=true}
 else if(id==='select98')classic=!classic
 else if(id==='start98'){channel=0;reading=true}
 else if(id==='b98'){if(reading)reading=false;else channel=(channel+3)%4}
 else if(id==='a98'){if(!reading)reading=true;else if(channel===3){navigate('#brief');return}else channel++}
 else if(['left','up','right','down'].includes(id))channel=(channel+(['left','up'].includes(id)?3:1))%4
 else return
 screen98()
}
const mapping={arrowup:'up',arrowdown:'down',arrowleft:'left',arrowright:'right',a:'a98',b:'b98',s:'select98',enter:'start98',p:'power'}
const direction98=new Set(['up','left','right','down'])
const flashTimers98=new Map()
let held98=null, switch98=null, suppressPowerClick98=false
function clearPress98(key){
 if(!key)return
 const timer=flashTimers98.get(key);if(timer){clearTimeout(timer);flashTimers98.delete(key)}
 key.classList.remove('pushed')
 if(cross98.dataset.pressed===key.id)delete cross98.dataset.pressed
}
function showPress98(key){
 // One visible pressed direction at a time, without relying on :active on mobile.
 if(direction98.has(key.id)){
  const old=cross98.dataset.pressed
  if(old&&old!==key.id)clearPress98(document.getElementById(old))
  cross98.dataset.pressed=key.id
 }
 const prev=flashTimers98.get(key);if(prev){clearTimeout(prev);flashTimers98.delete(key)}
 key.classList.add('pushed')
}
function release98(e){
 if(!held98||held98.pointer!==e.pointerId)return
 clearPress98(held98.key);held98=null
}
for(const id of controls98){
 const key=$('#'+id)
 key.addEventListener('pointerdown',e=>{
  if(e.button!==0||e.isPrimary===false)return
  if(held98)clearPress98(held98.key)
  held98={pointer:e.pointerId,key};showPress98(key)
  if(id==='power'){
   suppressPowerClick98=false;switch98={pointer:e.pointerId,x:e.clientX}
   try{key.setPointerCapture(e.pointerId)}catch{}
  }
 },{passive:true})
 key.addEventListener('pointerup',e=>{
  if(id==='power'&&switch98&&switch98.pointer===e.pointerId){
   const dx=e.clientX-switch98.x;switch98=null
   if(Math.abs(dx)>7){
    suppressPowerClick98=true
    const desired=dx>0;if(desired!==powerOn)press98('power')
   }
  }
  release98(e)
 },{passive:true})
 key.addEventListener('pointercancel',e=>{if(id==='power')switch98=null;release98(e)},{passive:true})
 key.addEventListener('lostpointercapture',e=>{if(id==='power')switch98=null;release98(e)},{passive:true})
 // Native click is the single activation path for taps, mice and keyboard.
 key.onclick=e=>{
  if(id==='power'&&suppressPowerClick98&&e.detail!==0){suppressPowerClick98=false;return}
  showPress98(key)
  flashTimers98.set(key,setTimeout(()=>{if(!held98||held98.key!==key)clearPress98(key)},135))
  press98(id)
 }
}
window.addEventListener('pointerup',release98,{passive:true})
window.addEventListener('pointercancel',release98,{passive:true})
function resetPress98(){
 if(held98){clearPress98(held98.key);held98=null}
 switch98=null;suppressPowerClick98=false
 controls98.forEach(id=>clearPress98($('#'+id)))
}
window.addEventListener('blur',resetPress98)
document.addEventListener('visibilitychange',()=>{if(document.hidden)resetPress98()})
device.onkeydown=e=>{
 let id=mapping[e.key.toLowerCase()]
 if(!id||e.altKey||e.ctrlKey||e.metaKey||(e.key==='Enter'&&e.target!==device))return
 e.preventDefault();if(!e.repeat)$('#'+id).click()
}
screen98()
function positionScene(){
 if($('#landing').hidden||touchConsole98.matches||reduce)return
 // Legacy yaw only used by the desktop styling.
 device.style.setProperty('--yaw',Math.max(-22,Math.min(18,($('#about').getBoundingClientRect().top/innerHeight)*-32-7))+'deg')
}
addEventListener('scroll',positionScene,{passive:true});addEventListener('resize',positionScene);positionScene()
const postcard=$('#post')
let flipped=false
postcard.onclick=()=>{flipped=!flipped;postcard.setAttribute('aria-pressed',flipped);postcard.setAttribute('aria-label',flipped?'Show studio setup':'Read postcard')}
$('#copyEmail').onclick=e=>copyText('madbak98@gmail.com',e.currentTarget,$('#address'))
new IntersectionObserver(entries=>postcard.classList.toggle('typing',entries[0].isIntersecting),{threshold:.15}).observe(postcard);

const bootDesk98=async()=>{
const root=document.getElementById('desk98'); if(!root||root.dataset.booted)return; root.dataset.booted='1'
const scene=root.firstElementChild,mat=document.getElementById('mat98'),status=document.getElementById('status98'),reset=document.getElementById('reset98'),led=document.getElementById('led98'),rail=document.getElementById('rail98')
const mobile=matchMedia('(max-width:700px) and (orientation:portrait)'),quiet=matchMedia('(prefers-reduced-motion:reduce)').matches
let W,H,X,Y,S,held,busy=false,current=null,frame=0,leave=false
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v)),rad=Math.PI/180
const disks=[...rail.children].map((el,i)=>({el,i,name:i?'MADLAB':'WORKS',a:i?9:-8.5}))
const images=['/v13/assets/be2a19ded09f8f7f.webp','/v13/assets/a7210cb1ad25ea73.webp'].map(src=>{let pic=new Image;pic.src=src;return pic})
await Promise.all(images.map(pic=>pic.decode()))
const [plate12,pic]=images
const art12=new Image()
art12.src="/v13/assets/d624ac00633e2ca9.webp"
await art12.decode()
const bg=document.createElement('canvas')
bg.width=1672;bg.height=941
const desk12=bg.getContext('2d')
desk12.drawImage(plate12,0,0)
desk12.save()
for(let j=0;j<18;j++){
desk12.save()
desk12.globalAlpha=1/(18-j)
desk12.beginPath()
desk12.moveTo(3+j*1.3,495+j*3);desk12.lineTo(338-j*3,495+j*3);desk12.lineTo(338-j*3,757+j*.34);desk12.lineTo(3+j*1.3,835-j*.45);desk12.closePath();desk12.clip()
desk12.drawImage(plate12,0,205,344,342,0,495,344,342)
desk12.restore()
}
desk12.restore()
desk12.save()
desk12.translate(156,668);desk12.rotate(-.19)
desk12.shadowColor='#050412bb';desk12.shadowOffsetY=6;desk12.shadowBlur=7
desk12.imageSmoothingQuality='high';desk12.drawImage(art12,-123,-122,246,246)
desk12.restore()
function printLabel(p,i){
 const cv=document.createElement('canvas');cv.width=1200;cv.height=630
 const g=cv.getContext('2d'),accent=i?'#ff9da9':'#b8aaff'
 g.fillStyle='#0c0b15';g.fillRect(0,0,1200,630)
 g.save();g.beginPath();g.rect(0,0,1200,323);g.clip()
 if(!i){
 g.imageSmoothingEnabled=false
 const h=document.querySelector('.face img')
 g.drawImage(h,h.naturalWidth*.186,h.naturalHeight*.331,h.naturalWidth*.62,h.naturalHeight*.124,0,0,1200,323);if(typeof i!=="undefined"&&i===1){const ml=new Image();ml.onload=()=>{const sw=ml.naturalWidth,sh=ml.naturalHeight,tr=1200/323;let cw=sw,ch=sw/tr;if(ch>sh){ch=sh;cw=sh*tr;}const sx=(sw-cw)/2,sy=Math.max(0,(sh-ch)*0.12);g.clearRect(0,0,1200,323);g.drawImage(ml,sx,sy,cw,ch,0,0,1200,323);if(typeof render==="function")render();};ml.src="/v13/assets/71c265f9367b6f73.webp";}
 }else{
 const r=g.createLinearGradient(0,0,1200,310);r.addColorStop(0,'#6d1449');r.addColorStop(.4,'#f44d77');r.addColorStop(1,'#ffae90');g.fillStyle=r;g.fillRect(0,0,1200,323)
 for(let k=-1;k<=3;k++){
 g.save();g.translate(115+k*385,158);g.rotate(-.62)
 const path=new Path2D();path.ellipse(0,0,235,112,0,0,Math.PI*2)
 for(let j=0;j<104;j++){
 const v=g.createLinearGradient(-220,-150,220,150)
 ;['#271839','#ffd6cf','#fff','#584d87','#130827','#fcc6eb','#fff','#1e1334','#e7698a','#311337','#fff'].forEach((color,n)=>v.addColorStop(n/10,color))
 g.strokeStyle=v;g.lineWidth=110-j;g.stroke(path)
 g.translate(-.18,-.36)
 if(j%6===0){g.strokeStyle='rgba(17,3,43,'+(.14*Math.pow(Math.cos(j*.052),4))+')';g.stroke(path)}
 }
 g.restore()
 }
 }
 g.restore()
 g.fillStyle=accent;g.fillRect(0,320,1200,7)
 g.fillStyle='#fff5e9';g.font='900 257px Arial';g.letterSpacing='-17px'
 const title=i?'MADLAB':'WORKS'
 g.save();g.translate(41,548);g.scale(905/g.measureText(title).width,1);g.fillText(title,0,0);g.lineWidth=7;g.strokeStyle=g.fillStyle;g.strokeText(title,0,0);g.restore()
 g.strokeStyle=accent;g.lineWidth=27;g.stroke(new Path2D('M999 526L1134 391M1010 391H1134V515'))
 g.font='bold 33px monospace';g.letterSpacing='3px';g.fillStyle=accent
 g.fillText(i?'02   /   EXPERIMENTS':'01   /   PROJECT ARCHIVE',51,602)
 g.save();g.fillStyle=accent;g.font='bold 24px Arial';g.letterSpacing='0px';g.textAlign='right';g.fillText('MADBAK®︎',1157,584);g.restore()
 const light=g.createLinearGradient(0,0,1200,630);light.addColorStop(0,'#ffffff18');light.addColorStop(.55,'#ffffff04');light.addColorStop(1,'#22072020');g.fillStyle=light;g.fillRect(0,0,1200,630)
 const [a,b,c,d]=i?[[1035,554],[1435,629],[1403,839],[995,755]]:[[418,595],[802,541],[851,737],[459,802]]
 const lerp=(a,b,t)=>a.map((v,k)=>v+(b[k]-v)*t)
 p.save()
 const path=new Path2D()
 for(const [k,pt] of [a,b,c,d].entries()){let pts=[a,b,c,d],u=lerp(pt,pts[(k+3)%4],.022),v=lerp(pt,pts[(k+1)%4],.022);if(!k)path.moveTo(...u);else path.lineTo(...u);path.quadraticCurveTo(...pt,...v)}
 path.closePath();p.clip(path)
 for(let j=0;j<630;j+=3){
 const l=lerp(a,d,j/630),r=lerp(b,c,j/630)
 p.save();p.transform((r[0]-l[0])/1200,(r[1]-l[1])/1200,(d[0]-a[0])/630,(d[1]-a[1])/630,...l)
 p.drawImage(cv,0,j,1200,Math.min(8,630-j),0,0,1200,8);p.restore()
 }
 p.restore();p.strokeStyle='#ffecd8ad';p.lineWidth=1.25;p.stroke(path)
}

await document.querySelector(".face img").decode()
const source=document.querySelector('img.badge');await source.decode()
const seal=document.createElement('canvas');seal.width=source.naturalWidth;seal.height=source.naturalHeight
const sc=seal.getContext('2d',{willReadFrequently:true});sc.drawImage(source,0,0)
const pixels=sc.getImageData(0,0,seal.width,seal.height),rgba=pixels.data,stack=[0]
if(rgba[3])while(stack.length){
 const n=stack.pop()
 if(!rgba[n+3]||Math.max(rgba[n],rgba[n+1],rgba[n+2])>46)continue
 rgba[n+3]=0;stack.push(n-4,n+4,n-seal.width*4,n+seal.width*4)
}
sc.putImageData(pixels,0,0)
const uri=seal.toDataURL('image/webp',.95)
document.querySelectorAll('.mbSeal').forEach(el=>el.src=uri)
const cutouts=[
'M335 417 Q334 402 349 399 L389 394 L392 397 L397 393 L463 385 L464 382 L719 350 L721 352 L763 347 Q767 346 771 349 L800 366 Q804 369 805 376 L888 695 L899 741 Q903 762 886 767 L429 848 Q412 851 409 834 L336 437 Q333 430 335 417 Z',
'M1038 376 Q1041 362 1054 364 L1091 369 L1093 372 L1097 370 L1147 379 L1149 377 L1426 421 L1427 425 L1432 426 L1434 424 L1490 433 Q1496 434 1500 440 L1518 460 Q1523 465 1521 476 L1453 873 Q1450 889 1435 886 L1389 877 L1166 833 L957 793 Q943 790 945 774 L946 763 L1006 506 Z'
]
for(const d of disks){
 const i=d.i,c=d.el.firstElementChild;c.width=1120;c.height=1060
 const p=c.getContext('2d');p.scale(2,2);p.translate(280,265);p.rotate(-d.a*rad);p.translate(i?-1233:-617,i?-625:-597)
 p.clip(new Path2D(cutouts[i]));p.drawImage(pic,0,0)
 printLabel(p,i); if(!i){p.beginPath();p.moveTo(779,757);p.lineTo(846,746);p.lineTo(858,793);p.lineTo(787,811);p.clip();p.drawImage(pic,70,-13)}
 d.el.ondragstart=()=>false
}
function message(){status.textContent=mobile.matches?'Drag to the slot or tap a disk.':'Drag a disk to the drive or click to open.'}
function paint(d,x=d.x,y=d.y,a=d.a,s=S,sy=s,tilt=0){
 d.el.style.transform='translate('+((x/516-.5)*100)+'%,'+((y/492-.5)*100)+'%) perspective(100vw) rotate('+a+'deg) rotateX('+tilt+'deg) scale('+s+','+sy+')'
}
function layout(){
 const m=mobile.matches
 W=m?900:1672;H=m?1370:941;X=m?450:939;Y=m?534:253;S=m?.745:1
 mat.width=W;mat.height=H;const ctx=mat.getContext('2d')
 if(m){
 ctx.drawImage(bg,340,390,920,525,0,0,W,H)
 ctx.save();ctx.beginPath();ctx.rect(0,281,851,910);ctx.clip();ctx.drawImage(bg,-489,281);ctx.restore()
 let f=ctx.createLinearGradient(0,274,0,325);f.addColorStop(0,'#1b192e');f.addColorStop(1,'#1b192e00')
 ctx.fillStyle=f;ctx.fillRect(0,0,W,325)
 ctx.save()
 ctx.beginPath();ctx.moveTo(58,1306);ctx.lineTo(212,1271);ctx.lineTo(212,1366);ctx.lineTo(58,1366);ctx.closePath();ctx.clip()
ctx.drawImage(bg,0,540,330,400,20,1134,190,230);ctx.restore()
ctx.save();ctx.translate(111,1202);ctx.rotate(-.19);ctx.shadowBlur=6;ctx.shadowColor='#050412bb';ctx.shadowOffsetY=4;ctx.drawImage(art12,-70,-70,140,140);ctx.restore()
 }else ctx.drawImage(bg,0,0)
 ctx.save();if(m)ctx.translate(-489,281)
 ctx.drawImage(bg,750,102,167,31,750,132,167,31);
 ctx.fillStyle='#29252b';ctx.font='bold 16px Arial';ctx.textAlign='left';ctx.fillText('MADBAK®︎',765,126);ctx.restore()
 for(const [el,x,y] of [[led,X+240,Y-16],[reset,X+293,Y-2]]){el.style.left=x/W*100+'%';el.style.top=y/H*100+'%'}
 for(const d of disks){
 d.el.style.width=516/W*100+'%';d.el.style.height=492/H*100+'%'
 d.home=m?[d.i?661:239,d.i?958:913]:[d.i?1233:617,d.i?625:597]
 }
 restore()
}
function restore(){
 held=null;busy=false;cancelAnimationFrame(frame);root.classList.remove('boot98','near98');rail.style.clipPath=''
 for(const d of disks){[d.x,d.y]=d.home;d.vx=d.vy=0;d.el.classList.remove('up98');d.el.style.zIndex='';paint(d)}message()
}
function point(e){let b=scene.getBoundingClientRect();return [(e.clientX-b.left)*W/b.width,(e.clientY-b.top)*H/b.height]}
function move(d,x,y){
 const r=319*S
 d.x=clamp(x,r,W-r);d.y=clamp(y,Y+192*S,H-296*S)
 const o=disks[1-d.i],dx=o.x-d.x,dy=o.y-d.y,len=Math.hypot(dx,dy)||1
 if(len<484*S){
 let push=(484*S-len)/len
 o.x=clamp(o.x+dx*push,r,W-r);o.y=clamp(o.y+dy*push,Y+257*S,H-296*S)
 paint(o)
 }
}
function settle(d){
 const other=disks[1-d.i],r=319*S
 let iterations=0
 function tick(){
 d.vx*=.85;d.vy*=.85
 move(d,d.x+d.vx,d.y+d.vy)
 d.y=Math.max(d.y,Y+260*S)
 if(d.x<=r||d.x>=W-r)d.vx*=-.45
 if(d.y<=Y+260*S||d.y>=H-296*S)d.vy*=-.45
 paint(d)
 if(++iterations<36&&Math.hypot(d.vx,d.vy)>.25)frame=requestAnimationFrame(tick)
 else if(Math.hypot(d.x-other.x,d.y-other.y)<425*S)restore()
 }
 tick()
}
function transport(d,out=false){
 if(busy)return
 busy=true;cancelAnimationFrame(frame);current=d
 root.classList.remove('near98');root.classList.add('boot98')
 d.el.style.zIndex=5;d.el.classList.remove('up98')
 rail.style.clipPath="none"
 const start=performance.now(),x=d.x,y=d.y,other=disks[1-d.i],ox=other.x,oy=other.y
 status.textContent=(out?'EJECTING ':'READING ')+d.name+'...'
 function animate(now){
 let t=quiet?1:clamp((now-start)/(out?710:1030),0,1)
 const u=out?1-t:t
 let a=Math.min(1,u/.4),b=clamp((u-.4)/.43,0,1)
 a=1-(1-a)**3;b=b*b*(3-2*b)
 rail.style.clipPath="inset("+(a*Y/H*100)+"% 0 0)";const scale=S+(.775-S)*a
 paint(d,x+(X-x)*a,y+(Y+173-y)*a-364*b,d.a*(1-a),scale,S+(.69-S)*a,-6*Math.sin(a*Math.PI))
 paint(other,ox+(other.home[0]-ox)*a,oy+(other.home[1]-oy)*a)
 if(t<1){frame=requestAnimationFrame(animate);return}
 if(out){current=null;restore();if(document.activeElement?.matches(":focus-visible"))d.el.focus({preventScroll:true})}
 else{leave=true;busy=false;navigate(d.el.hash)}
 }
 frame=requestAnimationFrame(animate)
}
for(const d of disks){
 let suppress=0
 d.el.onpointerdown=e=>{
 if(held||busy||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return; e.preventDefault()
 cancelAnimationFrame(frame);d.el.setPointerCapture(e.pointerId)
 const [x,y]=point(e);held={d,id:e.pointerId,x,y,dx:x-d.x,dy:y-d.y,drag:false,near:false}
 d.el.classList.add('up98');d.el.style.zIndex=4;d.vx=d.vy=0;paint(d,d.x,d.y,d.a,S*1.035)
 }
 d.el.onpointermove=e=>{
 if(busy)return
 const [x,y]=point(e)
 if(!held){if(!quiet&&e.pointerType==='mouse')paint(d,d.x,d.y,d.a+clamp((x-d.x)/85,-3,3),S*1.025,S*1.025,clamp((d.y-y)/32,-6,6));return}
 if(held.id!==e.pointerId||held.d!==d)return
 if(Math.hypot(x-held.x,y-held.y)>8)held.drag=true
 if(!held.drag)return
 const px=d.x,py=d.y
 move(d,x-held.dx,y-held.dy)
 d.vx=clamp(d.x-px,-20,20);d.vy=clamp(d.y-py,-20,20)
 held.near=(Math.abs(d.x-X)<231&&d.y<Y+292*S)||(Math.abs(x-X)<232&&Math.abs(y-Y)<108)
 root.classList.toggle('near98',held.near)
 status.textContent=held.near?'Release to open '+d.name+'.':'Move '+d.name+' to the slot.'
 paint(d,d.x,d.y,held.near?0:d.a+d.vx*.24,S*1.03,S*1.03,-4)
 }
 d.el.onpointerleave=()=>{if(!busy&&!held)paint(d)}
 d.el.onpointerup=e=>{
 if(!held||held.id!==e.pointerId||held.d!==d)return
 const h=held;held=null;d.el.classList.remove('up98');d.el.style.zIndex=''
 suppress=performance.now()+450
 if(!h.drag||h.near)transport(d)
 else{root.classList.remove('near98');message();if(quiet)d.vx=d.vy=0;settle(d)}
 }
 d.el.onpointercancel=()=>{if(held?.d===d)restore()}
 d.el.onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();if(!e.detail||performance.now()>suppress)transport(d)}
}
reset.onclick=()=>{if(!busy){current=null;restore();status.textContent='Ready. Pick a disk.'}}
addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.querySelector('#landing').hidden){current=null;restore()}})
addEventListener('mbroute',()=>{
 if(leave){leave=false;restore();return}
 if(current&&!document.querySelector('#landing').hidden&&(location.hash==='#desk98'||(root.getBoundingClientRect().top<innerHeight&&root.getBoundingClientRect().bottom>0))){const d=current;restore();transport(d,true)}
 else if(!document.querySelector('#landing').hidden||busy||held){restore();current=null}
})
mobile.addEventListener('change',layout);layout()
}
;(() => {
  const root = document.getElementById('desk98');
  if (!root) return;
  const start = () => { bootDesk98(); };
  if (location.hash === '#about' || location.hash === '#services' || location.hash === '#brief' || location.hash === '#contact') {
    start();
    return;
  }
  if (!('IntersectionObserver' in window)) {
    start();
    return;
  }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      io.disconnect();
      start();
    }
  }, { rootMargin: '140% 0px' });
  io.observe(root);
})();


(() => {
  // Move SIGMA link/row to the top of #works
  const works = document.querySelector("#works");
  if (works) {
    const items = [...works.querySelectorAll("a.line, .line")];
    const sigmaItem = items.find(el => el.textContent.toUpperCase().includes("SIGMA"));
    if (sigmaItem && sigmaItem.parentElement) {
      const firstItem = items[0];
      if (firstItem && firstItem !== sigmaItem) {
        sigmaItem.parentElement.insertBefore(sigmaItem, firstItem);
      }
    }
  }

})();;

;(()=>{
const rig=document.querySelector('.rig129'),body=rig.firstElementChild,device=body.querySelector('.console')
let dx=0,dy=0,orientationFrame=0
function syncDepth129(){
 const existing=[...body.querySelectorAll('.slice129')]
 if(touchConsole98.matches){existing.forEach(el=>el.remove());return}
 if(existing.length)return
 const layers=document.createDocumentFragment()
 for(let i=42;i>=1;i--){
  const side=document.createElement('i')
  side.className='slice129'+(i===42?' rear':i===17||i===18?' seam':'')
  side.style.setProperty('--z',-i+'px');side.setAttribute('aria-hidden','true')
  layers.appendChild(side)
 }
 body.insertBefore(layers,device)
}
function orient(){
 orientationFrame=0
 if(touchConsole98.matches||reduce||document.hidden)return
 const r=rig.getBoundingClientRect()
 if(r.bottom<0||r.top>innerHeight)return
 const s=Math.max(-1,Math.min(1,((r.top+r.bottom)/2-innerHeight+innerHeight*.5)/innerHeight*1.6))
 body.style.setProperty('--turn',(-18-10*s+dx*7)+'deg')
 body.style.setProperty('--pitch',(10+s*4-dy*5)+'deg')
 body.style.setProperty('--glint',(50+dx*40-s*28)+'%')
}
function requestOrient(){if(touchConsole98.matches||reduce||orientationFrame)return;orientationFrame=requestAnimationFrame(orient)}
function onConsoleMode129(){syncDepth129();dx=dy=0;if(touchConsole98.matches){if(orientationFrame)cancelAnimationFrame(orientationFrame);orientationFrame=0}else requestOrient()}
if(touchConsole98.addEventListener)touchConsole98.addEventListener('change',onConsoleMode129)
else if(touchConsole98.addListener)touchConsole98.addListener(onConsoleMode129)
rig.addEventListener('pointermove',e=>{
 if(touchConsole98.matches||e.pointerType!=='mouse'||e.buttons)return
 const rect=rig.getBoundingClientRect()
 if(!rect.width||!rect.height)return
 dx=(e.clientX-rect.left)/rect.width*2-1;dy=(e.clientY-rect.top)/rect.height*2-1;requestOrient()
})
rig.onpointerleave=()=>{dx=dy=0;requestOrient()}
addEventListener('scroll',requestOrient,{passive:true});addEventListener('resize',requestOrient);addEventListener('mbroute',requestOrient)
onConsoleMode129()
const bubble=document.querySelector('.bubble129'),panel=bubble.closest('.works')
bubble.addEventListener('pointermove',e=>{
 if(!reduce){const r=bubble.getBoundingClientRect();bubble.style.setProperty('--shine',100*(e.clientX-r.left)/r.width+'%')}
})
const all=[...bubble.querySelectorAll('.decal129')]
all.forEach((b,i)=>{
 let grip=null,x=0,y=0,ignore=false
 const place=(u,v)=>{x=u;y=v;b.style.setProperty('--mx',x+'px');b.style.setProperty('--my',y+'px')}
 b.onpointerdown=e=>{
  if(e.button||grip)return
  ignore=false
  const r=b.getBoundingClientRect(),p=panel.getBoundingClientRect()
  grip={id:e.pointerId,u:e.clientX,v:e.clientY,x,y,left:p.left-r.left,right:p.right-r.right,top:p.top-r.top,bottom:p.bottom-r.bottom}
  b.setPointerCapture(e.pointerId);b.classList.add('grabbed')
 }
 b.onpointermove=e=>{
  if(!grip||grip.id!==e.pointerId)return
  let u=e.clientX-grip.u,v=e.clientY-grip.v
  if(!ignore&&Math.hypot(u,v)<6)return
  ignore=true
  place(grip.x+Math.max(grip.left,Math.min(grip.right,u)),grip.y+Math.max(grip.top,Math.min(grip.bottom,v)))
 }
 b.onlostpointercapture=b.onpointercancel=b.onpointerup=()=>{grip=null;b.classList.remove('grabbed')}
 b.onclick=e=>{
  if(ignore&&e.detail){ignore=false;return}
  if(i===2)showShot(slide+1)
  if(i===3)buttons[(prev+1)%3].click()
  if(reduce){if(i<2||i>3)b.firstElementChild.style.rotate=b.firstElementChild.style.rotate?'':'35deg';return}
  b.firstElementChild.animate([{transform:'scale(1)'},{transform:'scale(1.16) rotate('+(i===1||i===9?240:i%2?-25:18)+'deg)'},{transform:'scale(1) rotate('+(i===1||i===9?360:0)+'deg)'}],{duration:520,easing:'ease-out'})
  for(let n=0;n<10;n++){
   let dot=document.createElement('span'),a=n*Math.PI/5
   dot.className='spark129';dot.style.background=['#fff','#fff6ac','#ffa5b0'][n%3];b.append(dot)
   dot.animate([{transform:'scale(.3)'},{opacity:1,offset:.45},{transform:'translate('+Math.cos(a)*600+'%,'+Math.sin(a)*600+'%) scale(.05)',opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>dot.remove()
  }
 }
 const reset=()=>{place(0,0);ignore=false}
 b.ondblclick=reset;addEventListener('resize',reset);b.onkeydown=e=>{if(e.key==='Escape')reset()}
})
})();

;(()=>{
const frame=document.querySelector('.bubble129'),stage=frame.closest('.works')
const stickers=[...frame.querySelectorAll('.decal129')]
const seed=Math.floor(Math.random()*4294967296)
let last=''
function scatter(){
 const box=frame.getBoundingClientRect(),view=stage.getBoundingClientRect()
 const w=box.width,h=box.height
 if(!w||!stickers[0].offsetWidth){last='';return}
 const bottom=stage.querySelector('.details').getBoundingClientRect().top-box.top
 const key=[w,h,view.width,view.height,Math.round(bottom)].join('/')
 if(key===last)return
 last=key
 let state=seed
 function rand(){state=(Math.imul(1664525,state)+1013904223)>>>0;return state/4294967296}
 const between=(a,b)=>a+(b-a)*rand()
 const L=view.left-box.left+12,R=view.right-box.left-12,T=view.top-box.top+10,B=bottom-9
 const keep=[...stage.querySelectorAll('.row:not(.details) a,.row:not(.details) button')].map(el=>{
 const r=el.getBoundingClientRect()
 return [r.left-box.left-14,r.top-box.top-10,r.right-box.left+14,r.bottom-box.top+10]
 })
 const portrait=view.width<view.height && view.width<=980,unit=portrait?w*1.46:Math.min(w,view.height*1.1)
 const group=stickers.map((el,i)=>({el,d:unit*between(.76,1.17)*([.132,.118,.104,.135][i] || (portrait ? .073 : .090)),a:between(-39,39)})).sort((a,b)=>b.d-a.d)
 const placed=[]
 let first=rand()<.5?0:1
 for(const [index,item] of group.entries()){
 let d=item.d
 item.el.style.visibility="hidden"
 const zone=portrait?(index%2?3:2):index===0?first:index===1?1-first:index===2?2:index===5&&B-h>unit*.085?3:-1
 for(let n=0;n<2000;n++){
 if(n&&n%200===0)d*=.9
 const r=d/2,side=zone>=0&&n<80?zone:portrait?(rand()<.5?2:3):Math.floor(rand()*2.55)
 let x=between(L+r,R-r),y=between(T+r,B-r)
 if(side===0)x=between(L+r,-.39*r)
 if(side===1)x=between(w+.39*r,R-r)
 if(side===2)y=between(T+r,-.42*r)
 if(side===3)y=between(h+.42*r,B-r)
 if(x-r<L||x+r>R||y-r<T||y+r>B)continue
 if(x>-.34*r&&x<w+.34*r&&y>-.34*r&&y<h+.34*r)continue
 if(keep.some(([l,t,u,v])=>x+r>l&&x-r<u&&y+r>t&&y-r<v))continue
 if(placed.some(p=>Math.hypot(p.x-x,p.y-y)<(p.r+r)*1.04))continue
 placed.push({x,y,r})
 const s=item.el.style
 s.setProperty('--size',d+'px');s.setProperty('--angle',item.a+'deg')
 s.left=(x-r)+'px';s.top=(y-r)+'px';s.right='auto';s.bottom='auto';s.visibility='visible'
 break
 }
 }
}
new ResizeObserver(scatter).observe(frame)
addEventListener('resize',scatter);addEventListener('mbroute',scatter)
document.fonts.ready.then(scatter);scatter()
})();


(() => {
  const f = document.getElementById("journal-frame");
  function load() {
    if (!f) return;
    if (location.hash === "#journal" && !f.getAttribute("src")) {
      f.setAttribute("src", f.getAttribute("data-src") || "/v13/journal/index.html");
    }
  }
  window.addEventListener("mbroute", load);
  load();
  const prefetch = () => {
    if (document.querySelector('link[data-mb-journal]')) return;
    const link = document.createElement("link");
    link.rel = "prefetch";
    link.href = "/v13/journal/index.html";
    link.dataset.mbJournal = "1";
    document.head.appendChild(link);
  };
  const arm = () => {
    if ("requestIdleCallback" in window) requestIdleCallback(prefetch, { timeout: 4000 });
    else setTimeout(prefetch, 1800);
  };
  if (document.readyState === "complete") arm();
  else window.addEventListener("load", arm, { once: true });
})();

(() => {
  const root = document.querySelector(".mb-v13");
  const work = document.getElementById("work");
  const enable = () => {
    if (!root || root.classList.contains("mb-decals-ready")) return;
    root.classList.add("mb-decals-ready");
  };
  if (!work || !("IntersectionObserver" in window)) enable();
  else {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        io.disconnect();
        enable();
      }
    }, { rootMargin: "35% 0px" });
    io.observe(work);
  }
})();

(() => {
  const frame = document.getElementById("madbak-services-frame");
  const section = document.getElementById("services");
  let loaded = false;
  function load() {
    if (!frame || loaded) return;
    loaded = true;
    frame.setAttribute("src", frame.getAttribute("data-src") || "/v13/services/index.html");
  }
  function maybeHash() {
    if (location.hash === "#services") load();
  }
  window.addEventListener("mbroute", maybeHash);
  maybeHash();
  if (section && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) {
        io.disconnect();
        load();
      }
    }, { rootMargin: "140% 0px" });
    io.observe(section);
  } else {
    load();
  }
})();
  } catch (err) {
    console.error("[madbak-v13] runtime error", err);
  }
})();
