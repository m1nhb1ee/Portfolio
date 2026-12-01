type Skill = { name: string; level: string };
type SkillGroup = { name: string; items: Skill[] };

const skillGroups: SkillGroup[] = [
  { name: 'Languages', items: [
    { name: 'Python', level: 'Expert' }, { name: 'Java', level: 'Advanced' },
    { name: 'C / C++', level: 'Advanced' }, { name: 'TypeScript', level: 'Advanced' },
  ] },
  { name: 'Frameworks', items: [
    { name: 'PyTorch', level: 'Expert' }, { name: 'Django / DRF', level: 'Expert' },
    { name: 'TensorFlow', level: 'Advanced' }, { name: 'OpenCV', level: 'Advanced' },
    { name: 'LangGraph', level: 'Advanced' }, { name: 'FastAPI', level: 'Advanced' },
    { name: 'PostgreSQL', level: 'Advanced' }, { name: 'React', level: 'Intermediate' },
    { name: 'Terraform', level: 'Familiar' },
  ] },
  { name: 'Cloud & data', items: [
    { name: 'HuggingFace', level: 'Advanced' }, { name: 'Supabase', level: 'Advanced' },
    { name: 'MongoDB', level: 'Advanced' }, { name: 'LangSmith', level: 'Advanced' },
    { name: 'AWS (EC2 · S3)', level: 'Intermediate' }, { name: 'GCP', level: 'Advanced' },
    { name: 'Git', level: 'Advanced' }, { name: 'DVC', level: 'Advanced' },
    { name: 'Docker', level: 'Advanced' },
  ] },
  { name: 'Design & media', items: [
    { name: 'Figma', level: 'Advanced' }, { name: 'CSS', level: 'Advanced' },
    { name: 'HTML', level: 'Advanced' }, { name: 'Canva', level: 'Advanced' },
    { name: 'Photoshop', level: 'Intermediate' }, { name: 'Premiere', level: 'Intermediate' },
    { name: 'Unity', level: 'Intermediate' },
  ] },
];

export function Skills() {
  return (
    <div id="skills" className="skills-column">
      <h3 className="subsection-title">Skills</h3>
      <div className="skill-groups">
        {skillGroups.map(group => (
          <section className="skill-group" key={group.name}>
            <h4>{group.name}</h4>
            <ul>
              {group.items.map(skill => (
                <li key={skill.name}><span>{skill.name}</span><span>{skill.level}</span></li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
