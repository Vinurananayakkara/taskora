import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Command, Menu, X } from "lucide-react";
import { useState } from "react";
import keyboardHero from "./assets/taskora-keyboard-hero.jpeg";

export default function IntroLandingPage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <main className="taskora-intro">
      <header className="taskora-intro-header">
        <a href="/" className="taskora-intro-brand" aria-label="Taskora home">
          <span className="taskora-intro-mark"><Command size={17} /></span>
          <span>TASKORA</span>
        </a>

        <nav className={`taskora-intro-nav ${menuOpen ? "is-open" : ""}`} aria-label="Main navigation">
          <a href="#story" onClick={() => setMenuOpen(false)}>THE VISION</a>
          <a href="#features" onClick={() => setMenuOpen(false)}>FEATURES</a>
          <a href="/home" onClick={() => setMenuOpen(false)}>EXPLORE TASKORA</a>
        </nav>

        <a className="taskora-intro-login" href="/app">OPEN WORKSPACE <ArrowUpRight size={14} /></a>
        <button className="taskora-intro-menu" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation" : "Open navigation"}>
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </header>

      <section className="taskora-intro-hero" style={{ backgroundImage: `url(${keyboardHero})` }}>
        <div className="taskora-intro-shade" />
        <motion.div
          className="taskora-intro-copy"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
        >
          <span className="taskora-intro-kicker"><i /> A MORE THOUGHTFUL WAY TO WORK</span>
          <h1>Taskora</h1>
          <p>Plan clearly. Work together. Deliver more.</p>
          <div className="taskora-intro-actions">
            <a href="/home" className="taskora-intro-button taskora-intro-primary">EXPLORE TASKORA <ArrowRight size={15} /></a>
            <a href="/app" className="taskora-intro-button taskora-intro-secondary">OPEN WORKSPACE</a>
          </div>
        </motion.div>
        <div className="taskora-intro-bottomline">
          <span>PLAN WITH INTENTION</span><i /><span>MOVE WITH CLARITY</span><i /><span>DELIVER TOGETHER</span>
        </div>
        <a className="taskora-intro-scroll" href="#story" aria-label="Scroll to discover Taskora">SCROLL TO DISCOVER <span>↓</span></a>
      </section>

      <section className="taskora-intro-story" id="story">
        <span className="taskora-intro-story-label">ONE SPACE. EVERY POSSIBILITY.</span>
        <h2>Make room for <em>meaningful work.</em></h2>
        <p>From the first idea to the final milestone, bring every moving part together in one calm, connected workspace.</p>
        <a href="/home">DISCOVER THE TASKORA EXPERIENCE <ArrowUpRight size={15} /></a>
      </section>

      <section className="taskora-intro-features" id="features">
        <span>THE TASKORA EXPERIENCE</span>
        <div><h3>Everything in place.<br /><em>Progress in motion.</em></h3><a href="/app">ENTER YOUR WORKSPACE <ArrowRight size={15} /></a></div>
      </section>
    </main>
  );
}
