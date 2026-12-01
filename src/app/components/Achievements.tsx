import { awards } from '../data/awards';

export function Achievements() {
  return (
    <div className="achievements-column">
      <h3 className="subsection-title">Selected achievements</h3>
      <div className="awards-list">
        {awards.map((award, index) => (
          <div key={index} className="award-row">
            <span className="award-year">{award.year}</span>
            <div>
              <span className="award-title">{award.title}</span>
              <span className="award-org">{award.org}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
