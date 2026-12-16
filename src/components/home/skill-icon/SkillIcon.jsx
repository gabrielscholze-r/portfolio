import './SkillIcon.css'

export default function SkillBar({ icon, title, list, exp }) {
    return (
        <details className="skill-details" name="skill">
            <summary className="skill-row">
                <span className="skill-icon-wrap">
                    <i className={`${icon} skill-devicon`} aria-hidden="true" />
                </span>
                <span className="skill-info">
                    <span className="skill-header">
                        <span className="skill-name">{title}</span>
                        <span className="skill-pct">{exp}%</span>
                    </span>
                    <span className="skill-bar-track">
                        <span className="skill-bar-fill" style={{ width: `${exp}%` }} />
                    </span>
                </span>
                <i className="bi bi-chevron-down" aria-hidden="true" />
            </summary>
            <ul>
                {list.map(text => <li key={text}>{text}</li>)}
            </ul>
        </details>
    )
}
