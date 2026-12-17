import { useLanguage } from '../../context/Language'

export default function HomeSection({ id, command, children }) {
    const { t } = useLanguage()

    return (
        <section id={id} className="home-section" tabIndex={-1} aria-labelledby={`${id}-title`}>
            <div className="section-cmd-header">
                <h2 id={`${id}-title`}>{t(`home.${id}`)}</h2>
                <span aria-hidden="true"><b>$</b> {command}</span>
            </div>
            {children}
        </section>
    )
}
