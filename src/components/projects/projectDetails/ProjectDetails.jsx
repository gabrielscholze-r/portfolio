import Dialog, { Lightbox } from '../../common/Dialog'
import { useState } from 'react'
import './ProjectDetails.css'
import { useLanguage } from '../../../context/Language.jsx'

export default function ProjectDetails({ data, onClose, image, modal, meta }) {
    const { t } = useLanguage()
    const [lightbox, setLightbox] = useState(false)

    if (!modal) return null

    const sentences = data.advancedDescription
        .split(/\. (?=\p{Lu})/u)
        .map((s, i, arr) => (i < arr.length - 1 ? s + '.' : s))

    return (
        <Dialog title={data.title} className="pd-window" onClose={onClose}>
                <div className="pd-titlebar">
                    <div className="ide-dots">
                        <span className="idot idot-red"  onClick={onClose} style={{ cursor: 'pointer' }} />
                        <span className="idot idot-yellow" />
                        <span className="idot idot-green"  />
                    </div>
                    <div className="pd-tabs">
                        <span className="pd-tab-active">
                            <i className="bi bi-file-code" />
                            {data.title}.md
                        </span>
                    </div>
                    <button className="dialog-close" aria-label={t('common.close')} onClick={onClose}>✕</button>
                </div>

                <div className="pd-body">

                    <div className="pd-code-panel">
                        <div className="pd-line">
                            <span className="pd-kw">const</span>
                            {' '}
                            <span className="pd-var">project</span>
                            {' '}
                            <span className="pd-op">=</span>
                            {' {'}
                        </div>

                        <div className="pd-line pd-i1">
                            <span className="pd-prop">name</span>
                            <span className="pd-op">: </span>
                            <span className="pd-str">"{data.title}"</span>
                            <span className="pd-op">,</span>
                        </div>

                        <div className="pd-line pd-i1">
                            <span className="pd-prop">lang</span>
                            <span className="pd-op">: </span>
                            <span className="lang-dot pd-lang-dot" style={{ background: meta?.color }} />
                            <span className="pd-str">"{meta?.lang}"</span>
                            <span className="pd-op">,</span>
                        </div>

                        <div className="pd-line pd-i1">
                            <span className="pd-prop">description</span>
                            <span className="pd-op">:</span>
                        </div>

                        <div className="pd-line pd-i2">
                            <span className="pd-cmt">/**</span>
                        </div>
                        {sentences.map((s, i) => (
                            <div key={i} className="pd-line pd-i2">
                                <span className="pd-cmt"> * {s.trim()}</span>
                            </div>
                        ))}
                        <div className="pd-line pd-i2">
                            <span className="pd-cmt"> */</span>
                        </div>

                        <div className="pd-line">{'}'}</div>
                    </div>

                    <div className="pd-preview-panel">
                        <span className="pd-preview-label">{t("projects.preview")}</span>
                        <button className="pd-img-wrap" onClick={() => setLightbox(true)} aria-label={t("projects.expand")}>
                            <img src={image} alt={data.title} className="pd-img" />
                            <span className="pd-img-overlay">
                                <i className="bi bi-arrows-fullscreen" />
                            </span>
                        </button>

                        <div className="pd-links">
                            {data.github && (
                                <a href={data.github} target="_blank" rel="noreferrer" className="pd-link">
                                    <i className="bi bi-github" /> {t("projects.repository")}
                                </a>
                            )}
                            {data.videoPath && (
                                <a href={data.videoPath} target="_blank" rel="noreferrer" className="pd-link pd-link--yt">
                                    <i className="bi bi-youtube" /> {t("projects.demo")}
                                </a>
                            )}
                            {data.articlePath && (
                                <a href={data.articlePath} target="_blank" rel="noreferrer" className="pd-link">
                                    <i className="bi bi-file-earmark-text" /> {t("projects.article")}
                                </a>
                            )}
                        </div>
                    </div>
                </div>

                <div className="pd-statusbar">
                    <span className="pd-status-item">
                        <span className="lang-dot" style={{ background: meta?.color }} />
                        {meta?.lang}
                    </span>
                </div>
                {lightbox && (
                    <Lightbox title={data.title} image={image} onClose={() => setLightbox(false)} />
                )}
        </Dialog>
    )
}
