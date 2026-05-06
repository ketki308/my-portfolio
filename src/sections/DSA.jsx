import { motion } from 'framer-motion'
import { FiExternalLink } from 'react-icons/fi'
import { dsaStats, personalInfo } from '../data/portfolioData'
import './DSA.css'

const platforms = [
  {
    name: "LeetCode",
    color: "#ffa116",
    url: personalInfo.leetcode,
    stats: [
      { label: "Solved", value: dsaStats.leetcode.solved },
      { label: "Note",   value: dsaStats.leetcode.note   },
    ]
  },
  {
    name: "Codeforces",
    color: "#1f8fff",
    url: personalInfo.codeforces,
    stats: [
      { label: "Status", value: dsaStats.codeforces.note },
    ]
  },
]

export default function DSA() {
  return (
    <section className="section" id="dsa">
      <motion.p
        className="section-label"
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        04 / dsa & cp
      </motion.p>

      <h2 className="section-title">
        Competitive Programming<span className="accent">.</span>
      </h2>

      <div className="dsa-grid">
        {platforms.map((platform, i) => (
          <motion.div
            key={platform.name}
            className="dsa-card"
            style={{ '--platform-color': platform.color }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
          >
            <div className="dsa-card-header">
              <div className="dsa-dot" />
              <h3>{platform.name}</h3>
              <a href={platform.url} target="_blank" rel="noreferrer">
                <FiExternalLink />
              </a>
            </div>

            <div className="dsa-stats">
              {platform.stats.map(stat => (
                <div key={stat.label} className="dsa-stat">
                  <span className="dsa-value">{stat.value}</span>
                  <span className="dsa-label">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}