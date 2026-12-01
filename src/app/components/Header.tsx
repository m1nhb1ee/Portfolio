import { useState } from 'react';

const menuItems = [
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Contact', href: '#contact' },
];

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <nav className={`site-nav${open ? ' open' : ''}`} aria-label="Main navigation">
      <a className="wordmark" href="#home" onClick={() => setOpen(false)}>M1NH.B1E</a>
      <button
        className="nav-toggle"
        type="button"
        onClick={() => setOpen(value => !value)}
        aria-expanded={open}
        aria-controls="site-menu"
      >
        {open ? 'Close' : 'Menu'}
      </button>
      <ul id="site-menu">
        {menuItems.map(item => (
          <li key={item.name}>
            <a href={item.href} onClick={() => setOpen(false)}>{item.name}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
