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
<svg class="campus" viewBox="0 0 320 218" role="img" aria-label="山东大学中心校区校门方块建筑插画" shape-rendering="crispEdges">
<defs>
 <pattern id="leaf" width="16" height="16" patternUnits="userSpaceOnUse">
  <rect width="16" height="16" fill="#498c39"/>
  <path fill="#65a936" d="M0 0h8v4H4v4H0ZM8 8h4v4H8Z"/>
  <path fill="#317236" d="M4 8h4v8H4ZM12 4h4v4h-4Z"/>
 </pattern>
 <pattern id="earth" width="24" height="16" patternUnits="userSpaceOnUse">
  <rect width="24" height="16" fill="#875235"/>
  <path fill="#643e2f" d="M0 0h6v4H0ZM12 8h8v4h-8ZM4 12h4v4H4Z"/>
  <path fill="#b77a4d" d="M8 4h8v4H8ZM20 12h4v4h-4Z"/>
 </pattern>
 <g id="tree">
  <rect x="-5" y="-36" width="10" height="36" fill="#754a30"/>
  <path fill="#503424" d="M1 0v-36h4V0ZM-4-4v-12h2v12Z"/>
  <path fill="#215535" d="M-19-17v-25h6v-10h27v10h6v25Z"/>
  <path fill="url(#leaf)" d="M-19-17v-25h7v-11H7v11h5v25Z"/>
  <path fill="#82bd47" d="M-19-42h7v-11H8v4H-8v11h-11Z"/>
  <path fill="#357434" d="M13-29h5v6h-5ZM9-46h4v5H9Z"/>
 </g>
 <g id="brick">
  <path fill="#8c4137" d="M31 82h44v73H31Z"/>
  <path fill="url(#masonry)" d="M31 83h36v72H31Z"/>
  <path fill="#693533" d="M67 86h8v68h-8Z"/>
  <path fill="#643432" d="M30 86h46v5H30Z"/>
  <path fill="#f3cf96" d="M28 80h50v6H28ZM32 145h36v4H32Z"/>
  <path fill="#b16a49" d="M27 74h51v6H27Z"/>
  <path fill="#743333" d="M29 69h46v5H29Z"/>
  <path fill="#fff1c9" d="M25 65h55v5H25ZM28 76h50v2H28Z"/>
  <path fill="#633537" d="M25 65v-4h6v-4h9v-4h25v4h9v4h6v4Z"/>
  <path fill="#a44f3a" d="M31 61v-4h10v-4h17v4h8v4Z"/>
  <path fill="#6d302b" d="M40 139V98h19v41Z"/>
  <path fill="#d87e59" d="M42 139v-39h17v39Z"/>
  <path fill="#f1c396" d="M29 149h48v6H29Z"/>
  <path fill="#917567" d="M27 155h52v4H27Z"/>
 </g>
 <pattern id="masonry" width="12" height="8" patternUnits="userSpaceOnUse">
  <rect width="12" height="8" fill="#be5b41"/>
  <path fill="#d07250" d="M0 0h9v3H0ZM5 4h7v3H5Z"/>
 </pattern>
 <pattern id="fence" width="5" height="18" patternUnits="userSpaceOnUse"><rect width="2" height="18" fill="#30494c"/></pattern>
 <g id="cloud" fill="#fffcf1"><path d="M0 0v-5h10v-5h9v-6h17v7h9v4h10v5Z"/></g>
</defs>
<path fill="#b1e5f1" d="M13 144V85h18V60h23V38h34V24h33V14h86v9h40v13h22v20h21v29h14v59Z"/>
<path fill="#ffdf88" d="M213 57V27h32v30Z"/>
<use href="#cloud" x="62" y="50"/><use href="#cloud" x="175" y="38"/><use href="#cloud" x="233" y="57"/>
<path fill="#89c8b3" d="M13 143V94h19V76h66v-9h14v-9h20v9h10v9h21V62h30v10h90v24h21v47Z"/>
<path fill="url(#earth)" d="M7 152H313v22h-12v9h-26v8h-26v7h-32v9H103v-9H71v-7H45v-8H19v-9H7Z"/>
<path fill="#508931" d="M7 153h306v12h-12v9h-26v8h-26v7h-32v7H103v-7H71v-7H45v-8H19v-9H7Z"/>
<path fill="#8bc36a" d="M7 141h306v18h-12v7h-34v8H52v-8H18v-7H7Z"/>
<path fill="#4a8956" d="M18 166h34v8h215v-8h34v6h-26v9H44v-9H18Z"/>
<path fill="#ccc9bf" d="M143 132h34l39 28h43v8h20v8h-30v7h-32v7H103v-7H71v-7H41v-8h20v-8h43Z"/>
<path fill="none" stroke="#a9a599" d="M160 137V190M146 147l-30 43M174 147l30 43M120 155l-51 26M200 155l51 26"/>
<path fill="#9c9b95" d="M71 176h178v2H71ZM94 165h132v2H94ZM107 156h106v2H107Z"/>
<g v-for="side in [0,1]" :key="side" :transform="side?'translate(320 0) scale(-1 1)':''">
 <use href="#tree" x="21" y="146"/><use href="#tree" x="88" y="141"/>
 <use href="#tree" transform="translate(117 141) scale(.77)"/><use href="#tree" transform="translate(137 138) scale(.53)"/>
 <path fill="url(#fence)" d="M75 130h42v20H75Z"/>
 <path stroke="#30494c" stroke-width="3" d="M74 131h43M74 146h43"/>
 <path fill="#a0503b" d="M73 149h45v6H73ZM112 125h9v30h-9Z"/>
 <path fill="#fff1cb" d="M110 123h13v4h-13Z"/>
 <path fill="#472827" d="M75 93h9v57l-9 8Z"/>
 <path fill="#954833" d="M75 94h7v9h-7ZM75 112h7v9h-7ZM75 130h7v9h-7Z"/>
 <use href="#brick"/>
 <path fill="#483732" d="M43 110h13v18H43ZM47 103h5v8h-5Z"/>
 <path fill="#ed9124" d="M45 113h9v12h-9Z"/>
 <path fill="#fff49e" d="M46 114h6v8h-6Z"/>
 <path fill="#298557" d="M6 148h9v-7h13v5h6v10H6Z"/>
 <path fill="#99cf54" d="M6 148h9v-7h13v5H17v5H6Z"/>
</g>
<path fill="#753833" d="M66 84h188v9H66Z"/>
<path fill="#fff1cb" d="M65 68h190v5H65ZM66 83h188v4H66Z"/>
<path fill="#b0563c" d="M65 73h190v10H65Z"/>
<rect x="97" y="55" width="126" height="45" fill="#60272b"/>
<rect x="97" y="53" width="126" height="44" fill="#9c302a"/>
<rect x="100" y="56" width="120" height="38" fill="#932a27" stroke="#f0bc6d" stroke-width="1.5"/>
<text x="161" y="84" text-anchor="middle" fill="#ffdf8b" font-size="25" font-weight="bold" letter-spacing="3" font-family="STKaiti,KaiTi,'Noto Serif CJK SC',serif" shape-rendering="geometricPrecision">山东大学</text>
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
