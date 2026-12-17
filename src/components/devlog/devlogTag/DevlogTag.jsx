import './DevlogTag.css'
import { useLanguage } from '../../../context/Language.jsx'

export default function DevlogTag({ tags }) {
    const { t } = useLanguage()

    return (
        <div className="devlog-tags">
            {tags.map(tag => <span className="devlog-tag" key={tag}>{t(`tag.${tag}`)}</span>)}
        </div>
    )
}
