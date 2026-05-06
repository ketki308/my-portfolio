import { motion } from 'framer-motion'
import { skills } from '../data/portfolioData'
import './Skills.css'

export default function Skills() {
  return (
    <section className="section" id="skills">
      <motion.p
        className="section-label"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        02 / skills
      </motion.p>

      <h2 className="section-title">
        Tech Stack<span className="accent">.</span>
      </h2>

      <div className="skills-grid">
        {skills.map((group, i) => (
          <motion.div
            key={group.category}
            className="skill-card"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
          >
            <p className="skill-category">{group.category}</p>
            <div className="skill-tags">
              {group.items.map(item => (
                <span key={item} className="skill-tag">{item}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}