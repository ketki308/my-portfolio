import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      {/* animated grid background */}
      <div className="hero-grid" />

      <div className="hero-content">
        <motion.p
          className="hero-greeting"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <span className="blink">▋</span> Hello, world. I'm
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          Ketki<span className="accent">.</span>
        </motion.h1>

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          Backend developer & CS student building{' '}
          <span className="accent">smart systems</span> — Spring Boot,
          AI, IoT & beyond.
        </motion.p>

        <motion.div
          className="hero-actions"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <a href="#projects" className="btn-primary">View Projects</a>
          <a href="#contact" className="btn-ghost">Contact Me</a>
        </motion.div>

        <motion.div
          className="hero-socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <a href="https://github.com/ketki308" target="_blank" rel="noreferrer"><FiGithub /></a>
          <a href="https://www.linkedin.com/in/ketki-jain-536a162a0/" target="_blank" rel="noreferrer"><FiLinkedin /></a>
          <a href="mailto:jainketki08@gmail.com"><FiMail /></a>
        </motion.div>
      </div>
    </section>
  )
}