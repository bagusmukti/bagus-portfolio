import { useEffect, useRef } from 'react'

// Draw on a small integer grid so the landscape stays crisp at every viewport size.
function landscape(c: CanvasRenderingContext2D, w:number, h:number, night:boolean) {
  let seed = 934
  function rand() {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0
    return seed / 4294967296
  }
  function box(x:number,y:number,width:number,height:number,color:string) {
    c.fillStyle=color
    c.fillRect(Math.round(x),Math.round(y),Math.round(width),Math.round(height))
  }
  function line(x:number,y:number,u:number,v:number,color:string,size=1) {
    const n=Math.max(1,Math.ceil(Math.max(Math.abs(u-x),Math.abs(v-y))))
    for(let i=0;i<=n;i++) box(x+(u-x)*i/n,y+(v-y)*i/n,size,size,color)
  }
  function oval(x:number,y:number,r:number,s:number,color:string) {
    for(let j=-s;j<=s;j++) {
      const a=Math.round(r*Math.sqrt(1-(j/s)**2))
      box(x-a,y+j,2*a+1,1,color)
    }
  }
  function fade(y:number,end:number,colors:string[]) {
    const g=c.createLinearGradient(0,y,0,end)
    colors.forEach((a,i)=>g.addColorStop(i/(colors.length-1),a))
    c.fillStyle=g
    c.fillRect(0,y,w,end-y)
  }
  const small=w/h<1.13
  const lake=Math.round(h*(small?.755:.705))
  const sx=Math.round(w*(small?.26:.585)), sy=lake-(small?41:56)
  const ink=night?'#11122c':'#301b26', shade=night?'#20204a':'#603038'
  const amber=night?'#c37051':'#fa993a'
  fade(0,lake,night?['#10112f','#303066','#794979','#ee8e79']:['#ffd29c','#ffe1ad','#ffc17a','#ff8653'])
  if(night) for(let i=0;i<w*.64;i++){
    const x=rand()*w,y=rand()*lake*.8
    if(x<w*(small?.89:.51)&&y>h*.14&&y<h*.56)continue
    box(x,y,1,1,'#ffe5cb99')
    if(i%18===0){box(x-1,y,3,1,'#ffeabb');box(x,y-1,1,3,'#ffeabb')}
  }
  const glow=c.createRadialGradient(sx,sy,14,sx,sy,86)
  glow.addColorStop(0,night?'#fff5c436':'#fff194aa')
  glow.addColorStop(1,'#ffca8000')
  c.fillStyle=glow;c.fillRect(0,0,w,lake)
  oval(sx,sy,small?13:21,small?13:21,night?'#fff3cf':'#fff9c7')
  if(night) {oval(sx+5,sy-6,3,3,'#f1d9ba');oval(sx-6,sy+6,2,2,'#f1d9ba')}
  for(let i=0;i<38;i++){
    const x=rand()*w,y=rand()*lake*.78+lake*.15
    if(x<w*.49 && y<lake*.77) continue
    const a=rand()*36+8
    const cloud=night?'#9d709149':'#fff3c37a'
    for(let j=0;j<8;j++) box(x+rand()*a,y-j*1.4,a*(1-j/9),1+rand()*3,cloud)
    box(x-9,y+3,a*.8,1,cloud)
  }

  function pine(x:number,y:number,t:number,color:string,lit?:string){
    box(x-t/68,y-t,Math.max(1,t/32),t,color)
    for(let j=2;j<t*.91;j+=1+Math.floor(t/54)){
      const r=(j*.206+1)*(.48+rand()*.58+.22*Math.sin(j*.42))
      for(const side of [-1,1]){
        const a=r*(.55+rand()*.53)
        line(x,y-t+j,x+side*a,y-t+j+a*.41,color,Math.ceil(t/48))
        if(lit&&rand()<.5) line(x+side*a,y-t+j+a*.41,x+side*a*.56,y-t+j+a*.19,lit)
      }
    }
  }
  const hills=night?['#795174','#513b67','#392e58','#272248']:['#eb9061','#cc6950','#a64d43','#753540']
  hills.forEach((color,k)=>{
    let noise=0
    for(let x=0;x<w;x++){
      noise=noise*.93+(rand()-.5)*2.5
      const d=Math.abs(x-sx)/w
      const a= (small?.65:1)*(11+(3-k)*7+Math.min(d,.32)*78 + Math.sin(x*.046+k*3)*8+Math.sin(x*.12)*3+noise)
      const rise=small?1:Math.min(1,.39+Math.max(0,x/w-.38)*3)
      const y=lake-Math.max(1,a*rise*(k===3?.42:1))
      box(x,y,1,lake-y+1,color)
      if(k>1&&rand()<.6)pine(x,y+1,rand()*7+2,color)
    }
  })
  fade(lake,h,night?['#ad6981','#54406e','#2b254e']:['#ffbd75','#e58256','#984045'])
  for(let i=0;i<w*1.3;i++){
    const y=rand()*(h-lake)
    box(rand()*w,lake+y,rand()*12+1,1,rand()<.5?'#ffe2aa55':'#46264b33')
    if(i%4===0)box(sx+(rand()-.5)*(13+y*.64)-6,lake+y,rand()*14+2,1,night?'#fff6cc87':'#fff5b1ce')
  }
  const base=Math.round(h*(small?.826:.795))
  const house=Math.round(w*(small?.692:.795))
  for(let i=0;i<45;i++){
    const x=w-rand()*(w-house+53)
    pine(x,base, ((x-house+80)*.64+rand()*67)*(small?.62:1),shade,night?'#453252':'#9f4940')
  }
  // Timber siding, glazed windows and overlapping roof tiles.
  c.save();c.translate(house,base)
  const dark=night?'#25203c':'#50262a', wood=night?'#493050':'#9f4730'
  box(-42,-40,88,41,ink)
  box(-40,-39,48,38,wood);box(11,-39,32,38,dark)
  for(let j=1;j<13;j++){
    box(-40,-j*3,47,1,dark);box(11,-j*3,32,1,ink)
    box(-39,-j*3+1,rand()*24,1,night?'#593451':'#cb6236')
  }
  for(let j=0;j<27;j++)box(-41+j,-39-j,51-j*2,1,j%3?wood:dark)
  box(22,-72,10,24,ink);box(23,-70,4,19,wood);box(20,-74,14,4,ink)
  for(let j=0;j<34;j++){
    box(-17+j,-71+j,40,1,ink)
    if(j<30)box(-16+j,-70+j,35,1,j%5===0?dark:ink)
    if(j%5===0)for(let k=0;k<5;k++)box(-16+j+k*7,-70+j,rand()*5,1,wood)
    line(-17-j,-71+j,-13-j,-71+j,ink,3)
    box(-17-j,-72+j,2,1,amber)
  }
  line(-16,-68,12,-39,ink,4);line(-16,-69,13,-40,amber)
  box(12,-39,44,4,ink)
  function windowPane(x:number,y:number,a:number,b:number){
    box(x-2,y-2,a+4,b+4,ink);box(x,y,a,b,'#ff982d')
    box(x,y+2,a,b-3,'#ffe98f');box(x+Math.floor(a/2),y,1,b,dark)
    box(x,y+Math.floor(b*.43),a,1,dark);box(x-3,y+b+1,a+6,2,dark)
  }
  windowPane(-21,-53,9,9);windowPane(-35,-28,14,14)
  windowPane(17,-28,18,14)
  box(-13,-30,15,31,ink);box(-11,-28,11,25,dark);windowPane(-9,-26,7,10)
  box(-3,-10,1,2,amber);box(-46,-3,95,5,ink)
  for(let j=0;j<3;j++)box(-17-j,j*2,23+j*2,2,j%2?dark:wood)
  for(let j=0;j<6;j++)box(6+j*8,-10,2,10,ink)
  box(5,-11,44,2,ink);box(5,-12,44,1,wood)
  c.restore()
  // A forested shoreline frames the open water.
  for(let x=0;x<w;x++){
    const d=(x-house)/w
    const y=Math.round(Math.min(base+Math.max(0,-d-.1)*h*.77,h*.88+x*.24)+Math.sin(x*.075)*1.5+rand()*2)
    box(x,y,1,h,ink)
    if(y<h*.96 && !(x>house-21 && x<house+8)){
      box(x,y-2,1,4,shade)
      for(let j=0;j<3;j++){
        const t=rand()**3*8
        line(x,y+rand()*5,x+rand()*5-2,y-t,rand()<.18?amber:shade)
      }
    }
  }
  for(const side of [1,-1])for(let i=0;i<14;i++){
    const x=rand()**2*w*.185
    if(side===-1&&w-x<house+50)continue
    const y=side===1?h*.94:base+8
    pine(side===1?x:w-x,y,(side===1? (small?.26:.37):(small?.36:.69))*h*(1-x/(w*.22))*(.42+rand()*.67),ink,shade)
  }
  // Path and small wildflowers.
  for(let j=0;j<h-base;j++){
    const x=house-6-j*.65+Math.sin(j*.15)*6
    box(x-10-j*.2,base+5+j,19+j*.5,1,shade)
    box(x-8+rand()*15,base+5+j,rand()*15,1,wood)
  }
  for(let i=0;i<170;i++){
    const x=rand()*w,y=h-rand()*h*.11
    if(rand()<.25)box(x,y,2,1,amber)
    line(x,y+1,x-1,y+4,shade)
  }
  return {x:house+27,y:base-76,sx,sy,shade,small}
}

export function World({night}:{night:boolean}) {
  const ref=useRef<HTMLCanvasElement>(null)
  useEffect(()=>{
    const target=ref.current!
    const ctx=target.getContext('2d')!
    const buffer=document.createElement('canvas')
    const still=buffer.getContext('2d')!
    const motion=matchMedia('(prefers-reduced-motion: reduce)')
    let timer:number
    function paint(){
      clearInterval(timer)
      const ratio=target.clientWidth/target.clientHeight
      const h=ratio<1.13?Math.max(350,Math.round(200/ratio)):Math.max(280,Math.round(470/ratio))
      const w=Math.round(h*ratio)
      target.width=buffer.width=w;target.height=buffer.height=h
      const chimney=landscape(still,w,h,night)
      let t=0
      function frame(){
        if(t>0 && (document.hidden||target.getBoundingClientRect().bottom<0))return
        ctx.drawImage(buffer,0,0)
        const {sx,sy,shade,small}=chimney
        if(night){
          // A short shooting star above the moon, with a fading pixel trail.
          const phase=t%92
          for(let i=0;i<10;i++){
            const step=phase-i
            if(step<0 || step>17)continue
            ctx.fillStyle='rgba(255,242,189,'+(1-i/10)+')'
            ctx.fillRect(sx+34-step*2,Math.round(h*.16)+step,2,1)
          }
        } else {
          const drift=Math.sin(t*.023)*(small?12:28)
          ctx.fillStyle=shade
          for(let i=0;i<6;i++){
            const x=Math.round(sx+(i-3)*7+drift)
            const y=Math.round(sy-34+Math.sin(i*.85)*5+Math.sin(t*.06+i*.5)*3)
            const wing=Math.round(Math.sin(t*.67+i)*1.6)
            ctx.fillRect(x,y,1,1)
            for(const side of [-1,1]){
              ctx.fillRect(x+side,y+Math.trunc(wing/2),1,1)
              ctx.fillRect(x+side*2,y+wing,1,1)
            }
          }
        }
        for(let i=0;i<12;i++){
          const j=(t+i*4)%48
          ctx.fillStyle='rgba(255,244,220,'+(.74-j/65)+')'
          ctx.fillRect(Math.round(chimney.x-j*.32+Math.sin(j*.26+t*.09)*3),chimney.y-j,4+Math.floor(j*.23),4)
        }
        for(let i=0;i<46;i++){
          ctx.fillStyle=i%2?'#ffe887':'#ffb53c'
          if(Math.sin(i*83+t*.15)>.48)ctx.fillRect(Math.round((i*131+t*.18)%w),Math.round(h*(.76+.17*Math.sin(i*64))+Math.sin(t*.06+i)*4),1,1)
        }
        t++
      }
      frame()
      if(!motion.matches)timer=window.setInterval(frame,120)
    }
    const observer=new ResizeObserver(paint)
    observer.observe(target)
    motion.addEventListener('change',paint)
    return ()=>{observer.disconnect();clearInterval(timer);motion.removeEventListener('change',paint)}
  },[night])
  return <canvas className="world" ref={ref} aria-hidden="true"/>
}
