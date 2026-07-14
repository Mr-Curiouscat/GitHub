import React from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowDownRight, ArrowUpRight, Mail, Sparkles, Layers3, Aperture, Cpu} from 'lucide-react';
import './style.css';

const projects=[
  {n:'01',title:'vivo X300',type:'发布会 · Keynote视觉',cls:'p1'},
  {n:'02',title:'vivo Global Tech',type:'海外媒体技术大会',cls:'p2'},
  {n:'03',title:'vivo V70FE',type:'产品发布 · 视觉系统',cls:'p3'},
  {n:'04',title:'MIDEA',type:'品牌视觉 · Keynote',cls:'p4'},
];
const skills=[
  {icon:Aperture,no:'01',title:'品牌与视觉设计',en:'BRAND & VISUAL',text:'从概念到落地，建立有辨识度且可持续延展的品牌视觉语言。'},
  {icon:Layers3,no:'02',title:'发布会 Keynote',en:'EVENT KEYNOTE',text:'统筹产品叙事、视觉节奏与动态呈现，让复杂信息被清晰感知。'},
  {icon:Cpu,no:'03',title:'AI 创意工作流',en:'AI-DRIVEN DESIGN',text:'将生成式 AI 融入研究、概念探索与视觉生产，拓宽创意边界。'},
];

function App(){return <main>
  <section className="hero" id="top">
    <div className="hero-media"><video autoPlay muted loop playsInline poster="/assets/hero.jpg"><source src="/assets/hero.mp4" type="video/mp4"/></video><div className="orb"/></div>
    <nav><a className="brand" href="#top">QJC<sup>®</sup></a><div className="navlinks"><a href="#about">关于</a><a href="#work">项目</a><a href="#ability">能力</a></div><a className="contact-pill" href="mailto:hello@designer.com">联系我 <ArrowUpRight size={17}/></a></nav>
    <div className="hero-copy"><div className="hero-identity"><strong>邱家昌</strong><span>QIU JIACHANG</span></div><p className="eyebrow"><span/> VISUAL / AI / BRAND DESIGNER</p><h1>设计视觉，<br/>也设计<span>可能性。</span></h1><div className="hero-bottom"><p>视觉设计师 / AI 设计师 / 品牌设计师<br/>以策略为起点，以视觉为语言。</p><a href="#work" className="circle-btn"><ArrowDownRight/></a></div></div>
    <div className="scroll">SCROLL TO EXPLORE <i/></div>
  </section>

  <section className="about wrap" id="about"><div className="section-tag">[ 01 · ABOUT ]</div>
    <div className="about-grid"><div><h2>不止于“好看”，<br/>我更关心设计如何<br/><em>创造价值。</em></h2><div className="portrait"><div className="portrait-glow"/><span>AVAILABLE<br/>FOR SELECTED<br/>PROJECTS</span></div></div>
      <div className="bio"><div className="bio-name"><small>ABOUT THE DESIGNER</small><h3>邱家昌 <span>QIU JIACHANG</span></h3></div><p className="lead">你好，我是邱家昌，一名视觉 / AI / 品牌设计师，专注于创造清晰、有力并具有前瞻性的视觉体验。</p><p>拥有广告公司与电商品牌的跨领域经验，参与 vivo、美的等品牌项目。擅长从复杂信息中提炼核心叙事，将策略、审美与新技术转化为令人印象深刻的作品。</p><div className="meta"><div><small>LOCATION</small><b>China · 中国</b></div><div><small>FOCUS</small><b>Brand / Keynote / AI</b></div><div><small>CONTACT</small><a href="mailto:hello@designer.com">hello@designer.com</a></div></div></div>
    </div>
    <div className="stats"><div><b>06<sup>+</sup></b><span>年设计经验</span></div><div><b>40<sup>+</sup></b><span>品牌项目</span></div><div><b>20<sup>+</sup></b><span>大型发布会</span></div><div><b>∞</b><span>保持好奇</span></div></div>
  </section>

  <section className="work wrap" id="work"><div className="title-row"><div><div className="section-tag">[ 02 · SELECTED WORK ]</div><h2>精选项目</h2></div><p>跨越品牌、产品与发布会的视觉实践。<br/>每一个项目，都是一次对问题的重新定义。</p></div>
    <div className="projects">{projects.map((p,i)=><article className={'project '+p.cls} key={p.title}><div className="project-art"><span className="gridline"/>{i===0&&<div className="device">X300</div>}{i===1&&<div className="sphere"/>}{i===2&&<div className="glass">V70</div>}{i===3&&<div className="ribbon">M</div>}<a href="#contact"><ArrowUpRight/></a></div><div className="project-info"><span>{p.n}</span><h3>{p.title}</h3><p>{p.type}</p></div></article>)}</div>
  </section>

  <section className="ability wrap" id="ability"><div className="title-row"><div><div className="section-tag">[ 03 · CAPABILITIES ]</div><h2>我的优势</h2></div><p>让审美、策略与效率同时发生。<br/>在变化中，持续寻找更优解。</p></div><div className="skill-grid">{skills.map(s=><article key={s.no}><div className="skill-top"><s.icon/><span>{s.no}</span></div><small>{s.en}</small><h3>{s.title}</h3><p>{s.text}</p><ArrowUpRight className="arr"/></article>)}</div></section>

  <footer id="contact"><div className="noise"/><div className="footer-inner"><p className="eyebrow"><span/> HAVE A PROJECT IN MIND?</p><h2>让我们一起，<br/>创造<span>下一件作品。</span></h2><a className="mail" href="mailto:hello@designer.com"><Mail/> hello@designer.com <ArrowUpRight/></a></div><div className="footer-nav"><span>© 2026 DESIGN PORTFOLIO</span><div><a href="#">BEHANCE ↗</a><a href="#">LINKEDIN ↗</a><a href="#top">BACK TO TOP ↑</a></div></div></footer>
  <div className="cursor-dot"/>
</main>}
createRoot(document.getElementById('root')).render(<App/>);
