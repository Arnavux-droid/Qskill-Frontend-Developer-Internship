import React,{useState,useEffect,useRef} from 'react'
import {createRoot} from 'react-dom/client'
import {ArrowRight,ArrowLeft,ChevronDown,Menu,X,CheckCircle,Clock,Users,Sparkles,Bookmark,ArrowUpRight} from 'lucide-react'
import {site,topics,courses,groups,skills} from './courses'
import {Showcase,Footer} from './sections'
import './style.css'

const experiences=['Working Professional - Technical Roles','Working Professional - Non Technical','College Student - Final Year','College Student - 1st to Pre-final Year','Others']
const logo=<img src="./5.svg" width="148" alt="Coding Ninjas"/>
function Header(){
 const [open,set]=useState(null)
 const nav=useRef()
 useEffect(()=>{
  const close=e=>{if(e.key==='Escape'||(e.type==='pointerdown'&&!nav.current.contains(e.target)))set(null)}
  document.addEventListener('pointerdown',close)
  document.addEventListener('keydown',close)
  return ()=>{document.removeEventListener('pointerdown',close);document.removeEventListener('keydown',close)}
 },[])
 return <header ref={nav}><nav className="flex items-center mx-auto gap-4 lg:gap-12">
 <a href="#home" onClick={()=>{set(null);window.scrollTo(0,0)}}>{logo}</a>
 <div className={'menus '+(open===null?'hidden':'flex')}>{groups.map((group,i)=><div key={group} className="relative">
 <button aria-expanded={open===i} onClick={()=>set(open===i?-1:i)} className="flex items-center gap-2 font-bold">{group}<ChevronDown size={19}/></button>
 {open===i&&<div className="dropdown">{courses.filter(c=>c.group===i).map(c=><a key={c.id} href={'#course/'+c.id} onClick={()=>set(null)}>{c.title}<small className="block text-gray-400">{c.provider}</small></a>)}
 <a href={'#group'+i} className="text-orange-400" onClick={()=>set(null)}>View all courses →</a></div>}</div>)}</div>
 <a className="btn ml-auto" href={site} target="_blank" rel="noreferrer" title="Open Coding Ninjas to sign in">Login</a>
 <button className="lg:hidden" aria-label="Toggle navigation" onClick={()=>set(open===null?-1:null)}>{open===null?<Menu/>:<X/>}</button>
 </nav></header>
}
function Finder(){
 const [exp,setExp]=useState(-1),[topic,setTopic]=useState(''),[result,setResult]=useState(null)
 const student=exp===2||exp===3
 const matches=courses.filter(c=>c.group===+student&&c.count)
 function submit(e){
  e.preventDefault()
  setResult(matches.find(c=>c.topic===Number(topic)))
 }
 return <div className="finder">
 {result?<div className="grid gap-5"><h3>We found a course for you!</h3><p className="text-green-200 flex gap-2"><CheckCircle/>Recommended</p><Card c={result}/><button onClick={()=>setResult(null)} className="underline">Change answers</button></div>:
 <form onSubmit={submit}>
 <h3>Let's find the right course for you</h3>
 <fieldset><legend>Experience</legend>
 {experiences.map((v,i)=><label key={v} className="radio"><input required type="radio" name="experience" checked={exp===i} onChange={()=>{setExp(i);setTopic('')}}/>{v}</label>)}</fieldset>
 <label>Select topic of interest<select required value={topic} onChange={e=>setTopic(e.target.value)}><option value="" disabled>Select your options/choices</option>
 {[...new Set(matches.map(c=>c.topic))].map(t=><option value={t} key={t}>{topics[t]}</option>)}</select></label>
 {['Name','Phone Number','Email'].map((v,i)=><label key={v}>{v}<input type={['text','tel','email'][i]} autoComplete="off" placeholder={'Enter '+v.toLowerCase()}/></label>)}
 <button className="btn w-full mt-5">Find your course <ArrowRight size={17}/></button>
 <p className="text-xs text-gray-300 mt-3">Demo only. Contact fields are optional and stay in this tab. <a href={site+'policy/privacy.pdf'}>Privacy Policy</a> &amp; <a href={site+'policy/tnc.pdf'}>Terms of use</a></p>
 </form>}</div>
}
function Hero(){
 const icons=[2,4,3,7,6,9,10,11,12,13]
 return <section className="hero"><div className="hero-inner">
 <div className="art"><div className="badge"><img src="./1.webp" width="24" alt=""/>Ready to 10X your career!</div>
 <h1>Give your career an<br/>unfair AI advantage</h1>
 <div className="orb"/>
 <p>The right AI tools integrated into your curriculum</p>
 <div className="overflow-hidden"><div className="ticker">{[...icons,...icons].map((n,i)=><img key={i} src={'./'+n+'.svg'} alt=""/>)}</div></div></div>
 <Finder/></div></section>
}
function Card({c}){
 return <a className="card" href={'#course/'+c.id}>
 <div className="cover" style={{backgroundImage:'linear-gradient(90deg,#11131eeb,transparent),url(./'+c.img+'.webp)'}}><span>{topics[c.topic]}</span><small>{c.type}</small></div>
 <div className="p-5 flex flex-col grow gap-3"><small className="text-gray-300">{c.provider}</small><h3>{c.title}</h3>
 <div className="facts mt-auto"><Clock/>{c.months} months <Sparkles/>{c.tools}+ AI tools</div>
 <div className="facts border-t border-white/15 pt-3"><Users/>{c.count?c.count+'k+ enrolled':'Enrollment closed'}<ArrowRight className="ml-auto text-orange-400"/></div></div></a>
}
function Catalog({group}){
 const [filter,set]=useState(-1)
 const list=courses.filter(c=>c.group===group)
 return <section id={'group'+group} className="mt-12"><h3 className="mb-5">{groups[group]}</h3>
 <div className="flex flex-wrap gap-2 mb-6">{[-1,...new Set(list.map(c=>c.topic))].map(t=><button key={t} className="chip" aria-pressed={filter===t} onClick={()=>set(t)}>{[16,17,18,19,20,19,18,31][t+1]&&<img alt="" src={'./'+[16,17,18,19,20,19,18,31][t+1]+'.svg'}/>}{topics[t]||'Popular'}</button>)}</div>
 <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{list.filter(c=>filter===-1?c.count:c.topic===filter).map(c=><Card c={c} key={c.id}/>)}</div></section>
}
function Detail({course:c}){
 const key='saved-course-'+c.id
 const [saved,setSaved]=useState(()=>{try{return localStorage.getItem(key)==='yes'}catch{return false}})
 return <main className="wrap py-12"><a className="inline-flex gap-2 mb-10" href={'#group'+c.group}><ArrowLeft/> All courses</a>
 <div className="grid md:grid-cols-[1fr_320px] gap-12">
 <div><p className="text-orange-400 mb-4">{c.provider}</p><h2>{c.title}</h2>
 <p className="my-7">{c.months} months · {c.tools}+ AI tools · {c.count?c.count+'k+ enrolled':'Enrollment closed'}</p>
 <h3>Topics to explore</h3>{skills[c.topic].map(s=><p key={s} className="flex gap-3 items-center py-4 border-b border-white/15"><CheckCircle size={18} color="#ff8555"/>{s}</p>)}</div>
 <aside><img className="rounded-xl w-full mb-6" src={'./'+c.img+'.webp'} alt=""/><a className="btn w-full" href={c.url} target="_blank" rel="noreferrer">Visit official course page <ArrowUpRight size={18}/></a>
 <button className="flex mx-auto gap-2 mt-6" aria-pressed={saved} onClick={()=>{try{localStorage.setItem(key,saved?'no':'yes')}catch{alert('Storage is unavailable in this browser.');return}setSaved(!saved)}}><Bookmark fill={saved?'currentColor':'none'}/>{saved?'Saved on this device':'Save course'}</button></aside></div>
 <h3 className="mt-20 mb-6">More courses</h3><div className="grid md:grid-cols-3 gap-5">{courses.filter(o=>o.group===c.group&&o.id!==c.id&&o.count).slice(0,3).map(o=><Card c={o} key={o.id}/>)}</div></main>
}
function App(){
 const [hash,setHash]=useState(location.hash)
 useEffect(()=>{const update=()=>setHash(location.hash);window.addEventListener('hashchange',update);return()=>window.removeEventListener('hashchange',update)},[])
 const course=/^#course\/\d+$/.test(hash)&&courses[hash.slice(8)]
 useEffect(()=>{document.title=(course?course.title:'Coding Ninjas')+' | Frontend demo'
 const target=document.getElementById(hash.slice(1))
 if(target)target.scrollIntoView();else window.scrollTo(0,0)},[hash])
 return <><Header/>{course?<Detail course={course} key={course.id}/>:<main><Hero/><div id="courses" className="wrap py-16"><h2>Explore all our courses</h2><Catalog group={0}/><Catalog group={1}/></div><Showcase/></main>}<Footer logo={logo}/></>
}
createRoot(document.getElementById('root')).render(<App/>)
