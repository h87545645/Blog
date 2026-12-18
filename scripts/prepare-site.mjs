import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const readJSON = (p) => JSON.parse(fs.readFileSync(path.join(root, p), 'utf8'))
const categories = readJSON('site/categories.json')
const articles = readJSON('site/articles.json')
const output = path.join(root, 'site/content')
const repo = 'https://github.com/h87545645/Blog'
const encodePath = (p) => p.split('/').map(encodeURIComponent).join('/')
const routes = new Map()
const validRoots = new Set(['algorithm','data-structure','c#','cocos-creator','unity3d','shader','git','design-pattern','game-publish-record','Linux云服务器'])
const excluded = new Set(['Linux云服务器/ET7 部署云服务器.md','game-publish-record/privacy policy website.md'])
const ids = new Set()
for (const [cat, slug, source] of articles) {
  if (!Object.hasOwn(categories, cat) || !/^[a-z0-9-]+$/.test(slug) || ids.has(cat+'/'+slug)) throw Error('Invalid or duplicate route')
  if (!validRoots.has(source.split('/')[0]) || source.split('/').length !== 2 || excluded.has(source) || !(source.endsWith('.md') || source === 'data-structure/c# int [][] 和 int[,] 的区别')) throw Error('Source not approved: '+source)
  ids.add(cat+'/'+slug)
  routes.set(source, '/'+cat+'/'+slug+'.md')
}
fs.rmSync(output, {recursive:true,force:true})
fs.mkdirSync(output,{recursive:true})
const write = (p, value) => {
  const file = path.join(output,p)
  fs.mkdirSync(path.dirname(file),{recursive:true})
  fs.writeFileSync(file,value)
}
const front = (meta) => '---\n'+Object.entries(meta).map(([k,v])=>k+': '+JSON.stringify(v)).join('\n')+'\n---\n'
for (const [cat, slug, source, title, summary] of articles) {
  let body = fs.readFileSync(path.join(root,source),'utf8').replace(/\r\n/g,'\n').replace(/^\uFEFF/,'')
  // This is only a conservative backstop, not a complete secret scanner.
  if (/(?:-pw\s+["']?[^\s"']+|BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY|(?:api[_-]?key|client[_-]?secret|password)\s*[:=]\s*["'][^"']{8,}["'])/i.test(body)) throw Error('Potential credential in approved article: '+source)
  // Convert own-repo article links to safe website routes; never index excluded content.
  body = body.replace(/(!?\[[^\]\n]*\])\(\s*https:\/\/github\.com\/h87545645\/Blog\/blob\/main\/([^\s)]+)([^)\n]*)\)/g, (all,label,encoded,tail) => {
    let target
    try { target=decodeURIComponent(encoded) } catch { return all }
    if (excluded.has(target)) return label.slice(label.startsWith('!')?2:1,-1)+'（未收录）'
    if (label.startsWith('!') && /\.(png|jpe?g|gif|webp)$/i.test(target)) return label+'(https://raw.githubusercontent.com/h87545645/Blog/main/'+encodePath(target)+tail+')'
    if (routes.has(target)) return label+'('+routes.get(target)+tail+')'
    return all
  })
  body=body.replace(/\[([^\]\n]+)\]\(\)/g,'$1')
  // Keep original heading content and references; add a visible archive notice.
  const notice='::: warning 历史技术笔记\n本文来自原始仓库的历史记录，未逐项验证最新版本；涉及平台规则和 SDK 时，请核对官方文档。\n:::'
  write(cat+'/'+slug+'.md',front({title,description:summary})+'\n# '+title+'\n\n'+notice+'\n\n'+body.replace(/^\s*#\s+[^\n]+\n/,'')+'\n\n---\n[查看原始 Markdown]('+repo+'/blob/main/'+encodePath(source)+')\n')
}
const categoryLinks = Object.entries(categories).map(([cat,v]) => '- ['+v.text+'](/'+cat+'/index.md) — '+v.description).join('\n')
for (const [cat, info] of Object.entries(categories)) {
  const list=articles.filter(a=>a[0]===cat).map(a=>'- ['+a[3]+'](/'+cat+'/'+a[1]+'.md) — '+a[4]).join('\n')
  write(cat+'/index.md',front({title:info.text})+'\n# '+info.text+'\n\n'+info.description+'\n\n'+list+'\n')
}
const featured = articles.filter(a=>['editor-tools','et7','shader-intro','state-pattern'].includes(a[1])).map(a=>'- ['+a[3]+'](/'+a[0]+'/'+a[1]+'.md) — '+a[4]).join('\n')
write('index.md',front({
 layout:'home',title:'Tim’s Dev Notes',hero:{
  name:'Tim’s Dev Notes',text:'把踩过的坑，变成可复用的经验。',tagline:'游戏客户端开发者的技术笔记 · Cocos Creator / Unity / 工程实践',
  actions:[{theme:'brand',text:'浏览技术文章',link:'/articles'},{theme:'alt',text:'GitHub 仓库',link:repo}]
 },features:Object.entries(categories).map(([cat,v],i)=>({icon:['🎮','🕹️','✦','⌘','⚙️','↗'][i],title:v.text,details:v.description,link:'/'+cat+'/'}))
})+'\n## 推荐阅读\n\n'+featured+'\n\n[查看全部文章](/articles.md)\n')
write('articles.md',front({title:'全部文章'})+'\n# 全部文章\n\n目前收录 '+articles.length+' 篇历史技术笔记，按主题查阅，也可以通过顶部搜索框检索正文。\n\n'+categoryLinks+'\n\n'+Object.entries(categories).map(([cat,v])=>'## '+v.text+'\n\n'+articles.filter(a=>a[0]===cat).map(a=>'- ['+a[3]+'](/'+cat+'/'+a[1]+'.md) — '+a[4]).join('\n')).join('\n\n')+'\n')
console.log('Prepared '+articles.length+' approved articles')
