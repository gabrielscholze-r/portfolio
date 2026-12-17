import { useLayoutEffect, useRef } from 'react'
import { useLanguage } from '../../context/Language'
import './Dialog.css'

export default function Dialog({ title, className, onClose, children }) {
    const ref = useRef(null)

    useLayoutEffect(() => {
        const dialog = ref.current
        dialog.showModal()
        return () => dialog.close()
    }, [])

    return (
        <dialog className="dialog-layer" ref={ref} aria-label={title}
            onCancel={e => { e.stopPropagation(); e.preventDefault(); onClose() }}
            onClick={e => { if (e.target === e.currentTarget) onClose() }}>
            <div className={className}>{children}</div>
        </dialog>
    )
}

export function Lightbox({ title, image, onClose }) {
    const { t } = useLanguage()
    return (
        <Dialog title={title} className="image-viewer" onClose={onClose}>
            <img src={image} alt={title} />
            <button className="dialog-close" aria-label={t('common.close')} onClick={onClose}>✕</button>
        </Dialog>
    )
}
