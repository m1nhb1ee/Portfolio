import { Link } from 'react-router';

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  href: string;
  year: string;
  category: string;
  caseStudy?: { context: string; constraint: string; decision: string; outcome: string; learning: string };
};

export const projects: Project[] = [
  {
    slug: 'sara',
    title: 'SARa',
    description:
      'Radiology training stack for medical students, with structured case uploads, a MedGemma 4B agent, and JWT middleware for uploads.',
    stack: ['Django', 'DRF', 'Supabase', 'MedGemma 4B'],
    href: 'https://github.com/m1nhb1ee/SARa',
    year: '2026',
    category: 'Medical AI',
    caseStudy: {
      context: 'Students need deliberate practice on real-looking cases without exposing PHI; the UI had to feel like a file, not a generic chat.',
      constraint: 'Uploads, case metadata, and model context are tightly coupled; failures in auth or storage would quickly erode trust.',
      decision: 'Build the stack in Django, use Supabase for auth and storage, and keep the agent contract explicit about what reaches MedGemma and what stays server-side.',
      outcome: 'A coherent case flow from upload through scan type and history to the agent, with auditable product screenshots.',
      learning: 'Medical-adjacent UX depends on clear labels, defaults, and error paths as much as the model card.',
    },
  },
  {
    slug: 'snakenet',
    title: 'SnakeNet',
    description:
      'A custom snake detector built from a clean PyTorch codebase with a backbone, FPN, CBAM, ASPP, multi-scale heads, and FP16 training.',
    stack: ['PyTorch', 'CBAM', 'ASPP', 'FP16'],
    href: 'https://github.com/m1nhb1ee/snakenet',
    year: '2026',
    category: 'Computer vision',
  },
  {
    slug: 'dede',
    title: 'DeDe',
    description:
      'A subreddit-blind, two-stage NLP pipeline exploring depression-related language patterns in Reddit posts, with dataset bias treated as a core limitation.',
    stack: ['MentalRoBERTa', 'LoRA', 'LightGBM', 'PyTorch'],
    href: 'https://github.com/m1nhb1ee/dede',
    year: '2026',
    category: 'NLP research',
  },
  {
    slug: 'bunik',
    title: 'Bunik',
    description:
      'A university admissions discovery concept for Hanoi, bringing historical cut-off scores, filters, major comparisons, and transparent rankings into one place.',
    stack: ['Python', 'PostgreSQL', 'Django'],
    href: 'https://github.com/m1nhb1ee/bunik',
    year: '2026',
    category: 'Admissions platform',
  },
  {
    slug: 'traffic-signs',
    title: 'Traffic Signs',
    description:
      'Vietnamese traffic-sign classification with VGG16 fine-tuning and OpenCV preprocessing, using honest metrics on a regional label set.',
    stack: ['Python', 'TensorFlow', 'VGG16', 'OpenCV'],
    href: 'https://www.kaggle.com/code/duckool/final-hanh',
    year: '2025',
    category: 'Computer vision',
  },
];

export function Projects() {
  const [featuredProject, ...otherProjects] = projects;

  return (
    <section id="projects" className="section-shell projects-section">
      <header className="section-heading">
        <p className="section-label">Selected work</p>
        <h2 className="section-title">Projects</h2>
        <p className="section-intro">A selection of systems and applied AI projects I have worked on.</p>
      </header>

      {featuredProject && (
        <article className="project-card project-featured" key={featuredProject.slug}>
          <div className="project-featured-header">
            <span>Featured case study <span className="project-featured-category">· {featuredProject.category}</span></span>
            <span>01 / {String(projects.length).padStart(2, '0')} · {featuredProject.year}</span>
          </div>
          <div className="project-featured-copy">
            <h3><Link to={`/projects/${featuredProject.slug}`}>{featuredProject.title}</Link></h3>
            <p className="project-description">{featuredProject.description}</p>
            <ul className="project-stack project-featured-stack" aria-label="SARa technologies">
              {featuredProject.stack.map(item => <li key={item}>{item}</li>)}
            </ul>
            <Link className="project-featured-link" to={`/projects/${featuredProject.slug}`}>
              View project <span aria-hidden="true">→</span>
            </Link>
          </div>
          {featuredProject.caseStudy && (
            <aside className="project-featured-notes" aria-label="SARa project overview">
              <p>Project overview</p>
              <dl>
                {Object.entries(featuredProject.caseStudy).map(([label, value], index) => (
                  <div key={label}>
                    <dt><span className="project-note-index">{String(index + 1).padStart(2, '0')}</span>{label}</dt>
                    <dd>{value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </article>
      )}

      <div className="project-grid">
        {otherProjects.map(project => (
          <article className="project-card" key={project.title}>
            <div className="project-meta"><span>{project.category}</span><span>{project.year}</span></div>
            <h3><Link to={`/projects/${project.slug}`}>{project.title}</Link></h3>
            <p className="project-description">{project.description}</p>
            <ul className="project-stack" aria-label={`${project.title} technologies`}>
              {project.stack.map(item => <li key={item}>{item}</li>)}
            </ul>
            <Link className="project-details-link" to={`/projects/${project.slug}`}>
              View project <span aria-hidden="true">→</span>
            </Link>
            {project.caseStudy && (
              <details className="project-notes">
                <summary>Project notes</summary>
                <dl>
                  {Object.entries(project.caseStudy).map(([label, value]) => (
                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                  ))}
                </dl>
              </details>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
