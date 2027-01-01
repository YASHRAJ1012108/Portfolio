import {useEffect,useState} from 'react';import {motion,useScroll,useMotionValue} from 'framer-motion';
export const Section=({id,title,children})=><section id={id} className="max-w-5xl mx-auto px-5 py-20"><h2 className="text-3xl md:text-4xl font-extrabold mb-8">{title}</h2>{children}</section>;
export const Ext=({href,children,...p})=><a href={href} target="_blank" rel="noreferrer" {...p}>{children}</a>;
export function Typing({words}){const [i,set]=useState(0),[n,setN]=useState(0),[del,setDel]=useState(false);
useEffect(()=>{const w=words[i];const t=setTimeout(()=>{if(!del&&n===w.length)setDel(true);else if(del&&n===0){setDel(false);set((i+1)%words.length)}else setN(n+(del?-1:1))},!del&&n===w.length?1500:del?35:75);return()=>clearTimeout(t)},[n,del,i,words]);
return <span className="text-cyan-500">{words[i].slice(0,n)}|</span>}
export function Effects(){const {scrollYProgress}=useScroll(),x=useMotionValue(-99),y=useMotionValue(-99);const [top,setTop]=useState(false);
useEffect(()=>{const m=e=>{x.set(e.clientX-14);y.set(e.clientY-14)},s=()=>setTop(scrollY>600);addEventListener('pointermove',m);addEventListener('scroll',s);return()=>{removeEventListener('pointermove',m);removeEventListener('scroll',s)}},[]);
return <><motion.div style={{scaleX:scrollYProgress}} className="fixed top-0 inset-x-0 h-1 origin-left z-50 bg-gradient-to-r from-violet-500 via-blue-500 to-cyan-400"/>
<motion.div aria-hidden style={{x,y}} className="hidden [@media(pointer:fine)]:block fixed top-0 left-0 w-7 h-7 rounded-full border border-cyan-400/60 pointer-events-none z-50"/>
{top&&<button aria-label="Back to top" onClick={()=>scrollTo({top:0})} className="btn glass fixed bottom-5 right-5 z-40">↑</button>}</>}
