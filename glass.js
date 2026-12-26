/* Aave-style selection lens. Refract a separate highlight layer, keeping text sharp. */
(() => {
  const current = document.querySelector('a[aria-current]')?.closest('details')
  const track = current?.parentElement
  if (!track) return
  track.dataset.lens = ''
  const lens = document.createElement('span')
  lens.className = 'lens'
  lens.setAttribute('aria-hidden','true')
  lens.innerHTML = '<i style="filter:url(#refraction)"></i>'
  track.append(lens)
  document.body.insertAdjacentHTML('beforeend','<svg width="0" height="0" style="position:absolute" aria-hidden="true"><filter id="refraction" x="0" y="0" width="100%" height="100%"><feImage result="map" width="100%" height="100%" preserveAspectRatio="none"/><feDisplacementMap in="SourceGraphic" in2="map" scale="14" xChannelSelector="R" yChannelSelector="G"/></filter></svg>')
  let size
  function move() {
    const target = track.querySelector('details[open]') || current
    const w = target.offsetWidth, h = target.offsetHeight
    if (!w || !h) return
    Object.assign(lens.style,{left:target.offsetLeft+'px',top:target.offsetTop+'px',width:w+'px',height:h+'px'})
    if(size===w+'x'+h) return
    size=w+'x'+h
    const canvas=document.createElement('canvas')
    canvas.width=w
    canvas.height=h
    const ctx=canvas.getContext('2d'), map=ctx.createImageData(w,h)
    // Surface normal of a capsule with a rounded bevel along its perimeter.
    for(let y=0;y<h;y++) for(let x=0;x<w;x++){
      const dx=x-Math.max(h/2,Math.min(w-h/2,x)),dy=y-h/2
      const r=Math.hypot(dx,dy),d=Math.max(0,h/2-r)
      const bend=110*Math.pow(Math.max(0,1-d/10),2)/(r||1)
      map.data.set([128-dx*bend,128-dy*bend,128,255],4*(y*w+x))
    }
    ctx.putImageData(map,0,0)
    document.querySelector('#refraction feImage').setAttribute('href',canvas.toDataURL())
  }
  new ResizeObserver(move).observe(track)
  new MutationObserver(move).observe(track,{subtree:true,attributes:true,attributeFilter:['open']})
  move()
})()
