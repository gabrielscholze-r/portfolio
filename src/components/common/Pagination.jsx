import { useLanguage } from '../../context/Language'
import './Pagination.css'

export default function Pagination({ page, pages, onChange }) {
    const { t } = useLanguage()
    if (pages <= 1) return null

    return (
        <div className="carousel-nav">
            <button className="carousel-btn" aria-label={t('page.prev')}
                onClick={() => onChange(page - 1)} disabled={page === 0}>
                <i className="bi bi-chevron-left" />
            </button>
            {Array.from({ length: pages }, (_, index) => (
                <button key={index} className="carousel-dot" onClick={() => onChange(index)}
                    aria-label={`${t('page.number')} ${index + 1}`}
                    aria-current={page === index ? 'page' : undefined} />
            ))}
            <button className="carousel-btn" aria-label={t('page.next')}
                onClick={() => onChange(page + 1)} disabled={page === pages - 1}>
                <i className="bi bi-chevron-right" />
            </button>
        </div>
    )
}
