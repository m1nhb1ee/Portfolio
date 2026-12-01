import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router';
import { projects } from './Projects';
import { Footer } from './Footer';
import { projectPresentations, type ProjectSlide } from '../data/projectPresentations';
import saraCase from '../../assets/sara/Screenshot 2026-05-11 122630.png';
import saraUpload from '../../assets/sara/Screenshot 2026-05-11 122639.png';
import saraLibrary from '../../assets/sara/Screenshot 2026-05-11 122649.png';

const projectGalleries: Record<string, { src: string; alt: string }[]> = {
  sara: [
    { src: saraCase, alt: 'SARa radiology case and AI feedback screen' },
    { src: saraUpload, alt: 'SARa medical image upload flow' },
    { src: saraLibrary, alt: 'SARa case library and learning progress' },
  ],
};

function SlideVisual({ slide }: { slide: ProjectSlide }) {
  const { visual } = slide;

  if (visual.kind === 'flow') {
    return (
      <ol className="deck-flow">
        {visual.items.map((item, index) => (
          <li key={`${item.label}-${item.title}`}>
            <span className="deck-flow-index">{String(index + 1).padStart(2, '0')}</span>
            <div>
              <span className="deck-item-label">{item.label}</span>
              <h4>{item.title}</h4>
              {item.detail && <p>{item.detail}</p>}
            </div>
          </li>
        ))}
      </ol>
    );
  }

  if (visual.kind === 'bars') {
    return (
      <div className="deck-bars">
        {visual.items.map(item => (
          <div className="deck-bar-item" key={`${item.label}-${item.title}`}>
            <div className="deck-bar-heading">
              <span className="deck-item-label">{item.label}</span>
              <strong>{item.title}</strong>
            </div>
            <div
              className="deck-bar-track"
              role="progressbar"
              aria-label={item.label}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={item.amount ?? 0}
            >
              <span style={{ width: `${item.amount ?? 0}%` }} />
            </div>
            {item.detail && <p>{item.detail}</p>}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="deck-visual-grid">
      {visual.items.map((item, index) => (
        <article key={`${item.label}-${item.title}`}>
          <span className="deck-item-label">{item.label}</span>
          {item.value && <span className="deck-card-value">{item.value}</span>}
          {!item.value && <span className="deck-card-index">{String(index + 1).padStart(2, '0')}</span>}
          <h4>{item.title}</h4>
          {item.detail && <p>{item.detail}</p>}
        </article>
      ))}
    </div>
  );
}

export function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find(item => item.slug === slug);
  const presentation = slug ? projectPresentations[slug] : undefined;
  const gallery = slug ? projectGalleries[slug] : undefined;
  const slides = presentation?.slides ?? [];
  const [activeSlide, setActiveSlide] = useState(0);
  const currentSlide = slides[activeSlide];

  useEffect(() => {
    setActiveSlide(0);
  }, [slug]);

  useEffect(() => {
    if (slides.length < 2) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target?.tagName ?? '')) return;
      if (event.key === 'ArrowRight') setActiveSlide(index => Math.min(index + 1, slides.length - 1));
      if (event.key === 'ArrowLeft') setActiveSlide(index => Math.max(index - 1, 0));
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [slides.length]);

  if (!project) {
    return (
      <>
        <header id="home" className="project-page-header">
          <Link className="wordmark" to="/">M1NH.B1E</Link>
          <Link className="project-back" to="/">Back to portfolio</Link>
        </header>
        <main className="project-page-main">
          <p className="section-label">Project not found</p>
          <h1 className="project-page-title">This project is unavailable.</h1>
          <Link className="project-source-link" to="/">Return to the portfolio ↗</Link>
        </main>
        <Footer />
      </>
    );
  }

  return (
    <>
      <header id="home" className="project-page-header">
        <Link className="wordmark" to="/">M1NH.B1E</Link>
        <a className="project-back" href="/#projects">← All projects</a>
      </header>
      <main id="main-content" className="project-page-main">
        <p className="section-label">{project.category} · {project.year}</p>
        <h1 className="project-page-title">{project.title}</h1>
        <div className="project-page-overview">
          <div className="project-page-intro">
            {presentation && <p className="project-page-eyebrow">{presentation.eyebrow}</p>}
            <ul className="project-stack" aria-label={`${project.title} technologies`}>
              {project.stack.map(item => <li key={item}>{item}</li>)}
            </ul>
            <a className="project-source-link" href={project.href} target="_blank" rel="noopener noreferrer">
              View source code <span aria-hidden="true">↗</span>
            </a>
          </div>
          {presentation && <p className="project-page-lead">{presentation.lead}</p>}
        </div>
        {gallery && (
          <section className="project-gallery" aria-label={`${project.title} project images`}>
            <header>
              <p className="section-label">Selected views</p>
              <span>{String(gallery.length).padStart(2, '0')} images</span>
            </header>
            <div className="project-gallery-grid">
              {gallery.map(image => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </section>
        )}
        {currentSlide && (
          <section className="project-deck" aria-label={`${project.title} presentation`}>
            <div className="project-deck-topline">
              <div><span>PROJECT DECK</span><span>{currentSlide.section}</span></div>
              <span>{String(activeSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}</span>
            </div>
            <div className="project-deck-progress" aria-hidden="true">
              <span style={{ width: `${((activeSlide + 1) / slides.length) * 100}%` }} />
            </div>
            <article className="project-deck-slide" key={`${slug}-${activeSlide}`} aria-live="polite">
              <div className="project-deck-copy">
                <p className="project-deck-section">{currentSlide.section}</p>
                <h2>{currentSlide.title}</h2>
                <p className="project-deck-lead">{currentSlide.lead}</p>
                {currentSlide.body && <p className="project-deck-body">{currentSlide.body}</p>}
                {currentSlide.points && (
                  <ul className="project-deck-points">
                    {currentSlide.points.map(point => <li key={point}>{point}</li>)}
                  </ul>
                )}
              </div>
              <aside className={`project-deck-visual is-${currentSlide.visual.kind}`}>
                <h3>{currentSlide.visual.heading}</h3>
                <SlideVisual slide={currentSlide} />
                {currentSlide.visual.note && <p className="project-deck-note">{currentSlide.visual.note}</p>}
              </aside>
            </article>
            <footer className="project-deck-controls">
              <button type="button" onClick={() => setActiveSlide(index => Math.max(index - 1, 0))} disabled={activeSlide === 0}>
                <span aria-hidden="true">←</span> Previous
              </button>
              <nav aria-label="Presentation slides" className="project-deck-pagination">
                {slides.map((slide, index) => (
                  <button
                    type="button"
                    key={slide.section}
                    className={index === activeSlide ? 'is-active' : ''}
                    aria-label={`Go to slide ${index + 1}: ${slide.section}`}
                    aria-current={index === activeSlide ? 'step' : undefined}
                    onClick={() => setActiveSlide(index)}
                  />
                ))}
              </nav>
              <span className="project-deck-key-hint">Use ← → keys</span>
              <button type="button" onClick={() => setActiveSlide(index => Math.min(index + 1, slides.length - 1))} disabled={activeSlide === slides.length - 1}>
                Next <span aria-hidden="true">→</span>
              </button>
            </footer>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
