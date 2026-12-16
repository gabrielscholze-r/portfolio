import './DevlogTag.css'
import { useLanguage } from '../../../context/Language.jsx'

const tagStyles = {
    "Personal Projects": { color: "var(--green)", bg: "rgba(63,185,80,0.12)",   border: "rgba(63,185,80,0.3)"   },
    "Infrastructure":    { color: "var(--orange)", bg: "rgba(255,166,87,0.12)",  border: "rgba(255,166,87,0.3)"  },
    "Academics":         { color: "var(--purple)", bg: "rgba(227,179,65,0.12)",  border: "rgba(227,179,65,0.3)"  },
}

export default function DevlogTag({ tags }) {
    const { t } = useLanguage();

    return (
        <div className="devlog-tags">
            {tags.map((tag, idx) => {
                const s = tagStyles[tag] || tagStyles["Personal Projects"];
                return (
                    <span
                        key={idx}
                        className="devlog-tag"
                        style={{
                            '--tag-color': s.color,
                            '--tag-bg': s.bg,
                            '--tag-border': s.border,
                        }}
                    >
                        {t(`tag.${tag}`)}
                    </span>
                );
            })}
        </div>
    );
}
