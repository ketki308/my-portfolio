import { motion } from 'framer-motion'
import { FiGithub, FiLinkedin, FiMail, FiExternalLink } from 'react-icons/fi'
import { personalInfo } from '../data/portfolioData'
import './Contact.css'

export default function Contact() {
  return (
    <section className="section" id="contact">
      <motion.p
        className="section-label"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        05 / contact
      </motion.p>

      <h2 className="section-title">
        Let's Connect<span className="accent">.</span>
      </h2>

      <div className="contact-grid">
        {/* Left: message */}
        <motion.div
          className="contact-text"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          <p>
            I'm currently open to <span className="accent">internships</span> and{' '}
            <span className="accent">full-time opportunities</span>. Whether you have
            a project in mind, a question, or just want to say hi — my inbox
            is always open.
          </p>

          <a href={`mailto:${personalInfo.email}`} className="contact-email">
            <FiMail />
            {personalInfo.email}
          </a>

          <div className="contact-socials">
            <a href={personalInfo.github} target="_blank" rel="noreferrer">
              <FiGithub /> GitHub
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noreferrer">
              <FiLinkedin /> LinkedIn
            </a>
            <a href={personalInfo.leetcode} target="_blank" rel="noreferrer">
              <FiExternalLink /> LeetCode
            </a>
          </div>
        </motion.div>

        {/* Right: quick form (mailto based — no backend needed) */}
        <motion.form
          className="contact-form"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          onSubmit={(e) => {
            e.preventDefault()
            const name    = e.target.name.value
            const message = e.target.message.value
            window.location.href = `mailto:${personalInfo.email}?subject=Hey ${personalInfo.name}! — from ${name}&body=${message}`
          }}
        >
          <div className="form-group">
            <label htmlFor="name">Your Name</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="John Doe"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              placeholder="I'd love to work with you on..."
              required
            />
          </div>

          <button type="submit" className="btn-primary submit-btn">
            Send Message <FiMail />
          </button>
        </motion.form>
      </div>
    </section>
  )
}