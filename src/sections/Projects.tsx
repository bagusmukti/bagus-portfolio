import { useRef, useState } from 'react'
import { FiArrowLeft, FiArrowRight, FiArrowUpRight } from 'react-icons/fi'
import { projects, featuredIds } from '../data'

type Item = typeof projects[number]
const featured = projects.filter(item => featuredIds.includes(item.id)).slice(0, 3)

function Cover({ item }: {item: Item}) {
  if(!item.images.length) return <div className="cover book-cover" aria-hidden="true">
    <svg viewBox="0 0 80 48" shapeRendering="crispEdges">
      <path fill="#ffcb63" d="M9 6h2v4h4v2h-4v4H9v-4H5v-2h4zm59 2h2v3h3v2h-3v3h-2v-3h-3v-2h3zM39 1h2v4h4v2h-4v4h-2V7h-4V5h4z"/>
      <path fill="#122932" d="M10 21h60v22H46v3H34v-3H10z"/>
      <path fill="#fac471" d="M12 21h56v20H44v2h-8v-2H12z"/>
      <path fill="#fff3cc" d="M15 16h12v2h7v2h5v20h-5v-2h-7v-2H15zm50 0H53v2h-7v2h-5v20h5v-2h7v-2h12z"/>
      {[0,1,2].map(i=><path key={i} fill="#c59358" transform={'translate(0 '+i*4+')'} d="M19 21h8v2h6v2h-6v-2h-8zm42 0h-8v2h-6v2h6v-2h8z"/>)}
    </svg>
    {item.title}
  </div>
  const cover = item.images[0]
  return <div className={'cover ' + item.id}>
    <img src={cover} alt="" loading="lazy"/>
  </div>
}

export function Work({archive=false}:{archive?:boolean}) {
  const [index,setIndex]=useState(0)
  const touch=useRef<{x:number,y:number}|null>(null)
  const move=(step:number)=>setIndex(i=>(i+step+featured.length)%featured.length)
  if (archive) return <section className="wrap section archive">
    <a href="#work" className="back"><FiArrowLeft/> Featured projects</a>
    <h1>All projects</h1>
    {projects.map(p=><a className="row" key={p.id} href={'#/work/'+p.id}>
      <Cover item={p}/><div><small>{p.year || (p.contribution?.current && 'Current')}</small><h3>{p.title}</h3><p>{p.summary}</p></div><FiArrowUpRight/>
    </a>)}
  </section>
  return <section className="section wrap" id="work">
    <div className="heading"><h2>Selected work</h2><a href="#/work">All projects <FiArrowUpRight/></a></div>
    <div className="carousel" role="region" aria-label="Selected work" aria-roledescription="carousel"
      onKeyDown={e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault()
          if ((e.target as HTMLElement).closest('.slide')) {
            e.currentTarget.querySelector<HTMLButtonElement>('.dot[aria-pressed=true]')?.focus()
          }
          move(e.key==='ArrowLeft'?-1:1)
        }
      }}>
      <div className="showcase"
        onTouchStart={e=>{
          const point=e.touches[0]
          touch.current=e.touches.length===1?{x:point.clientX,y:point.clientY}:null
        }}
        onTouchCancel={()=>{touch.current=null}}
        onTouchEnd={e=>{
          if(!touch.current)return
          const point=e.changedTouches[0]
          const dx=point.clientX-touch.current.x
          const dy=point.clientY-touch.current.y
          touch.current=null
          if(Math.abs(dx)>Math.max(45,Math.abs(dy)*1.4))move(dx<0?1:-1)
        }}>
        <div className="track" style={{transform:'translateX(-'+index*100+'%)'}}>
          {featured.map((item,i)=><div key={item.id} className="slide" inert={index!==i}
            role="group" aria-roledescription="slide" aria-label={i+1+' of '+featured.length}>
            <a href={'#/work/'+item.id} aria-label={'View '+item.title}><Cover item={item}/></a>
            <div className="notes">
              <small>{item.stack.join(' + ')}</small>
              <h3>{item.title}</h3><p>{item.summary}</p>
              <a className="pill" href={'#/work/'+item.id}>View project <FiArrowUpRight/></a>
            </div>
          </div>)}
        </div>
      </div>
      <div className="controls">
        <button className="social" aria-label="Previous project" onClick={()=>move(-1)}><FiArrowLeft/></button>
        {featured.map((p,i)=><button className="dot" key={p.id} aria-label={'Show '+p.title}
          aria-pressed={i===index} onClick={()=>setIndex(i)}/>)}
        <button className="social" aria-label="Next project" onClick={()=>move(1)}><FiArrowRight/></button>
        <span aria-live="polite">{index+1} / {featured.length} · {featured[index].title}</span>
      </div>
    </div>
  </section>
}

export function Project({ project }: {project: Item}) {
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const { title, year, summary, stack, star, images, url } = project
  return <article className="wrap section detail">
    <a href="#/work" className="back"><FiArrowLeft/> All projects</a>
    <small>{[year,...stack].filter(Boolean).join(' · ')}</small>
    <h1>{title}</h1><p className="intro">{summary}</p>
    <div className="actions">
      <a className="pill solid" href={url} target="_blank" rel="noreferrer">
        {url.includes('github.com') ? 'View on GitHub' : url.includes('play.google.com') ? 'Google Play' : 'Visit project'} <FiArrowUpRight/>
      </a>
      {project.website && <a className="pill" href={project.website} target="_blank" rel="noreferrer">
        Visit website <FiArrowUpRight/>
      </a>}
    </div>
    {images.length ? <div className={'gallery ' + project.id}>{images.map((src,i) =>
      <a key={src} href={src} target="_blank" rel="noreferrer"><img src={src} loading="lazy" alt={title + ' screenshot ' + (i+1) + ', open full size'}/></a>
    )}</div> : <div className="art"><Cover item={project}/></div>}
    {star && [['The problem', star.situation], ['My role', star.task], ['The approach', star.action], ['The result', star.result]].map(([label, text]) =>
      <div className="split story" key={label}><h3>{label}</h3><p>{text}</p></div>)}
    <a className="all" href={'#/work/' + next.id}>Next project · {next.title} <FiArrowRight/></a>
  </article>
}
