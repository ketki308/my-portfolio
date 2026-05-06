import { personalInfo } from '../data/portfolioData'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <p className="footer-text">
        Designed & Built by{' '}
        <a href={personalInfo.github} target="_blank" rel="noreferrer">
          {personalInfo.name}
        </a>
      </p>
      <p className="footer-mono">
        &lt;made with React + Vite /&gt;
      </p>
    </footer>
  )
}