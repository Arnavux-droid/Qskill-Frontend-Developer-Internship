export const site='https://www.codingninjas.com/'
export const groups=['For working professionals','For College Students']
export const topics=['Data Analytics','Generative AI','Software Development','Data Science','Forward Deployed Engineering','Marketing & AI','Data Structures and Algorithms']
export const skills=[
 ['Excel and SQL','Python for analysis','Power BI dashboards','AI-assisted reporting'],
 ['Prompt design','LLM applications','Retrieval and embeddings','Agent workflows'],
 ['HTML, CSS and JavaScript','React interfaces','Backend APIs and databases','AI integration'],
 ['Python and statistics','Exploratory analysis','Machine learning','Model evaluation'],
 ['Multimodal AI','Data pipelines','Application deployment','Monitoring'],
 ['Customer research','Content strategy','Campaign design','Marketing analytics'],
 ['Arrays and strings','Trees and graphs','Dynamic programming','Interview practice']
]
const cn='Coding Ninjas',madras='IITM Pravartak, TIH IIT Madras',mandi='iHub, IIT Mandi',patna='Vishlesan i-hub, IIT Patna'
export const courses=[
 [0,cn,6,25,10,21,'job-bootcamp-data-analytics'],
 [0,'IBM and Microsoft PL-300 Certification',6,7,10,23,'job-bootcamp-data-analytics-ibm'],
 [0,madras,6,20,10,24,'data-analytics-iitm-pravartak-certification'],
 [1,cn,6,10,12,25,'job-bootcamp-gen-ai'],
 [2,cn,6,30,12,26,'job-bootcamp-web-development'],
 [2,'IBM Certification',6,5,12,27,'job-bootcamp-web-development-ibm'],
 [3,cn,9,10,12,28,'job-bootcamp-data-science'],
 [4,mandi,8,5,12,29,'forward-deployed-engineering-iit-mandi-advanced-certification'],
 [5,madras,6,0,10,30,'digital-marketing-iitm-pravartak-certification'],
 [0,patna,6,0,10,23,'data-analytics-iitp-certification'],
 [0,'E&ICT Academy, IIT Guwahati',6,0,8,21,'data-analytics-iitg-certification'],
 [0,mandi,6,10,8,24,'data-analytics-iit-mandi-students-certification'],
 [2,madras,9,9,9,26,'careercamp/iitm-student-training-and-internship-certification-fswd/'],
 [6,madras,4,8,5,27,'careercamp/iitm-student-training-and-internship-certification-dsa/'],
 [0,patna,6,0,8,23,'data-analytics-students-iitp-certification']
].map(([topic,provider,months,count,tools,img,slug],id)=>{
 const student=id>=11,boot=slug.startsWith('job-')
 const name=['Data Analytics with GenAI','Advanced GenAI & Agentic AI','Software Development with GenAI','Data Science with GenAI','FDE with Multimodal AI','Marketing and AI',topics[6]][topic]
 const title=boot?name+' Job Bootcamp':(student?id===14?'Training and Internship':'Advanced':id===10?'PG':'Professional')+' Certification in '+name+(id===12?' and DSA':'')
 return {topic,provider,months,count,tools,img,slug,id,group:+student,title,type:boot?'Job bootcamp':'IIT Certification',url:site+(slug.startsWith('careercamp')?'':'programs/')+slug}
})
