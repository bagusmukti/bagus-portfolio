import { useEffect, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiArrowUpRight, FiGithub, FiLinkedin, FiMapPin, FiMoon, FiSun, FiHome, FiFolder, FiMail } from 'react-icons/fi'
import { personal, projects } from './data'
import { Work, Project } from './sections/Projects'
import { World } from './components/World'
import { useTheme } from './hooks/useTheme'
import '@fontsource-variable/pixelify-sans'
import '@fontsource-variable/space-grotesk'
import '@fontsource/ibm-plex-mono/latin-400.css'
import './App.css'

const links = [
  {name:'Home', Icon:FiHome}, {name:'Work', Icon:FiFolder},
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
        <Hero night={theme==='dark'}/><Work/>
      </>}
    </main>
    <Footer/>
  </div>
}
