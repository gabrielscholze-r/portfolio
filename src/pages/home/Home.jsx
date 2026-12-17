import { Link } from 'react-router-dom'
import TerminalPrompt from './TerminalPrompt'
import './Home.css'
import Skills from '../../components/home/skills/Skills'
import Professional from '../../components/home/professional/Professional'
import Education from '../../components/home/education/Education'
import Certifications from '../../components/home/certifications/Certifications'
import me from '../../assets/img/gabrielscholzerosa.avif'
import { useLanguage } from '../../context/Language.jsx'

export default function Home() {
  const { lang, t } = useLanguage()

  return (
    <div className="home-page">

      <section className="hero-section" id="whoami" tabIndex={-1}>
        <div className="terminal-window">
          <div className="terminal-titlebar">
            <div className="terminal-dots">
              <span className="tdot tdot-red"></span>
              <span className="tdot tdot-yellow"></span>
              <span className="tdot tdot-green"></span>
            </div>
            <span className="terminal-title-text">gabriel@portfolio: ~/about</span>
          </div>
          <div className="terminal-body">
            <p className="terminal-prompt-line">
              <span className="t-user">gabriel@portfolio</span>
              <span className="t-sep">:</span>
              <span className="t-dir">~/about</span>
              <span className="t-dollar">$</span>
              {' '}<span className="t-cmd">whoami</span>
            </p>
            <div className="hero-content">
              <div className="hero-image-col">
                <img src={me} alt="Gabriel Scholze Rosa" className="profile-pic" />
              </div>
              <div className="hero-info-col">
                <h1 className="hero-name">
                  Gabriel Scholze Rosa<span aria-hidden="true" className="blink-cursor">_</span>
                </h1>
                <p className="hero-role">{t("home.role")}</p>
                <p className="hero-bio">
                  {lang === 'pt' ? (
                    <>Na Sumersoft, liderei o desenvolvimento de um sistema de empréstimos com <strong>C# (.NET) e React</strong> para clientes dos EUA. Também trabalhei com <strong>Java</strong> na Celepar. Automatizei o deploy deste portfólio com <strong>GitHub Actions</strong>.</>
                  ) : (
                    <>At Sumersoft, I led development of a loan management system for US clients using <strong>C# (.NET) and React</strong>. I also worked with <strong>Java</strong> at Celepar. I automated deployment of this portfolio with <strong>GitHub Actions</strong>.</>
                  )}
                </p>
                <div className="hero-tags">
                  {['C# .NET', 'React', 'Java', 'SQL Server', 'CI/CD'].map(tech => (
                    <span className="htag" key={tech}>{tech}</span>
                  ))}
                </div>
                <div className="hero-actions">
                  <Link to="/projects" className="hero-primary">
                    {t('home.projects')} <i className="bi bi-arrow-right" />
                  </Link>
                  <a href="/assets/Cv.pdf" download>
                    <i className="bi bi-download" /> {t('home.cv')}
                  </a>
                  <a href="#experience" className="experience-link">
                    {t('home.experience')} <i className="bi bi-arrow-down" />
                  </a>
                </div>
              </div>
            </div>
            <TerminalPrompt />
          </div>
        </div>
      </section>

      <Professional />
      <Skills />
      <Education />
      <Certifications />
    </div>
  )
}
