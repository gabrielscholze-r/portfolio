import React, { useState, useEffect } from 'react'
import { siteImageMapper } from '../../../util/util'
import { useLanguage } from '../../../context/Language.jsx'
import '../../projects/projectDetails/ProjectDetails.css'
import './SiteDetails.css'

function Compare({ before, after, title }) {
    const { t } = useLanguage()
    const [pos, setPos] = useState(50)

    return (
        <div className="sd-compare" style={{ '--pos': `${pos}%` }}>
            <img src={after} alt={`${title}, ${t("sites.newAlt")}`} className="sd-compare-img" />
            <img src={before} alt={`${title}, ${t("sites.oldAlt")}`} className="sd-compare-img sd-compare-before" />
            <span className="sd-compare-line"><span className="sd-compare-handle"><i className="bi bi-arrow-left-right" /></span></span>
            <span className="sd-compare-tag sd-compare-tag--before">{t("sites.before")}</span>
            <span className="sd-compare-tag sd-compare-tag--after">{t("sites.after")}</span>
            <input
                type="range"
                min="0"
                max="100"
                value={pos}
                onChange={e => setPos(Number(e.target.value))}
                className="sd-compare-range"
                aria-label={t("sites.compareLabel")}
            />
        </div>
    )
}

export default function SiteDetails({ data, domain, modal, onClose }) {
    const { t } = useLanguage()
    const [view, setView] = useState('desktop')
    const [shot, setShot] = useState(0)
    const [lightbox, setLightbox] = useState(null)

    const gallery = data.images.gallery.map(siteImageMapper)
    const mobile = siteImageMapper(data.images.mobile)
    const before = data.images.before && siteImageMapper(data.images.before)
    const views = ['desktop', 'mobile', ...(before ? ['compare'] : [])]

    useEffect(() => {
        if (!modal) return
        const onKey = (e) => { if (e.key === 'Escape') { if (lightbox) setLightbox(null); else onClose(); } }
        window.addEventListener('keydown', onKey)
        return () => window.removeEventListener('keydown', onKey)
    }, [modal, lightbox, onClose])

    // the story reads better in short paragraphs: up to 3 sentences each
    const sentences = data.advancedDescription
        .split(/\. (?=\p{Lu})/u)
        .map((s, i, arr) => (i < arr.length - 1 ? s + '.' : s))
    const paragraphs = []
    for (let i = 0; i < sentences.length; i += 3) paragraphs.push(sentences.slice(i, i + 3).join(' '))

    return (
        <>
            <div
                className={`pd-backdrop ${modal ? 'pd-backdrop--open' : ''}`}
                onClick={onClose}
            />
            <div className={`pd-window sd-window ${modal ? 'pd-window--open' : ''}`}>

                <div className="pd-titlebar">
                    <div className="ide-dots">
                        <span className="idot idot-red" onClick={onClose} style={{ cursor: 'pointer' }} />
                        <span className="idot idot-yellow" />
                        <span className="idot idot-green" />
                    </div>
                    <div className="pd-tabs">
                        <span className="pd-tab-active">
                            <i className="bi bi-globe2" />
                            <span className="sd-tab-domain">{domain}</span>
                        </span>
                    </div>
                    <span className="pd-close-x" onClick={onClose}>✕</span>
                </div>

                <div className="pd-body">

                    <div className="pd-code-panel sd-content">
                        <span className="sd-niche">{data.niche} · {data.year}</span>
                        <h2 className="sd-title">{data.title}</h2>
                        <a href={data.url} target="_blank" rel="noreferrer" className="sd-url">
                            <i className="bi bi-box-arrow-up-right" /> {domain}
                        </a>

                        <section className="sd-section">
                            <h3 className="sd-label sd-label--story">{t("sites.story")}</h3>
                            {paragraphs.map((p, i) => <p key={i} className="sd-text">{p}</p>)}
                        </section>

                        <section className="sd-section">
                            <h3 className="sd-label sd-label--built">{t("sites.built")}</h3>
                            <ul className="sd-list">
                                {data.highlights.map((h, i) => <li key={i}>{h}</li>)}
                            </ul>
                        </section>

                        <section className="sd-section">
                            <h3 className="sd-label sd-label--stack">{t("sites.stack")}</h3>
                            <div className="sd-chips">
                                {data.stack.map(s => <span key={s} className="sd-chip">{s}</span>)}
                            </div>
                        </section>
                    </div>

                    <div className="pd-preview-panel sd-preview-panel">
                        <div className="sd-views" role="tablist">
                            {views.map(v => (
                                <button
                                    key={v}
                                    role="tab"
                                    aria-selected={view === v}
                                    className={`sd-view-btn${view === v ? ' sd-view-btn--active' : ''}`}
                                    onClick={() => setView(v)}
                                >
                                    {t(`sites.view.${v}`)}
                                </button>
                            ))}
                        </div>

                        {view === 'desktop' && (
                            <>
                                <div className="pd-img-wrap" onClick={() => setLightbox(gallery[shot])} title={t("projects.expand")}>
                                    <img src={gallery[shot]} alt={`${data.title} ${t("sites.desktopAlt")} ${shot + 1}`} className="pd-img" />
                                    <div className="pd-img-overlay">
                                        <i className="bi bi-arrows-fullscreen" />
                                    </div>
                                </div>
                                <div className="sd-thumbs">
                                    {gallery.map((img, i) => (
                                        <button
                                            key={i}
                                            className={`sd-thumb${i === shot ? ' sd-thumb--active' : ''}`}
                                            onClick={() => setShot(i)}
                                            aria-label={`${t("sites.screen")} ${i + 1}`}
                                        >
                                            <img src={img} alt="" loading="lazy" />
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}

                        {view === 'mobile' && (
                            <div className="sd-phone-wrap">
                                <div className="sd-phone" onClick={() => setLightbox(mobile)} title={t("projects.expand")}>
                                    <img src={mobile} alt={`${data.title} ${t("sites.mobileAlt")}`} />
                                </div>
                            </div>
                        )}

                        {view === 'compare' && (
                            <>
                                <Compare before={before} after={gallery[0]} title={data.title} />
                                <span className="pd-preview-label">{t("sites.compareHint")}</span>
                            </>
                        )}

                        <div className="pd-links">
                            <a href={data.url} target="_blank" rel="noreferrer" className="pd-link">
                                <i className="bi bi-box-arrow-up-right" /> {t("sites.visitDomain")} {domain}
                            </a>
                            {data.github && (
                                <a href={data.github} target="_blank" rel="noreferrer" className="pd-link">
                                    <i className="bi bi-github" /> {t("projects.repository")}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="pd-statusbar">
                    <span className="pd-status-item">
                        <span className="lang-dot sd-live-dot" />
                        {t("sites.live")}
                    </span>
                    <span className="pd-status-item">{data.niche} · {data.year}</span>
                </div>
            </div>
            {lightbox && (
                <div className="pd-lightbox" onClick={() => setLightbox(null)}>
                    <img src={lightbox} alt={data.title} className="pd-lightbox-img" onClick={e => e.stopPropagation()} />
                    <span className="pd-lightbox-close" onClick={() => setLightbox(null)}>✕</span>
                </div>
            )}
        </>
    )
}
