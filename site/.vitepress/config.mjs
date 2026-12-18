import { defineConfig } from 'vitepress'
import fs from 'node:fs'

const categories = JSON.parse(fs.readFileSync(new URL('../categories.json', import.meta.url),'utf8'))
const articles = JSON.parse(fs.readFileSync(new URL('../articles.json', import.meta.url),'utf8'))
const sidebar = Object.entries(categories).map(([id, category]) => ({
  text: category.text,
  collapsed: true,
  items: [{text:'专题首页',link:'/'+id+'/'}, ...articles.filter(a=>a[0]===id).map(a=>({text:a[3],link:'/'+id+'/'+a[1]}))]
}))
export default defineConfig({
  lang: 'zh-CN',
  title: 'Tim’s Dev Notes',
  description: '游戏开发、引擎实践与工程技术笔记',
  base: '/Blog/',
  srcDir: 'content',
  cleanUrls: false,
  appearance: true,
  lastUpdated: false,
  markdown: { config(md) { md.set({html:false}) } },
  themeConfig: {
    nav: [{text:'首页',link:'/'},{text:'全部文章',link:'/articles'},{text:'专题',items:Object.entries(categories).map(([id,c])=>({text:c.text,link:'/'+id+'/'}))}],
    sidebar,
    search: {provider:'local', options:{miniSearch:{options:{tokenize: function (text) {
      const tokens = []
      for (const word of text.match(/\p{Script=Han}+|[\p{L}\p{N}_]+/gu) || []) {
        if (/^\p{Script=Han}/u.test(word)) {
          const chars = Array.from(word)
          tokens.push(...chars)
          for (let i=0;i<chars.length-1;i++) tokens.push(chars[i]+chars[i+1])
        } else tokens.push(word)
      }
      return tokens
    }}, searchOptions:{combineWith:'AND'}},locales:{root:{translations:{button:{buttonText:'搜索文章',buttonAriaLabel:'搜索文章'},modal:{noResultsText:'没有找到相关文章',resetButtonTitle:'清除搜索',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}}}}}},
    outline: {label:'本页目录',level:[2,3]},
    socialLinks: [{icon:'github',link:'https://github.com/h87545645/Blog'}],
    docFooter: {prev:'上一篇',next:'下一篇'},
    returnToTopLabel:'返回顶部',
    sidebarMenuLabel:'文章目录',
    darkModeSwitchLabel:'主题',
    lightModeSwitchTitle:'切换为浅色',
    darkModeSwitchTitle:'切换为深色',
    footer: {message:'独立技术笔记 · 保留历史记录，持续整理',copyright:'Tim’s Dev Notes'}
  }
})
