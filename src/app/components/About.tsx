import { beliefs, thesisLine, thesisPullquote } from '../content/voice';

export function About() {
  return (
    <section id="about" className="section-shell about-section">
      <header className="section-heading">
        <p className="section-label">About</p>
        <h2 className="section-title">I treat AI as <em>production craft</em>, not a black box</h2>
      </header>
      <div className="about-grid">
        <div className="about-text">
          <p className="about-thesis">{thesisLine}</p>
          <ul className="about-beliefs">
            {beliefs.map(line => <li key={line}>{line}</li>)}
          </ul>
        </div>
        <blockquote className="about-pullquote">{thesisPullquote}</blockquote>
      </div>
      <p className="about-footer">
        At Hanoi University of Science and Technology I work across deep learning, backend services,
        and cloud deployment: SARa (radiology training stack), detectors and NLP side projects,
        and an internship shipping React surfaces with LLM integrations. The through-line is
        understanding who uses a system, what can fail, and what to measure before calling it done.
      </p>
    </section>
  );
}
