import DefaultTheme from 'vitepress/theme'
import {h,onMounted,ref} from 'vue'
import {useData} from 'vitepress'
import './style.css'
const avatars=import.meta.glob('../../../source/image/author/*',{eager:true,import:'default'})
const Author=({name})=>h('a',{href:'/other/contributor',class:'byline'},[h('img',{src:Object.entries(avatars).find(([path])=>path.includes('/'+name+'.'))?.[1],alt:''}),name])
export default {
 extends:DefaultTheme,
 Layout(){const {frontmatter}=useData();return h(DefaultTheme.Layout,null,{'doc-before':()=>frontmatter.value.writer?h(Author,{name:frontmatter.value.writer}):null})},
 enhanceApp({app}){
  app.component('Author',Author)
  app.component('Diagram',{props:['data'],setup(props){
   const root=ref(),code=decodeURIComponent(props.data)
   onMounted(async()=>{const {default:m}=await import('mermaid');m.initialize({startOnLoad:false,securityLevel:'strict'});const {svg}=await m.render('networkDiagram',code);root.value.innerHTML=svg})
   return ()=>h('div',{ref:root,style:'overflow:auto'},[h('pre',code)])
  }})
 }
}
