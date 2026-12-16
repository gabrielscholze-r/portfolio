import { email, linkedin } from '../../../util/contact'
import './Footer.css'
import { toast } from 'react-toastify/unstyled';
import { useLanguage } from '../../../context/Language.jsx';

export default function Footer() {
    const { t } = useLanguage();

    async function copyMail() {
        try {
            await navigator.clipboard.writeText(email);
            toast.success(t('footer.emailCopied'), {
                position: "bottom-right",
                className: "custom-toast",
                autoClose: 2000,
                hideProgressBar: false,
                closeOnClick: true,
                pauseOnHover: false,
                draggable: false,
            });
        } catch {
            toast.info(email, { className: "custom-toast", autoClose: false });
        }
    }

    return (
        <footer className="footer">
            <div className="footer-inner">
                <span className="footer-prompt">
                    <span className="fp-user">gabriel@portfolio</span>
                    <span className="fp-sep">:</span>
                    <span className="fp-dir">~</span>
                    <span className="fp-dollar">$</span>
                </span>
                <div className="footer-links">
                    <a
                        className="footer-link"
                        target="_blank"
                        rel="noreferrer"
                        href={linkedin}
                        title="LinkedIn"
                    >
                        <i className="bi bi-linkedin"></i> LinkedIn
                    </a>
                    <a className="footer-link" href="https://github.com/gabrielscholze-r" target="_blank" rel="noreferrer">
                        <i className="bi bi-github"></i> GitHub
                    </a>
                    <button
                        className="footer-link footer-link-btn"
                        onClick={copyMail}
                        title={t("footer.copyEmail")}
                    >
                        <i className="bi bi-envelope-fill"></i> {t("footer.copyEmail")}
                    </button>
                    <a
                        href="/assets/Cv.pdf"
                        download
                        className="footer-cv-btn"
                        title={t("footer.downloadCv")}
                    >
                        <i className="bi bi-file-earmark-arrow-down"></i>
                        <span>CV</span>
                    </a>
                </div>
            </div>
        </footer>
    )
}
