import './DetailItem.css'

export default function DetailItem({ title, date, place, description, advancedDescription, file }) {
    return (
        <article className="detailitem">
            <div className="text-date">
                <div className="title-detail-item">
                    <h3>{title}</h3>
                    <span className="place">{place}</span>
                </div>
                <span className="date">{date}</span>
            </div>
            <p className="description-detailitem">{description}</p>
            {advancedDescription && (
                <ul className="job-description-list">
                    {advancedDescription.map(item => <li key={item}>{item}</li>)}
                </ul>
            )}
            {file && (
                <a href={`/assets/${file[0]}`} download className="report-link">
                    <i className="bi bi-download" /> {file[1]}
                </a>
            )}
        </article>
    )
}
