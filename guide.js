const $ = id => document.getElementById(id)
const icons = {
  search:'M18 10.5a7.5 7.5 0 1 1-15 0 7.5 7.5 0 1 1 15 0M16 16l5 5',
  play:'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z',
  paths:'M4 19h3c6 0 4-14 10-14h4m-4-4 4 4-4 4M4 5h3l2 1m5 11q1 2 4 2h3m-4-4 4 4-4 4',
  list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
  grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
  close:'M6 6l12 12M6 18 18 6', menu:'M3 8h18M3 16h18', check:'M4 12l5 5L20 6',
  next:'M9 5l7 7-7 7', back:'M15 5l-7 7 7 7'
}
function icon(name,size=19){
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${name==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[name]}"/></svg>`
}
function read(key, fallback){
  try {return JSON.parse(localStorage.getItem(key)) ?? fallback} catch {return fallback}
}
function save(key,value){
  try {localStorage.setItem(key, value)} catch {$('summary').textContent='Storage unavailable. Progress lasts for this visit.'}
}
const all=chapters.flatMap(group=>group.items)
const byId=new Map(all.map(x=>[x.id,x]))
const old=read('omniverseWatched',[])
const imported=all.filter(x=>x.oldKey && Array.isArray(old) && old.includes(x.oldKey)).map(x=>x.id)
const collection=document.body.dataset.page
const marvel=collection==='index'
const reading=document.body.dataset.reading==='true'
const progressKey=marvel?'marvelProgress':collection+'Progress'
const saved=read(progressKey,imported)
const watched=new Set(Array.isArray(saved)?saved:imported)
const past=reading?'Read':'Watched'
const action=reading?'reading':'watching'
let list=read('marvelList',false)
let number=0
for(const group of chapters){
  for(const x of group.items){
    x.era=group.era
    x.chapter=group.chapter
    x.category ||= group.chapter
    if(x.era!=='Upcoming') x.number=++number
  }
}
const paths=[
  ['Agents of S.H.I.E.L.D.',64,68,69,70,71,72,78,79,80,86,87,90,95,96,167,110,111,171,112,172,173],
  ['Wanda & Agatha',79,87,111,112,127,133,151],
  ['VisionQuest',79,87,111,112,127,151,161],
  ['The Avengers',58,60,59,63,54,64,66,69,71,73,79,81,87,94,74,92,107,91,111,109,57,112,125,146,150,152,154,155,163],
  ['Captain America & the Winter Soldier',54,64,71,79,87,111,112,128,152,154],
  ['Doctor Strange',94,107,111,112,127,132,133],
  ['Black Panther & Ironheart',87,91,111,112,136,156,158],
  ['Ant-Man & the Wasp',81,87,111,109,112,125,143],
  ['Loki & the TVA',63,64,69,107,111,112,125,143,146,150],
  ['Spider-Man',36,37,38,39,40,87,92,111,112,131,113,116,132,190],
  ['Thor',63,64,69,79,107,111,112,139],
  ['Hulk & She-Hulk',60,64,79,107,111,112,137,152],
  ['Iron Man',58,59,64,66,79,87,92,111,112],
  ['Black Widow & Hawkeye',59,63,64,71,79,87,111,112,89,134,148,154],
  ['The Defenders & Daredevil',76,77,82,83,84,85,93,97,98,99,100,101,102,134,148,153,176,189],
  ['Fury & Secret Invasion',58,64,71,111,57,112,131,144,145],
  ['X-Men & Deadpool',43,44,45,42,41,46,47,52,48,51,53,49,50,125,146,150],
  ['Guardians of the Galaxy',73,74,75,166,111,112,139,141,142]
]
const aliases={58:'tony stark',59:'tony stark',66:'tony stark',60:'bruce banner',137:'jennifer walters bruce banner',92:'peter parker',131:'peter parker',132:'peter parker',190:'peter parker',114:'miles morales',119:'miles morales',76:'matt murdock',93:'frank castle',144:'nick fury',79:'wanda maximoff vision',87:'wanda maximoff vision',111:'wanda maximoff vision',112:'wanda maximoff vision',151:'wanda maximoff billy tommy',89:'natasha romanoff',134:'clint barton kate bishop yelena',135:'moonlight marc spector',127:'scarlet witch wanda maximoff',161:'white vision vision quest',154:'new avengers yelena bucky',128:'captain america sam wilson bucky',189:'frank castle',153:'matt murdock'}
const normalize=s=>s.toLowerCase().replaceAll('&','and').replace(/[^a-z0-9]/g,'')
const done=x=>watched.has(x.id)
const pad=n=>String(n).padStart(2,'0')
const category=$('category')
const choices=new Map([['',()=>true]])
function addChoice(label,fn){
  if(choices.has(label))return
  choices.set(label,fn)
  category.add(new Option(label,label))
}
category.add(new Option('All categories',''))
if(marvel){
  for(const era of ['Modern','Classics'])addChoice(era,x=>x.era===era)
  addChoice('Movies',x=>x.number&&/movie|film/i.test(x.type))
  addChoice('Series',x=>x.number&&/series|serial/i.test(x.type))
  addChoice('Animation',x=>x.number&&/animat/i.test(x.type))
  addChoice('Shorts & specials',x=>x.number&&/short|special/i.test(x.type))
}
for(const label of new Set(all.map(x=>x.category)))addChoice(label,x=>x.category===label)
const poster=x=>(marvel?'marvel-movies':collection)+'-poster/'+x.poster
function image(x){
  return x.poster?`<img loading="lazy" src="${poster(x)}" alt="">`:`<span class="cover">${x.title}</span>`
}
function card(x){
  const check=x.number?`<button class="check" data-watch="${x.id}" aria-pressed="${done(x)}" aria-label="${past} · ${x.title}">${icon('check',16)}</button>`:''
  return `<article><button class="card" data-id="${x.id}"><span class="art">${image(x)}${x.number?'<span class="number">'+pad(x.number)+'</span>':''}</span><span><strong>${x.title}</strong><span class="meta">${x.year} &nbsp;·&nbsp; ${x.type}</span></span></button>${check}</article>`
}
let queue=[],visible=[]
function reset(){
  category.selectedIndex=0
  $('search').value=''
  render()
}
function render(){
  const query=normalize($('search').value)
  const matches=choices.get(category.value)
  visible=all.filter(x=>matches(x)&&(!query||[x.title,x.world,x.chapter,String(x.year),marvel&&aliases[x.id]].some(s=>s&&normalize(s).includes(query))))
  queue=visible.filter(x=>x.number)
  const completed=queue.filter(done).length
  $('count').textContent=completed+' / '+queue.length+' '+past.toLowerCase()
  $('progress').style.setProperty('--done',completed/(queue.length||1)*100+'%')
  $('progress').style.display=queue.length?'':'none'
  $('start').hidden=!visible.length
  $('start').innerHTML=icon('play',17)+(!queue.length?'View titles':!completed?'Start '+action:completed===queue.length?(reading?'Read':'Watch')+' again':'Continue '+action)
  $('layout').innerHTML=icon(list?'grid':'list')
  $('layout').setAttribute('aria-label','Switch to '+(list?'grid':'list'))
  $('results').classList.toggle('list',list)
  const selected=new Set(visible)
  $('results').innerHTML=chapters.map(g=>{
    const entries=g.items.filter(x=>selected.has(x))
    if(!entries.length)return ''
    return `<section><div class="heading"><h2>${g.chapter}${g.name?'<span>'+g.name+'</span>':''}</h2><small>${entries.length} title${entries.length===1?'':'s'}</small></div><div class="grid">${entries.map(card).join('')}</div></section>`
  }).join('')
  $('summary').innerHTML=query||category.value?`${visible.length?visible.length+' results':'No matches'} <button class="reset">Show all</button>`:''
}
const panel=$('panel')
let historyStack=[]
function openPage(page){
  historyStack.push(page)
  show()
}
function row(id){
  const x=byId.get(id)
  return `<button data-id="${id}" class="link">${image(x)}<span>${x.title}<br><small>${x.year}${done(x)?' · '+past:''}</small></span>${icon('next',16)}</button>`
}
function show(){
  const page=historyStack.at(-1)
  let title,body
  if(page==='progress'){
    title='Your progress'
    const finished=queue.filter(done)
    body='<h2>'+$('count').textContent+'</h2><p class="note">Progress is saved on this browser.</p>'+finished.map(x=>row(x.id)).join('')
    const next=queue.find(x=>!done(x))
    if(next)body+='<h3>Up next</h3>'+row(next.id)
  }else if(page==='paths'){
    title='Storylines'
    body='<h2>Follow a storyline</h2><p class="note">Shortcuts through the complete Marvel order.</p>'+paths.map(([name],i)=>`<button class="link" data-path="${i}">${name}${icon('next')}</button>`).join('')
  }else if(page==='about'){
    title='How this order works'
    const description=marvel?'Start with the early serials or choose Modern for Iron Man. The main films follow Disney’s release guide, with TV episodes at crossover points and older film series before their multiverse appearances. Stay through the credits.':reading?(collection==='asoiaf-books'?'Read the main novels first, then the novellas, histories and companion books.':'Read collected stories and runs by their first publication year. Individual runs can overlap in time.'):(collection==='dc-movies'?'Each continuity has its own order. For the Arrowverse, follow each show by airdate and use the crossover cards for episode order.':'Watch the series in release order before the documentaries and special features.')
    body='<h2>'+title+'</h2><p>'+description+'</p><p>Numbers stay fixed when you select a category. Start and Next follow the visible order. Unnumbered entries are excluded from your progress.</p>'
  }else if(typeof page==='string'){
    const [name,...ids]=paths[Number(page)]
    title='Storylines'
    body='<h2>'+name+'</h2><p class="note">Follow these titles in order.</p>'+ids.map(row).join('')
  }else{
    const x=byId.get(page)
    title=x.chapter+(x.number?' · #'+pad(x.number):'')
    const route=historyStack[0]==='paths'?paths[historyStack[1]]:null
    const order=route?.includes(x.id)?route.slice(1).map(i=>byId.get(i)):queue.includes(x)?queue:all.filter(t=>t.number)
    const pos=order.indexOf(x)
    const next=x.number&&order[pos+1],prev=x.number&&order[pos-1]
    const related=all.filter(t=>t.previous.includes(x.id)&&t!==next)
    body=`<div class="row">${image(x)}<div><h2>${x.title}</h2><p class="note">${x.type} · ${x.year}<br>${x.world||x.chapter}</p></div></div>
      ${x.note?'<p>'+x.note+'</p>':''}
      ${x.number?`<button class="primary" data-watch="${x.id}">${icon('check')}${done(x)?past+' · Undo':'Mark as '+past.toLowerCase()}</button>`:''}
      ${next?'<h3>Up next</h3>'+row(next.id):''}
      ${prev?'<h3>Previous</h3>'+row(prev.id):''}
      ${x.previous.length?'<h3>Watch before</h3>'+x.previous.map(row).join(''):''}
      ${related.length?'<h3>Connected stories</h3>'+related.map(t=>row(t.id)).join(''):''}`
  }
  panel.setAttribute('aria-label',title)
  panel.innerHTML=`<div class="topline">${historyStack.length>1?'<button class="glass" id="back" aria-label="Back">'+icon('back')+'</button>':''}<small>${title}</small><button class="glass" id="close" aria-label="Close">${icon('close')}</button></div>`+body
  if(!panel.open)panel.showModal()
  $('close').focus()
  panel.scrollTop=0
  panel.append(dialogScroll.controls)
  dialogScroll.update()
}
panel.onclose=()=>historyStack=[]
document.addEventListener('click',e=>{
  const btn=e.target.closest('button')
  for(const item of document.querySelectorAll('details[open]')) if(!item.contains(e.target))item.open=false
  if(!e.target.closest('.universes')&&btn!==$('menu')) mobile(false)
  if(e.target===panel){
    const rect=panel.getBoundingClientRect()
    if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)panel.close()
  }
  if(!btn)return
  const {id,watch,path}=btn.dataset
  if(id)openPage(Number(id))
  if(path)openPage(path)
  if(watch){
    const key=Number(watch)
    if(watched.has(key))watched.delete(key)
    else watched.add(key)
    render()
    save(progressKey,JSON.stringify([...watched]))
    if(panel.open) { show(); panel.querySelector('[data-watch]')?.focus({preventScroll:true}) }
    else document.querySelector('[data-watch="'+key+'"]')?.focus({preventScroll:true})
  }
  if(btn.id==='back'){historyStack.pop();show()}
  if(btn.id==='close')panel.close()
  if(btn.classList.contains('reset'))reset()

})
function mobile(active){
  $('universes').classList.toggle('open',active)
  $('menu').setAttribute('aria-expanded',active)
}
$('menu').onclick=()=>mobile(!$('universes').classList.contains('open'))
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    mobile(false)
    document.querySelectorAll('details').forEach(d=>d.open=false)
  }
})
if(marvel){
  $('paths').insertAdjacentHTML('afterbegin',icon('paths'))
  $('paths').onclick=()=>openPage('paths')
}
$('about').onclick=()=>openPage('about')
$('progress').onclick=()=>openPage('progress')
$('start').onclick=()=>openPage((queue.find(x=>!done(x))||visible[0]).id)
$('layout').onclick=()=>{list=!list;save('marvelList',JSON.stringify(list));render()}
category.onchange=render
$('search').oninput=render
$('searchBox').insertAdjacentHTML('afterbegin',icon('search'))
$('menu').innerHTML=icon('menu')

// One animation at a time. Manual scrolling or opening another view takes over.
let scrollFrame
function stopScroll(){
  cancelAnimationFrame(scrollFrame)
}
for(const event of ['wheel','pointerdown','touchstart','keydown']){
  document.addEventListener(event,stopScroll,{capture:true,passive:true})
}
panel.addEventListener('close',stopScroll)

function scrollControls(surface){
  const page=surface===document.scrollingElement
  const controls=document.createElement('div')
  controls.className='scroll-controls'
  function jump(bottom){
    stopScroll()
    const from=surface.scrollTop
    const distance=bottom?surface.scrollHeight-surface.clientHeight-from:from
    const duration=matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 0 : Math.min(4200,850+Math.sqrt(distance)*23)
    const start=performance.now()
    function step(now){
      const t=duration?Math.min(1,Math.max(0,now-start)/duration):1
      const end=bottom?surface.scrollHeight-surface.clientHeight:0
      surface.scrollTop=from+(end-from)*t*t*(3-2*t)
      if(t<1)scrollFrame=requestAnimationFrame(step)
    }
    scrollFrame=requestAnimationFrame(step)
  }
  const [up,down]=['top','bottom'].map(edge=>{
    const button=document.createElement('button')
    button.className='glass'
    button.type='button'
    button.title='Go to '+edge
    button.setAttribute('aria-label',button.title)
    button.innerHTML=icon('next',21)
    button.onclick=()=>jump(edge==='bottom')
    controls.append(button)
    return button
  })
  function update(){
    const offset=surface.scrollTop
    up.hidden=offset<=1
    down.hidden=offset+surface.clientHeight>=surface.scrollHeight-1
  }
  const target=page?window:surface
  target.addEventListener('scroll',update,{passive:true})
  window.addEventListener('resize',update)
  new ResizeObserver(update).observe(page?document.body:surface)
  return {controls,update}
}
const pageScroll=scrollControls(document.scrollingElement)
const dialogScroll=scrollControls(panel)
document.body.append(pageScroll.controls)
document.querySelector('footer a').onclick=e=>{
  e.preventDefault()
  pageScroll.controls.firstElementChild.click()
}
render()
pageScroll.update()

