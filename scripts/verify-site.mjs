import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { resolve, join } from 'node:path'
const dist=resolve('site/.vitepress/dist')
const articles=JSON.parse(readFileSync('site/articles.json','utf8'))
const dirs=JSON.parse(readFileSync('site/categories.json','utf8'))
for (const file of ['index.html','articles.html',...Object.keys(dirs).map(c=>c+'/index.html'),...articles.map(a=>a[0]+'/'+a[1]+'.html')]) {
  if (!existsSync(join(dist,file))) throw Error('Missing page: '+file)
  const html=readFileSync(join(dist,file),'utf8')
  if (!html.includes('/Blog/assets/')) throw Error('Wrong base path: '+file)
}
const chunks=join(dist,'assets','chunks')
const indexFile=readdirSync(chunks).find(f=>f.includes('localSearchIndex'))
if (!indexFile) throw Error('Missing local search index')
const {default: indexJSON} = await import(new URL('file://'+join(chunks,indexFile)))
const {default: MiniSearch} = await import('minisearch')
const {default: config} = await import('../site/.vitepress/config.mjs')
const search = MiniSearch.loadJSON(indexJSON, {fields:['title','titles','text'],storeFields:['title','titles'], ...config.themeConfig.search.options.miniSearch.options})
if (!search.search('资源检查',{combineWith:'AND'}).length) throw Error('Chinese search failed')
if (!search.search('Job System',{combineWith:'AND'}).length) throw Error('English search failed')
function inspect(dir){
  for(const entry of readdirSync(dir,{withFileTypes:true})){
    const p=join(dir,entry.name)
    if(entry.isDirectory()) inspect(p)
    else if (/\.(?:pdf|docx?|bat|pem|key|txt)$/i.test(entry.name)) throw Error('Unexpected published file: '+entry.name)
  }
}
inspect(dist)
console.log('Verified '+articles.length+' articles, category pages, base URL, local search and artifact file exclusions.')
