import { useLanguage } from '../../../context/Language'
import './SkillIcon.css'

export default function SkillIcon({ icon, title, context, description, link }) {
    const { lang } = useLanguage()
    return (
        <details className="skill-details" name="skill">
            <summary className="skill-row">
                <span className="skill-icon-wrap">
                    <i className={`${icon} skill-devicon`} aria-hidden="true" />
                </span>
                <span className="skill-info">
                    <span className="skill-name">{title}</span>
                    <span className="skill-context">{context}</span>
                </span>
                <i className="bi bi-chevron-down" aria-hidden="true" />
            </summary>
            <div className="skill-example">
                <p>{description}</p>
                {link && (
                    <a href={link} target="_blank" rel="noreferrer">
                        {lang === 'pt' ? 'Ver no GitHub' : 'View on GitHub'} <i className="bi bi-arrow-up-right" />
                    </a>
                )}
            </div>
        </details>
    )
}
