const channels = [
  { label: 'Email', href: 'mailto:minhngtr.b1e@gmail.com' },
  { label: 'GitHub', href: 'https://github.com/m1nhb1ee' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/minhb1e/' },
];

export function Contact() {
  return (
    <section id="contact" className="section-shell contact-section">
      <p className="section-label">Contact</p>
      <div className="contact-layout">
        <h2 className="section-title">Open to research collaborations, internships, and small teams.</h2>
        <div className="contact-links">
          {channels.map(channel => (
            <a
              key={channel.label}
              href={channel.href}
              target={channel.href.startsWith('http') ? '_blank' : undefined}
              rel={channel.href.startsWith('http') ? 'noopener noreferrer' : undefined}
            >
              {channel.label}<span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
