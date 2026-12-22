import React, { useState } from 'react';
import { motion } from 'framer-motion';

const linkIcons = {
  pdf: 'fa-regular fa-file-pdf',
  github: 'fa-brands fa-github-alt',
  web: 'fa-solid fa-earth-americas',
  video: 'fa-solid fa-file-video',
};

export default function ProjectCard({ project, highlighted = false, onOpenLightbox }) {
  const [showPreview, setShowPreview] = useState(false);
  const [previewLoaded, setPreviewLoaded] = useState(false);

  const hasPreview = Boolean(project.preview);
  const activeSrc = showPreview && hasPreview ? project.preview : project.image;

  return (
    <motion.article
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      id={`project-${project.id}`}
      className={`project-card theme-${project.theme} ${
        highlighted ? 'ring-highlight' : ''
      }`}
      style={
        highlighted
          ? { boxShadow: '0 0 0 4px rgba(14, 165, 233, 0.45), 0 16px 36px rgba(15, 23, 42, 0.16)' }
          : undefined
      }
    >
      <div
        className="project-card-media"
        onMouseEnter={() => {
          if (hasPreview) setShowPreview(true);
        }}
        onMouseLeave={() => {
          if (hasPreview) setShowPreview(false);
        }}
        onClick={() =>
          onOpenLightbox(
            [
              {
                type: 'image',
                src: project.preview || project.image,
                alt: project.title,
                caption: project.title,
              },
            ],
            0
          )
        }
      >
        <img
          src={activeSrc}
          alt={project.title}
          loading="lazy"
          decoding="async"
          onLoad={() => {
            if (showPreview && hasPreview) setPreviewLoaded(true);
          }}
        />

        {hasPreview && (
          <>
            <span className="project-preview-badge">
              {showPreview && !previewLoaded ? (
                <>
                  <span
                    className="spinner-border spinner-border-sm"
                    style={{ width: 11, height: 11, borderWidth: 2 }}
                  />
                  Loading...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-play" style={{ fontSize: '0.62rem' }} />
                  {project.previewType === 'gif' ? 'GIF Preview' : 'Alt Preview'}
                </>
              )}
            </span>
            <button
              type="button"
              className="project-preview-toggle d-md-none"
              onClick={(e) => {
                e.stopPropagation();
                setShowPreview((prev) => !prev);
              }}
            >
              {showPreview ? 'Static' : 'Preview'}
            </button>
          </>
        )}
      </div>

      <div className="project-card-body">
        <div className="d-flex flex-wrap gap-1 mb-2">
          {project.categories.slice(0, 2).map((cat) => (
            <span
              key={cat}
              className="badge rounded-pill bg-light text-secondary border"
              style={{ fontSize: '0.68rem', fontWeight: 500 }}
            >
              {cat}
            </span>
          ))}
        </div>

        <h3 className="project-card-title">{project.title}</h3>
        <p className="project-card-desc">{project.description}</p>

        <div className="project-card-footer">
          <div className="small text-muted mb-2" style={{ lineHeight: 1.45 }}>
            {project.meta.map((m) => (
              <div key={m.label}>
                <strong className="text-secondary">{m.label}:</strong> {m.value}
              </div>
            ))}
          </div>

          <div className="d-flex flex-wrap gap-2">
            {project.links.map((link, idx) => {
              const isExternal = link.href.startsWith('http');
              return (
                <a
                  key={`${link.href}-${idx}`}
                  href={link.href}
                  target={isExternal || link.type === 'pdf' || link.type === 'web' ? '_blank' : undefined}
                  rel={isExternal ? 'noopener noreferrer' : undefined}
                  className={`project-link-btn ${link.type}`}
                >
                  <i className={linkIcons[link.type] || 'fa-solid fa-link'} />
                  <span>{link.label}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
