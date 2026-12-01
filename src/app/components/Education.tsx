import hustLogo from '../../assets/logohust.png';
import halongLogo from '../../assets/logo_chuyenhalong.jpg';
import vinuniLogo from '../../assets/vinuni.png';

const education = [
  {
    logo: vinuniLogo,
    degree: 'AI in Action',
    school: 'VinUniversity (VinUni)',
    period: 'Apr 2026 - Aug 2026',
    note: 'Graduated with excellence.',
  },
  {
    logo: hustLogo,
    degree: 'B.Sc. Information Technology',
    school: 'Hanoi University of Science and Technology (HUST)',
    period: '2023 - 2027',
    note: 'Focused coursework: Data Structures, Web Development, Software Engineering.',
  },
  {
    logo: halongLogo,
    degree: 'Specialised in Informatics Technology',
    school: 'Ha Long High School for Gifted Students',
    period: '2020 - 2023',
    note: 'Ranked 2nd in the national entrance examination.',
  },
];

export function Education() {
  return (
    <div className="background-column">
      <h3 className="subsection-title">Education</h3>
      <div className="education-list">
        {education.map((item, index) => (
          <div key={index} className="edu-card">
            <div className="edu-logo-slot">
              {item.logo && <img className="edu-logo" src={item.logo} alt="" loading="lazy" />}
            </div>
            <div>
              <div className="edu-degree">{item.degree}</div>
              <div className="edu-school">{item.school}</div>
              <div className="edu-date">{item.period}</div>
              <div className="edu-note">{item.note}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
