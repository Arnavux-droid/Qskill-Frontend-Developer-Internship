import fs from 'node:fs'
import assert from 'node:assert/strict'
import {build} from 'esbuild'
import {createRequire} from 'node:module'
import {renderToStaticMarkup} from 'react-dom/server'
import {courses,skills} from './courses.js'
const require=createRequire(import.meta.url)
const input=fs.readFileSync('main.jsx','utf8')
 .replace("import './style.css'",'')
 .replace("createRoot(document.getElementById('root')).render(<App/>)","module.exports=()=> <App/>")
const bundle=await build({stdin:{contents:input,resolveDir:process.cwd(),loader:'jsx'},bundle:true,platform:'node',format:'cjs',external:['react','react-dom/client'],write:false})
const mod={exports:{}}
new Function('module','require',bundle.outputFiles[0].text)(mod,require)
globalThis.localStorage={getItem:()=>null}
for(const c of [null,...courses]){
 globalThis.location={hash:c?'#course/'+c.id:''}
 const page=renderToStaticMarkup(mod.exports())
 assert(page.includes(c?c.title.replaceAll('&','&amp;'):'Find your course'))
 if(c){assert(page.includes(c.url));assert(skills[c.topic].length);assert(fs.existsSync('dist/'+c.img+'.webp'))}
 for(const [,src] of page.matchAll(/src="\.\/([^"]+)"/g))assert(fs.existsSync('dist/'+src),src)
}
const html=fs.readFileSync('dist/index.html','utf8')
const css=fs.readFileSync('dist/'+html.match(/href="(.+?\.css)"/g).at(-1).split('"')[1],'utf8')
assert(css.includes('../43.webp'))
assert(css.includes('.grid{'))
const preview=html.replace('type="module" crossorigin','defer').replace('stylesheet" crossorigin','stylesheet"')
fs.writeFileSync('dist/preview.html',preview)
console.log('Rendered homepage and '+courses.length+' course views. Verified artwork paths and generated dist/preview.html.')
