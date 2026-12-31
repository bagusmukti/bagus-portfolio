import { useEffect, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiDownload, FiGithub, FiLinkedin, FiMapPin, FiMoon, FiSun, FiHome, FiFolder, FiUser, FiBriefcase, FiMail } from 'react-icons/fi'
import { PiGraduationCapBold, PiTrophyBold, PiUsersThreeBold } from 'react-icons/pi'
import { personal, projects, skills, experience, workRoles, community, education, achievements, resumeUrl } from './data'
import { Work, Project } from './sections/Projects'
import { World } from './components/World'
import { useTheme } from './hooks/useTheme'
import '@fontsource-variable/pixelify-sans'
import '@fontsource-variable/space-grotesk'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './App.css'

const aboutTabs = [
  { name: 'Overview', entries: null },
  { name: 'Education', entries: education },
  { name: 'Community', entries: community },
  { name: 'Achievements', entries: achievements },
].filter(tab => !tab.entries || tab.entries.length || import.meta.env.DEV)
const links = [
  {name:'Home', Icon:FiHome}, {name:'Work', Icon:FiFolder}, {name:'About', Icon:FiUser}, {name:'Experience', Icon:FiBriefcase},
  {name:'Contact', Icon:FiMail}
]
const mail = 'mailto:' + personal.email

function Dock({page}:{page:string}) {
  const [active,setActive]=useState('Home')
  useEffect(()=>{
    const track=()=>{
      const current=links.filter(({name})=>{
        const section=document.getElementById(name.toLowerCase())
        return section && section.getBoundingClientRect().top<=window.innerHeight*.35
      }).pop()
      const bottom=window.scrollY+innerHeight>=document.documentElement.scrollHeight-3
      setActive(bottom?'Contact':current?.name||'Home')
    }
    track()
    window.addEventListener('scroll',track)
    return ()=>window.removeEventListener('scroll',track)
  },[page])
  return <nav aria-label="Main">{links.map(({name,Icon})=>
    <a key={name} href={'#'+name.toLowerCase()} aria-current={(page?'Work':active)===name?'location':undefined}><Icon/>{name}</a>
  )}</nav>
}

function Hero({night}:{night:boolean}) {
  return <section className="hero">
    <World night={night}/>
    <div className="wrap">
      <p className="role"><span>&gt;_</span> Software Engineer</p>
      <h1>Bagus Mukti<br/>Purnomo<span>.</span></h1>
      <p className="lead">I build web and mobile apps, from the database to the screens you tap.</p>
      <div className="actions">
        <a className="pill" href="#work">Explore work <FiArrowDown/></a>
        <a className="social" href={personal.github} aria-label="GitHub"><FiGithub/></a>
        <a className="social" href={personal.linkedin} aria-label="LinkedIn"><FiLinkedin/></a>
      </div>
    </div>
  </section>
}

function Experience() {
  return <section id="experience" className="wrap section" aria-labelledby="experience-title">
    <h2 id="experience-title">Experience</h2>
    <div className="journey">
      <div>
        <h3><FiBriefcase/> Work & internships</h3>
        {experience.map(entry =>
          <article className="placement" key={entry.organization + entry.period}>
            <small>{entry.period} · {entry.duration}</small>
            <h4>{entry.organization}</h4>
            <strong>{entry.role}</strong>
          </article>
        )}
        {workRoles.map(entry =>
          <article className="placement" key={entry.organization}>
            <small>{entry.period}</small>
            <h4>{entry.organization}</h4>
            <strong>{entry.role}</strong>
            <p>{entry.description}</p>
          </article>
        )}
      </div>
      <div>
        <h3><FiFolder/> Project roles</h3>
        {projects.map(({id, title, year, contribution}) => contribution &&
          <article className="milestone" key={id}>
            <small>{contribution.current ? 'Current / ' : year && year + ' / '}<a href={'#/work/' + id}>{title} <FiArrowUpRight/></a></small>
            <h4>{contribution.role}</h4>
            <p>{contribution.description}</p>
          </article>
        )}
      </div>
    </div>
  </section>
}

function About() {
  const [selected,select]=useState(0)
  const current=aboutTabs[selected]
  const Badge=current.name==='Education' ? PiGraduationCapBold
    : current.name==='Achievements' ? PiTrophyBold : PiUsersThreeBold
  function onKey(event: React.KeyboardEvent<HTMLButtonElement>) {
    const last=aboutTabs.length-1
    const target: Record<string,number>={
      ArrowRight: selected===last ? 0 : selected+1,
      ArrowLeft: selected===0 ? last : selected-1,
      Home: 0, End: last,
    }
    const next=target[event.key]
    if(next===undefined)return
    event.preventDefault()
    select(next)
    document.getElementById('tab-'+next)?.focus()
  }
  return <section id="about" className="wrap section split">
    <div><h2>About me</h2><img className="profile" loading="lazy" src={personal.photo} alt={personal.name}/>
      {resumeUrl && <div className="actions resume">
        <a className="pill" href={resumeUrl} target="_blank" rel="noreferrer">View Resume <FiArrowUpRight/></a>
        <a href={resumeUrl} download>Download CV <FiDownload/></a>
      </div>}
    </div>
    <div className="bio">
      <div role="tablist" aria-label="About me" className="profile-tabs">
        {aboutTabs.map(({name},i)=><button key={name} id={'tab-'+i} role="tab"
          aria-selected={selected===i} tabIndex={selected===i?0:-1} aria-controls="personal-panel"
          onClick={()=>select(i)} onKeyDown={onKey}>{name}</button>)}
      </div>
      <div key={current.name} role="tabpanel" tabIndex={0} id="personal-panel" aria-labelledby={'tab-'+selected}>
        {!current.entries ? <>
          <p className="intro">{personal.bio}</p>
          {skills.map(skill => <div className="skill" key={skill.cat}><strong>{skill.cat}</strong><span>{skill.tags.join('  ·  ')}</span></div>)}
        </> : current.entries.length ? current.entries.map(entry=>
          <article className="entry" key={entry.period+entry.organization}>
            <span className="badge"><Badge aria-hidden="true"/></span>
            <div>
              <small>{entry.period}</small>
              <h3>{entry.role || entry.organization}</h3>
              {entry.role && <strong>{entry.organization}</strong>}
              {entry.description && <p>{entry.description}</p>}
            </div>
          </article>) : <p className="pending">{current.name} details coming soon.</p>}
      </div>
    </div>
  </section>
}

function Footer() {
  return <footer id="contact"><div className="wrap">
    <div className="label">Get in touch</div>
    <h2>Let’s work <em>together.</em></h2>
    <a className="email" href={mail}>{personal.email} <FiArrowUpRight/></a>
    <div className="bottom"><span>© {new Date().getFullYear()} {personal.name}</span>
      <a href={personal.github}>GitHub <FiArrowUpRight/></a>
      <a href={personal.linkedin}>LinkedIn <FiArrowUpRight/></a>
      <button onClick={() => window.scrollTo(0,0)} aria-label="Back to top"><FiArrowUp/></button>
    </div>
  </div></footer>
}

export default function App() {
  const {theme,toggle,time}=useTheme()
  const [hash, setHash] = useState(location.hash)
  const page = hash.startsWith('#/') ? hash : ''
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(items => {
      for (const item of items) {
        if (!item.isIntersecting) continue
        item.target.classList.add('arrived')
        observer.unobserve(item.target)
      }
    }, { rootMargin: '0px 0px -5% 0px' })
    document.querySelectorAll('.section h2, .showcase, .placement, .milestone, .profile, .bio, .row, .story, footer h2')
      .forEach(element => observer.observe(element))
    return () => observer.disconnect()
  }, [page])
  const project = projects.find(item => page === '#/work/' + item.id)
  useEffect(() => {
    const change = () => setHash(location.hash)
    window.addEventListener('hashchange', change)
    return () => window.removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    document.title = (project?.title ?? (page ? 'All Projects' : personal.role)) + ' | ' + personal.name
    if (page) window.scrollTo({top: 0, behavior: 'instant'})
    else document.getElementById(hash.slice(1))?.scrollIntoView()
  }, [hash, page, project])
  return <div id="home">
    <header className={page?'inner':''}><div className="wrap">
      <a className="brand" href="#home" aria-label="Bagus Mukti home"><img src="/favicon.svg" alt=""/>BMP</a>
      <span className="clock"><FiMapPin/> Surabaya <time>{time} WIB</time></span>
      <button className="social" aria-label={theme==='dark'?'Switch to day':'Switch to night'} onClick={toggle}>{theme==='dark'?<FiSun/>:<FiMoon/>}</button>
    </div></header>
    <Dock page={page}/>
    <main key={page}>
      {project ? <Project project={project}/> : page ? <Work archive/> : <>
        <Hero night={theme==='dark'}/><Work/><About/><Experience/>
      </>}
    </main>
    <Footer/>
  </div>
}
