import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import type { Release } from '../data/types';
import { platforms } from '../data/platforms';
import TypeBadge from './TypeBadge';
import StreamingButton from './StreamingButton';
import './LinksModal.css';

interface LinksModalProps {
  release: Release;
  onClose: () => void;
}

const LinksModal: React.FC<LinksModalProps> = ({ release, onClose }) => {
  // Закрытие по ESC
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const available = platforms.filter((p) => p.getUrl(release.links));

  return createPortal(
    <div className="links-modal-overlay" onClick={onClose}>
      <div className="links-modal" onClick={(e) => e.stopPropagation()}>
        {/* Кнопка закрытия */}
        <button className="links-modal__close" onClick={onClose} aria-label="Close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>

        {/* Обложка */}
        <div className="links-modal__cover-wrap">
          <img src={release.coverPath} alt={release.name} className="links-modal__cover" />
        </div>

        {/* Мета */}
        <div className="links-modal__meta">
          <span className="links-modal__year">{release.year}</span>
          <TypeBadge type={release.type} />
        </div>

        {/* Название */}
        <h2 className="links-modal__title">{release.name}</h2>
        <p className="links-modal__artist">{release.author.toUpperCase()}</p>

        {/* Разделитель */}
        <div className="links-modal__divider" />

        {/* Кнопки стриминга */}
        <p className="links-modal__label">LISTEN ON</p>
        <div className="links-modal__buttons">
          {available.map((p) => (
            <StreamingButton
              key={p.key}
              platform={p}
              url={p.getUrl(release.links)!}
            />
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default LinksModal;
