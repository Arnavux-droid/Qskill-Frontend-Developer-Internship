import React,{useState} from 'react'
import {ArrowLeft,ArrowRight,ArrowUpRight} from 'lucide-react'
import {site,courses,groups} from './courses'
const projects=[
 ['US healthcare','Compare patient admissions, hospital costs and treatment outcomes.'],
 ['Credit risk analysis','Use lending data to estimate the likelihood of default.'],
 ['Meal plan analysis','Explore how nutrition and food costs change across menus.'],
 ['Pro Kabaddi analysis','Compare players and team strategies using match statistics.'],
 ['Retail analysis','Use SQL to identify repeat customers and sales trends.']
]
const features=[
 ['Learn AI with industry experts','Work through real problems with mentors and practise using AI tools in your field.',46],
 ['Get help when you’re stuck','Ask teaching assistants or Ninja AI for help with a tricky problem, day or night.',47],
 ['Prepare for interviews','Practice interview questions, review your résumé and use feedback to improve.',48]
]
const news=[
 [37,'How Coding Ninjas helps graduates build job skills','https://www.cxotoday.com/press-release/coding-ninjas-unconventional-approach-upskills-1l-students-yields-2-2x-salary-increase-for-graduates/'],
 [41,'Keeping up with AI early in your career','https://timesofindia.indiatimes.com/blogs/voices/young-professionals-must-embrace-continuous-upskilling-in-the-age-of-ai/'],
 [40,'Why graduates are choosing tech bootcamps','https://economictimes.indiatimes.com/jobs/fresher/tech-grads-sign-up-for-bootcamps-to-be-more-employable/articleshow/104074729.cms']
]
const explore=<a className="btn mt-7" href="#courses">Explore courses <ArrowRight size={17}/></a>
export function Showcase(){
 const [index,set]=useState(0),[feature,choose]=useState(0)
 return <>
 <section className="bg-black py-20"><div className="wrap">
 <div className="flex items-center justify-between gap-3 mb-10"><h2>Build with AI</h2><div className="flex gap-3">
 {[-1,1].map(d=><button key={d} className="rounded-full p-2 border border-white/30" aria-label={d===1?'Next project':'Previous project'} onClick={()=>set((index+d+5)%5)}>{d===1?<ArrowRight/>:<ArrowLeft/>}</button>)}</div></div>
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">{[0,1,2,3].map(n=>{
 const i=(index+n)%5
 return <article key={i} className={'relative rounded-2xl overflow-hidden '+['','hidden sm:block','hidden lg:block','hidden lg:block'][n]}>
 <img className="w-full" src={'./'+(32+i)+'.webp'} alt=""/>
 <div className="absolute inset-0 bg-linear-to-t from-black via-black/35 to-transparent flex flex-col justify-end p-5"><h3>{projects[i][0]}</h3><p className="text-sm mt-2">{projects[i][1]}</p></div></article>})}</div>
 <div className="grid md:grid-cols-2 gap-10 items-center mt-24">
 <div><h2 className="mb-8">Learning with AI</h2>{features.map(([title,desc],i)=><button key={i} aria-pressed={feature===i} onClick={()=>choose(i)} className={'block text-left w-full p-5 border-l-2 '+(feature===i?'bg-white/10 border-orange-400':'border-white/15 text-gray-400')}><strong>{title}</strong>{feature===i&&<span className="block mt-2 text-gray-300">{desc}</span>}</button>)}{explore}</div>
 <img className="w-full rounded-2xl" src={'./'+features[feature][2]+'.webp'} alt={features[feature][0]}/></div></div></section>
 <section className="wrap py-20"><h2>9+ years of career training</h2>
 <div className="grid gap-8 md:grid-cols-3 my-10">{[['1,50,000+','alumni'],['5,000+','placements at MAANG companies'],['400+','open roles on the job board']].map(([x,y])=><div key={x}><strong className="text-orange-400 text-4xl">{x}</strong><p className="mt-2">{y}</p></div>)}</div>
 <div className="grid md:grid-cols-2 gap-8"><article className="bg-[#201e2c] p-8 rounded-2xl"><h3>Career support</h3><p className="mt-4 text-gray-300">Build your portfolio through projects. Work with mentors on your résumé, LinkedIn profile and GitHub, then explore jobs through the placement board.</p>{explore}</article>
 <article className="rounded-2xl bg-[#202024] p-8"><h3>Student stories</h3><p className="mt-4 text-gray-300">Vaibhav Dubey, SMTS at Salesforce, describes how the GenAI program helped him move from the basics to advanced concepts and gave him confidence to keep learning.</p><a className="inline-block text-orange-400 mt-6" href={site+'review'}>Read more reviews →</a></article></div></section>
 <section className="bg-[#14182b] py-16"><div className="wrap grid md:grid-cols-2 items-center gap-12"><div><p className="text-orange-300 font-bold mb-4">STUDENT COMMUNITY</p><h2>Join the 10X Club</h2><p className="mt-5">Meet other learners through workshops and hackathons. Hear from founders and analytics leaders in weekly conversations.</p><a className="btn mt-7" href={site+'landing/10x-club/'}>Explore the club <ArrowUpRight size={17}/></a></div>
 <img className="rounded-xl w-full max-h-72 object-cover" src="./39.jpg" alt="Coding Ninjas community"/></div></section>
 <section className="wrap py-20"><h2>In the news</h2><div className="grid md:grid-cols-3 gap-5 my-10">{news.map(([id,title,url])=><a key={id} href={url} className="bg-white text-black p-6 rounded-xl font-bold"><img className="h-10 object-contain mb-6" src={'./'+id+'.png'} alt=""/>{title} ↗</a>)}</div>
 <h3>Info Edge and Coding Ninjas</h3><p className="mt-2 text-gray-300">Coding Ninjas is part of Info Edge, the group behind Naukri.com.</p>
 <div className="my-12 border-y border-white/15 py-8"><h3>NSDC training partner</h3><p className="mt-2 text-gray-300">Recognised by the National Skill Development Corporation.</p></div>
 <div className="text-center"><h2>Ready for your next career move?</h2>{explore}</div></section></>
}
const links={
 'Coding Ninjas':[['Careers','https://codingninjas.keka.com/careers'],['Privacy policy','policy/privacy.pdf'],['Terms of use','policy/tnc.pdf'],['Pricing and refunds','policy/pricing-and-refund.pdf'],['Bug bounty','bug-bounty'],['Report fraud','report-fraud'],['Reviews','review'],['Press','press-release']],
 Products:[['Job bootcamps','#group0'],['Code 360','https://www.naukri.com/code360/'],['Professional certifications','#group0'],['Student certifications','#group1']],
 Community:[['10X Club','landing/10x-club/'],['Student chapters','landing/10x-club-student-chapters/'],['Hire from us','https://placements.codingninjas.com/'],['Instagram','https://www.instagram.com/coding.ninjas/'],['LinkedIn','https://www.linkedin.com/company/coding-ninjas-india/'],['YouTube','https://www.youtube.com/c/CodingNinjasIndia']]
}
export function Footer({logo}){
 return <footer className="bg-black py-14 text-sm"><div className="wrap">
 <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10"><div>{logo}<h4 className="mt-7">Contact us</h4><a href="tel:18001233598">1800-123-3598</a><a href="mailto:contact@codingninjas.com">contact@codingninjas.com</a><a href="https://maps.google.com/?q=Tower-C+Unitech+Cyber+Park+Sector+39+Gurugram+Haryana">Tower C, Unitech Cyber Park, Sector 39, Gurugram, Haryana</a></div>
 {Object.entries(links).map(([title,list])=><div key={title}><strong>{title}</strong>{list.map(([text,url])=><a key={text} href={/^(#|http)/.test(url)?url:site+url}>{text}</a>)}</div>)}</div>
 {groups.map((g,i)=><details className="py-5 border-t border-white/15" key={g}><summary className="cursor-pointer">{g}</summary>{courses.filter(c=>c.group===i).map(c=><a key={c.id} href={'#course/'+c.id}>{c.title} · {c.provider}</a>)}</details>)}
 <p className="mt-6 text-gray-400">Unofficial frontend demo. Coding Ninjas branding and course materials belong to their respective owners.</p></div></footer>
}
