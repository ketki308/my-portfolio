import { motion } from 'framer-motion'
import { FiDownload } from 'react-icons/fi'
import { personalInfo } from '../data/portfolioData'
import './About.css'

export default function About() {
  return (
    <section className="section" id="about">
      <motion.p
        className="section-label"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        01 / about
      </motion.p>

      <div className="about-grid">
        {/* Left: text */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <h2 className="section-title">
            Who am I<span className="accent">?</span>
          </h2>
          <p>{personalInfo.bio}</p>

          <a
            href={personalInfo.resume}
            className="btn-primary resume-btn"
            target="_blank"
            rel="noreferrer"
            download
          >
            <FiDownload /> Download Resume
          </a>
        </motion.div>

        {/* Right: terminal card */}
        <motion.div
          className="terminal-card"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          <div className="terminal-bar">
            <span /><span /><span />
            <p>ketki.sh</p>
          </div>
          <div className="terminal-body">
            <p><span className="t-key">name</span>      <span className="t-arrow">→</span> {personalInfo.name}</p>
            <p><span className="t-key">role</span>      <span className="t-arrow">→</span> {personalInfo.title}</p>
            <p><span className="t-key">focus</span>     <span className="t-arrow">→</span> Backend, AI, IoT</p>
            <p><span className="t-key">education</span> <span className="t-arrow">→</span> B.Tech CS</p>
            <p><span className="t-key">status</span>    <span className="t-arrow">→</span> <span className="accent">Open to opportunities</span></p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}