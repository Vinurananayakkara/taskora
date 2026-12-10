import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, ChevronDown, Command, Layers3, Menu, MessageSquare, MoveUpRight, ShieldCheck, Sparkles, Workflow, X } from 'lucide-react';
import { useState } from 'react';
import HeroWaterDrops from '../../components/3d/HeroWaterDrops';
import humanSculpture from './assets/taskora-human-sculpture-cutout.png';
import Kanban3D from './components/Kanban3D';
import { cardTilt, sceneTilt } from './components/tilt';
import { ResourcePanel, VelocityPanel } from './components/FloatingPanels';

const features = [
  { icon: Workflow, number: '01', title: 'Plan every task', description: 'Break projects into clear tasks, set priorities and keep the next action visible.' },
  { icon: Layers3, number: '02', title: 'Track real progress', description: 'Use project views and Kanban boards to understand what is moving and what needs attention.' },
  { icon: MessageSquare, number: '03', title: 'Work better together', description: 'Give teammates clear ownership, shared context and one place to coordinate work.' },
];

const solutions = [
  { title: 'For project teams', detail: 'Coordinate owners, deadlines and deliverables without losing the bigger picture.', tag: 'PROJECT MANAGEMENT' },
  { title: 'For agile workflows', detail: 'Move work through clear stages and spot bottlenecks before they slow you down.', tag: 'KANBAN & SPRINTS' },
  { title: 'For personal productivity', detail: 'Turn your daily priorities into a focused plan you can actually finish.', tag: 'PERSONAL TASKS' },
];

export default function LandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const reveal = reduceMotion ? {} : { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.18 }, transition: { duration: 0.65 } };

  return (
    <main className="landing-shell">
      <header className="site-header">
        <nav className={`desktop-nav ${menuOpen ? 'nav-open' : ''}`} aria-label="Main navigation">
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a><a href="#features" onClick={() => setMenuOpen(false)}>Features</a><a href="#solutions" onClick={() => setMenuOpen(false)}>Solutions</a>
        </nav>
        <a href="#home" className="brand-mark" aria-label="Taskora home"><span>TASKORA</span></a>
        <div className="header-actions"><a className="header-cta" href="/app">Login</a></div>
        <button className="mobile-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? 'Close menu' : 'Open menu'}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-atmosphere" />
        <div className="hero-copy">
          <motion.div className="hero-kicker" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}><span className="kicker-dot" /> ONE WORKSPACE FOR YOUR BEST WORK</motion.div>
          <motion.h1 initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.08 }}>Where Teams Transform Ideas <span>Into Real Progress</span></motion.h1>
          <motion.p initial={reduceMotion ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.18 }}>Collaborate better, track progress, and turn ideas into results.</motion.p>
          <motion.div className="hero-actions" initial={reduceMotion ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.28 }}><a className="button button-dark" href="/app">Get started <ArrowUpRight size={16} /></a><a className="button button-outline" href="#features">Book a demo <ArrowRight size={16} /></a></motion.div>
        </div>

        <div className="hero-stage">
          <div className="stage-glow stage-glow-a" /><div className="stage-glow stage-glow-b" />
          <div className="integration-chip chip-drive"><span className="integration-glyph drive-glyph">▲</span><small>Drive</small></div>
          <div className="integration-chip chip-chat"><span className="integration-glyph chat-glyph">✳</span><small>Team chat</small></div>
          <div className="integration-chip chip-mail"><span className="integration-glyph mail-glyph">M</span><small>Mail</small></div>
          <div className="integration-chip chip-flow"><span className="integration-glyph flow-glyph">↗</span><small>Workflows</small></div>
          <div className="hero-human-art" aria-label="Vibrant liquid-art human sculpture">
            <img src={humanSculpture} alt="Sculptural human head with vivid orange, pink and cyan liquid artwork" />
          </div>
          <HeroWaterDrops />
          <div className="hero-floor" />
          <ResourcePanel />
          <VelocityPanel />
        </div>
        <div className="scroll-cue"><span /> SCROLL TO EXPLORE <ChevronDown size={14} /></div>
      </section>

      <section className="landscape-showcase" id="origins" {...sceneTilt}>
        <div className="landscape-topline">
          <span className="landscape-brand"><span className="landscape-brand-mark"><Command size={16} /></span> TASKORA</span>
          <span className="landscape-edition">A CLEARER WAY TO WORK · EST. 2026</span>
        </div>
        <div className="landscape-body">
        <motion.div className="landscape-copy" {...reveal}>
          <span className="landscape-kicker"><i /> ONE SPACE. EVERY POSSIBILITY.</span>
          <h2>Make room for<br /><em>meaningful work.</em></h2>
          <p>From the first idea to the final milestone, bring every moving part together in one calm, connected workspace.</p>
          <div className="landscape-actions">
            <a className="landscape-button landscape-button-primary" href="/app">Explore your workspace <ArrowRight size={15} /></a>
            <a className="landscape-button landscape-button-ghost" href="#features">Discover Taskora <ArrowUpRight size={15} /></a>
          </div>
        </motion.div>
        <Kanban3D />
        </div>
        <div className="landscape-bottomline">
          <span>PLAN WITH INTENTION</span><span className="landscape-bottom-divider" /><span>MOVE WITH CLARITY</span><span className="landscape-bottom-divider" /><span>DELIVER TOGETHER</span>
        </div>
      </section>

      <section className="intro-band" id="features">
        <motion.div {...reveal} className="section-intro"><span className="section-label">THE TASKORA DIFFERENCE</span><h2>Your work, in sync.<br /><span>Your goals, in reach.</span></h2><p>Taskora brings projects, priorities and people together, giving every team a clearer way to plan, execute and deliver.</p></motion.div>
        <div className="feature-grid">{features.map(({ icon: Icon, number, title, description }, index) => <motion.article {...reveal} transition={{ duration: 0.6, delay: index * 0.08 }} className="feature-card" key={number} {...cardTilt}><div className="feature-card-top"><span className="feature-icon"><Icon size={21} /></span><span className="feature-number">{number}</span></div><h3>{title}</h3><p>{description}</p><span className="feature-arrow"><ArrowUpRight size={18} /></span></motion.article>)}</div>
      </section>

      <section className="solutions-section" id="solutions">
        <motion.div {...reveal} className="solutions-heading"><div><span className="section-label">ONE WORKSPACE, MANY POSSIBILITIES</span><h2>A simpler way to<br /> <span>manage the work.</span></h2></div><p>From your daily to-do list to multi-stage team projects, keep every moving piece connected.</p></motion.div>
        <div className="solution-list">{solutions.map((solution, index) => <motion.article {...reveal} className="solution-row" key={solution.title}><span className="solution-index">0{index + 1}</span><div><span className="solution-tag">{solution.tag}</span><h3>{solution.title}</h3><p>{solution.detail}</p></div><span className="solution-arrow"><MoveUpRight size={22} /></span></motion.article>)}</div>
      </section>

      <section className="cta-section" id="get-started">
        <div className="cta-orb cta-orb-one" /><div className="cta-orb cta-orb-two" />
        <motion.div {...reveal} className="cta-content"><span className="section-label">YOUR NEXT CHAPTER STARTS HERE</span><h2>Make progress.<br /><span>Without the chaos.</span></h2><p>Bring your tasks, projects and team into one focused workspace.</p><a className="button button-mint" href="/app">Get started with Taskora <ArrowUpRight size={17} /></a><div className="cta-trust"><ShieldCheck size={15} /> Built for clarity, designed for momentum</div></motion.div>
        <div className="cta-decoration"><div className="deco-ring ring-one" /><div className="deco-ring ring-two" /><div className="deco-core"><Sparkles size={38} /></div></div>
      </section>

      <footer className="site-footer"><a href="#home" className="footer-brand"><span className="brand-symbol"><Command size={17} /></span>TASKORA</a><span>Plan clearly. Work together. Deliver more.</span><span>© {new Date().getFullYear()} Taskora</span></footer>
    </main>
  );
}
