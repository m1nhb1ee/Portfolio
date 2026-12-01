export function Experience() {
  return (
    <div className="background-column">
      <h3 className="subsection-title">Experience</h3>
      <div className="timeline-item">
        <div className="timeline-header">
          <span className="timeline-role">AI Engineer</span>
          <span className="timeline-date">2026 · 3 months</span>
        </div>
        <p className="timeline-company">VinSmartFuture</p>
        <ul className="timeline-list">
          <li>Worked on MLOps, databases, and cloud infrastructure.</li>
          <li>Built retrieval-augmented generation (RAG) systems.</li>
        </ul>
      </div>
      <div className="timeline-item">
        <div className="timeline-header">
          <span className="timeline-role">Frontend &amp; AI Engineer Intern</span>
          <span className="timeline-date">2025 · 6 months</span>
        </div>
        <p className="timeline-company">AVT Software</p>
        <ul className="timeline-list">
          <li>Developed and maintained React.js features for production applications.</li>
          <li>Integrated AI / LLM APIs into client-facing products and contributed to AI pipeline design.</li>
          <li>Worked across engineering and product constraints in an Agile delivery loop.</li>
        </ul>
      </div>
    </div>
  );
}
