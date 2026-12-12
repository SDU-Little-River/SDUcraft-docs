import {defineConfig} from 'vitepress'
import {readFileSync} from 'node:fs'
const repo='https://github.com/SDU-Little-River/SDUcraft-docs'
const sidebar=[
 ['入门与开服',['开服管服工具指南','开服管服工具指南'],['MCSM 实例部署','server_arch/env_cfg/mcsm/mcsm'],['导入 Docker 镜像','server_arch/env_cfg/mcsm/docker镜像上传']],
 ['网络与运维',['网络端口标准','sducraft服务器网络端口标准'],['FRP 公网转发','server_arch/env_cfg/frp/FRP-doc'],['Tailscale 与 mc-router','server_arch/env_cfg/tailscale/tailscale-mcrouter'],['PVE 网络转发','server_arch/env_cfg/pve/网络转发'],['服务器运维手册','sducraft服务器运维自救级别指南v1']],
 ['地图与官网',['BlueMap 部署','web/bluemap/bluemap'],['WordPress 发文','web/how-to-write-post/官网WordPress如何写一篇新文章'],['WordPress 开发','web/knowledge-for-wp-dev/page-dev']],
 ['参与贡献',['写作语法','other/syntax'],['贡献者','other/contributor']]
].map(([text,...entries])=>({text,collapsed:false,items:entries.map(([text,path])=>({text,link:'/'+path}))}))
export default defineConfig({
 lang:'zh-CN',title:'SDUcraft Docs',description:'山东大学 Minecraft 社团技术文档库，收录服务器运维、网络转发、地图与官网建设经验。',
 cleanUrls:true,lastUpdated:true,head:[['meta',{name:'robots',content:'noindex'}],['link',{rel:'icon',href:'/block.svg'}]],
 themeConfig:{logo:'/block.svg',sidebar,
 nav:[{text:'首页',link:'/'},{text:'运维手册',link:sidebar[1].items.at(-1).link},{text:'参与贡献',link:'/other/contributor'}],
 socialLinks:[{icon:'github',link:repo+'/tree/vitepress-preview'}],
 search:{provider:'local',options:{miniSearch:{options:{tokenize:s=>s.toLowerCase().match(/[\p{Script=Han}]|[a-z0-9_]+/gu)||[]},searchOptions:{combineWith:'AND',prefix:true}},translations:{button:{buttonText:'搜索文档',buttonAriaLabel:'搜索文档'},modal:{noResultsText:'未找到相关文档',resetButtonTitle:'清空',displayDetails:'显示摘要',backButtonTitle:'返回',footer:{selectText:'选择',navigateText:'切换',closeText:'关闭'}}}}},
 outline:{label:'本页目录',level:[2,3]},docFooter:{prev:'上一篇',next:'下一篇'},sidebarMenuLabel:'文档导航',outlineTitle:'本页目录',returnToTopLabel:'回到顶部',darkModeSwitchLabel:'深色模式',
 lastUpdated:{text:'最后修改'},editLink:{pattern:repo+'/edit/vitepress-preview/docs/:path',text:'在 GitHub 编辑此页'},
 footer:{message:'山东大学学生 Minecraft 社团 · 技术部',copyright:'SDUcraft Docs · 预览版'}},
 markdown:{config(md){
  md.core.ruler.before('normalize','legacy',state=>{
   state.src=state.src.replace(/^author@(\w+)\s*\n/,'').replace(/\]\(\.\/docs\//g,'](/')
    .replace(/^::: qa (?!<)/gm,'::: details ')
    .replace(/^\[author-card:(\w+)\]$/gm,'<Author name="$1" />')
  })
  const fence=md.renderer.rules.fence
  md.renderer.rules.fence=(ts,i,...args)=>ts[i].info.trim()==='mermaid'?
   '<Diagram data="'+encodeURIComponent(ts[i].content)+'" />':fence(ts,i,...args)
 }},
 transformPageData(page){
  const author=readFileSync('docs/'+page.filePath,'utf8').match(/^author@(\w+)/)?.[1]
  if(author)page.frontmatter.writer=author
 }
})
