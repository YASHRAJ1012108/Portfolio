import {useEffect,useState} from 'react';import {motion} from 'framer-motion';
import {Github,Linkedin,Download,Menu,X,Sun,Moon,Copy} from 'lucide-react';
import {me,skills,projects,timeline} from './data';import {Section,Ext,Typing,Effects} from './ui';
import Contact from './Contact';
const links=['about','skills','projects','journey','github','contact'];
export default function App(){
const [light,setLight]=useState(()=>{try{return localStorage.theme==='light'}catch{return false}});
const [menu,setMenu]=useState(false),[filter,setFilter]=useState('All'),[repos,setRepos]=useState(null),[copied,setCopied]=useState(false),[active,setActive]=useState('');
useEffect(()=>{document.documentElement.classList.toggle('light',light);try{localStorage.theme=light?'light':'dark'}catch{}},[light]);
useEffect(()=>{const io=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&setActive(e.target.id)),{rootMargin:'-40% 0px -55% 0px'});links.forEach(l=>{const el=document.getElementById(l);el&&io.observe(el)});fetch(`https://api.github.com/users/${me.githubUser}/repos?sort=updated&per_page=6`).then(r=>r.ok?r.json():Promise.reject()).then(setRepos).catch(()=>setRepos([]));return()=>io.disconnect()},[]);
const copy=()=>navigator.clipboard.writeText(me.email).then(()=>setCopied(true)).catch(()=>{});
const social=<><Ext className="btn" href={me.github} aria-label="GitHub"><Github size={18}/></Ext><Ext className="btn" href={me.linkedin} aria-label="LinkedIn"><Linkedin size={18}/></Ext></>;
const shown=projects.filter(p=>filter==='All'||p.type===filter||p.tech.includes(filter));
return <>
<div className="aurora"/><Effects/>
<header className="sticky top-0 z-40 backdrop-blur-lg border-b border-[var(--line)]"><nav className="max-w-5xl mx-auto px-5 py-3 flex items-center gap-5">
<a href="#" className="flex items-center gap-2.5 font-extrabold mr-auto"><img src="/logo.svg" alt="" width="36" height="36"/>{me.name}</a>
<div className={`${menu?'flex':'hidden'} md:flex absolute md:static top-full inset-x-0 flex-col md:flex-row gap-4 p-5 md:p-0 bg-[var(--bg)] md:bg-transparent capitalize`}>{links.map(l=><a key={l} href={'#'+l} onClick={()=>setMenu(false)} aria-current={active===l?'true':undefined} className={active===l?'text-cyan-500 font-semibold':''}>{l}</a>)}</div>
<button aria-label="Toggle theme" onClick={()=>setLight(!light)}>{light?<Moon/>:<Sun/>}</button>
<button aria-label="Menu" aria-expanded={menu} className="md:hidden" onClick={()=>setMenu(!menu)}>{menu?<X/>:<Menu/>}</button></nav></header>
<motion.main initial={{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.7,delay:0}}>
<div className="max-w-5xl mx-auto px-5 py-16 md:py-28 grid md:grid-cols-[1fr_340px] gap-10 items-center">
<div><h1 className="text-5xl md:text-7xl font-extrabold leading-none">{me.name}</h1>
<p className="text-2xl font-semibold mt-5 h-8"><Typing words={me.roles}/></p>
<p className="mt-4 max-w-xl text-[var(--mut)] text-lg">{me.intro}</p>
<div className="flex flex-wrap gap-3 mt-8"><a className="btn primary" href="#projects">View projects</a><a className="btn" href={me.resume} download="Yashraj_Rathod_Resume.pdf"><Download size={18}/>Download resume</a>{social}</div></div>
<div className="portrait order-first md:order-none w-48 md:w-full"><img src={me.photo} alt={me.name} width="800" height="800" fetchPriority="high"/></div></div>
<Section id="about" title="About me"><div className="glass p-7 text-lg"><p>{me.about}</p><p className="mt-4 text-[var(--mut)]">B.Tech in Computer Science and Engineering at LJ University, class of 2027. Based in {me.city}.</p></div></Section>
<Section id="skills" title="Technical skills"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{Object.entries(skills).map(([k,v])=><motion.div whileHover={{y:-5}} key={k} className="glass p-5"><h3 className="font-semibold text-lg mb-3">{k}</h3><ul className="flex flex-wrap gap-2">{v.map(s=><li key={s} className="text-sm border border-[var(--line)] rounded-full px-3 py-1">{s}</li>)}</ul></motion.div>)}</div></Section>
<Section id="projects" title="Featured projects"><div className="flex flex-wrap gap-2 mb-6">{['All','AI/ML','Full-Stack','Python','React.js','MySQL'].map(f=><button key={f} aria-pressed={f===filter} onClick={()=>setFilter(f)} className={`btn !py-1.5 ${f===filter?'primary':''}`}>{f}</button>)}</div>
<div className="grid md:grid-cols-2 gap-5">{shown.map(p=><motion.article layout whileHover={{y:-6}} key={p.name} className="glass overflow-hidden">
{p.image?<img loading="lazy" src={p.image} alt={p.name+' screenshot'} className="h-44 w-full object-cover"/>:<div className="h-44 grid place-items-center bg-gradient-to-br from-violet-600/40 via-blue-600/30 to-cyan-500/30 text-sm">Screenshot coming soon</div>}
<div className="p-6"><h3 className="text-xl font-semibold">{p.name}</h3><p className="mt-2 text-[var(--mut)]">{p.description}</p><p className="mt-3 text-sm text-cyan-500">{p.tech.join(', ')}</p>
<details className="mt-4"><summary className="cursor-pointer font-semibold">Features and details</summary><ul className="list-disc pl-5 mt-2">{p.features.map(f=><li key={f}>{f}</li>)}</ul>{p.contribution&&<p className="mt-2"><b>My contribution:</b> {p.contribution}</p>}</details>
<div className="flex gap-3 mt-4">{p.repo&&<Ext className="btn" href={p.repo}>Code</Ext>}{p.demo&&<Ext className="btn primary" href={p.demo}>Live demo</Ext>}</div></div></motion.article>)}</div></Section>
<Section id="journey" title="Education and hackathons"><ol className="border-l-2 border-violet-500 pl-6 space-y-7">{timeline.map(t=><li key={t.what}><p className="text-sm text-cyan-500">{t.when}</p><h3 className="text-xl font-semibold">{t.what}</h3><p className="text-[var(--mut)]">{t.where}</p></li>)}</ol></Section>
<Section id="github" title="On GitHub"><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{repos?.map(r=><Ext key={r.id} href={r.html_url} className="glass p-5 block break-words"><h3 className="font-semibold">{r.name}</h3><p className="text-sm text-[var(--mut)] my-2">{r.description}</p><span className="text-sm text-cyan-500">{r.language}</span></Ext>)}</div><Ext className="btn mt-5" href={me.github}><Github size={18}/>View GitHub profile</Ext></Section>
<Section id="contact" title="Get in touch"><div className="grid md:grid-cols-2 gap-6"><div><a className="text-lg break-all" href={'mailto:'+me.email}>{me.email}</a><div className="flex flex-wrap gap-3 mt-4"><button className="btn" onClick={copy}><Copy size={18}/>{copied?'Copied':'Copy email'}</button>{social}</div></div>
<Contact/></div></Section>
</motion.main></>}
