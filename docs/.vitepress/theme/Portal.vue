<script setup>
import {useData} from 'vitepress'
const {theme}=useData()
const sections=[
 ['开服入门','认识常用工具，在 MCSM 创建第一个实例。','M3 4h18v7H3zM3 14h18v7H3zM7 7.5h1M7 17.5h1'],
 ['网络与运维','查看端口分配、转发方案与故障排查流程。','M9 3h6v6H9zM2 16h6v6H2zM16 16h6v6h-6zM12 9v4M5 16v-3h14v3'],
 ['地图与官网','部署 BlueMap，编写和维护社团官网。','M2 5l7-3 6 3 7-3v17l-7 3-6-3-7 3zM9 2v17M15 5v17'],
 ['参与贡献','了解文档写法，认识维护这个知识库的成员。','M4 4h10M4 4v16h16V10M9 15l1-4L19 2l3 3-9 9z']
]
</script>
<template>
<main class="portal">
<section class="hero">
<div class="intro">
<small>SDUCRAFT　/　TECH DOCS</small>
<h1>方块山大<br><span>技术文档库</span></h1>
<p>山东大学 Minecraft 社团技术部的开服指南、运维手册与开发记录。</p>
<div class="actions"><a :href="theme.sidebar[0].items[0].link">快速开始　→</a><a :href="theme.sidebar[1].items[4].link">运维手册</a></div>
</div>
<svg class="campus" viewBox="0 0 220 154" shape-rendering="crispEdges" aria-hidden="true">
<defs>
<g id="pine"><path fill="#664937" d="M-2 0h4v-14h-4z"/><path fill="#236459" d="M-12-7v-6h4v-8h4v-7h8v7h4v8h4v6Z"/><path fill="#45a778" d="M-12-10v-3h4v-8h4v-7h4v18Z"/></g>
<g id="cloud" fill="#fff"><path d="M0 0h8v-4h7v-4h11v5h8v3h5v4H0Z"/></g>
</defs>
<path fill="#b8e7ef" d="M22 116V58h13V44h16V31h19V18h34V9h47v9h22v13h16v23h12v62Z"/>
<path fill="#ffe493" d="M156 45V21h24v24Z"/>
<use href="#cloud" x="16" y="44"/><use href="#cloud" x="174" y="50"/><use href="#cloud" x="68" y="26"/>
<path fill="#7bbdb0" d="M8 105V78h12v-9h11V57h10v11h15v11h93V66h15V53h11v15h24v12h12v25Z"/>
<path fill="#694439" d="M7 103H212v15h-12v9h-26v6h-26v8H76v-7H45v-7H20v-8H7Z"/>
<path fill="#9f6242" d="M7 103H212v10h-22v8h-26v5h-33v8H84v-7H51v-6H26v-7H7Z"/>
<path fill="#66b94f" d="M7 96h205v11h-19v5h-28v5H58v-6H27v-5H7Z"/>
<path fill="#a0d969" d="M7 96h205v5h-22v5h-31v5H63v-5H33v-5H7Z"/>
<g v-for="x in [27,44,173,192]" :key="x"><use href="#pine" :x="x" y="96"/></g>
<path fill="#b35139" d="M42 65h136v34H42Z"/>
<path fill="#753c38" d="M38 65v-4h7v-5h130v5h7v4Z"/>
<path fill="#f9d49a" d="M40 65h140v4H40zM40 81h140v2H40zM40 96h140v4H40z"/>
<g v-for="x in [47,57,67,77,137,147,157,167]" :key="x">
<g v-for="y in [71,86]" :key="y"><rect :x="x" :y="y" width="6" height="8" fill="#283d49"/><rect :x="x" :y="y+2" width="4" height="6" fill="#89bccc"/></g></g>
<path fill="#863d33" d="M87 99V50h9V36h28v14h9v49Z"/>
<path fill="#ec8950" d="M97 36h26v21H97Z"/>
<path fill="#53353a" d="M93 36v-4h7v-4h6v-4h8v4h6v4h7v4ZM82 61v-5h9v-4h10v-4h18v4h10v4h9v5Z"/>
<path fill="#f9e7bf" d="M84 61h52v6H84zM98 100V80h24v20Z"/>
<path fill="#253b42" d="M102 100V85h16v15Z"/>
<rect v-for="x in [88,96,120,128]" :key="x" :x="x" y="67" width="4" height="32" fill="#ffe5b3"/>
<path fill="#ffefce" d="M106 37h8v8h-8Z"/><path stroke="#603d36" d="M110 38v3h3"/>
<path fill="#cbb798" d="M84 99h52v4h6v5h6v8H72v-8h6v-5h6Z"/><path stroke="#fff0ca" stroke-width="2" d="M78 105h64M72 111h76M84 100h52"/>
<use href="#pine" x="35" y="106"/><use href="#pine" x="181" y="109"/>
</svg>
</section>
<h2>文档导航</h2>
<div class="topics">
<section v-for="([label,desc,path],i) in sections" :key="label">
<h3><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path :d="path"/></svg>{{label}}</h3>
<p>{{desc}}</p>
<a v-for="item in theme.sidebar[i].items" :key="item.link" :href="item.link">{{item.text}}<span>↗</span></a>
</section>
</div>
</main>
</template>
