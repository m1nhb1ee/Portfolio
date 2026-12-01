# Portfolio UI redesign

Date: 2026-12-01

## Goal

Replace the visually busy personal portfolio interface with a calm, professional page that makes the owner's profile and work easy to scan. Preserve the existing factual portfolio content, project links, contact channels, and useful project imagery.

## Design direction

Use a light editorial layout with a warm off-white background, charcoal text, quiet gray secondary text, and one restrained muted-green accent. Use a consistent, readable sans-serif type scale, a centered content width, generous whitespace, and thin neutral dividers. Keep corners and shadows restrained. The visual hierarchy should come from typography, spacing, and alignment rather than decorative effects.

## Page structure

1. **Introduction** — compact navigation and a clear hero with the owner's name, role, short description, portrait, and direct links to projects and contact.
2. **About** — retain the existing short biography and professional focus in a compact section.
3. **Selected projects** — show all six existing projects directly as a simple responsive grid or list with existing project imagery, title, concise description, stack, and source link. Remove the multi-step catalog and layered project viewer.
4. **Experience and education** — combine the existing internship and education details into a concise chronological section.
5. **Skills and achievements** — present existing skills in compact grouped lists and awards as a readable list.
6. **Contact** — retain email, GitHub, and LinkedIn links in a clear final section.

## Interaction and responsive behavior

Use a short set of anchor links for Work, About, and Contact. Keep conventional keyboard-accessible links and controls. Keep the small-screen navigation usable. Remove decorative custom cursor, magnetic movement, typewriter text, scroll progress, scroll-reveal effects, and count-up animation. Use only subtle hover/focus feedback. Use one light theme and remove the theme switch to keep the interface focused.

## Content and scope

Keep existing facts, project destinations, contact destinations, portrait, and relevant project screenshots. Reorganize rather than rewrite the portfolio story. Correct awkward presentation copy only where needed to make it readable, without inventing credentials or results. Do not add new sections, data, or interactive demos.

## Implementation boundaries

Use the existing React/Vite application and current assets. Make targeted edits to the page composition, portfolio section components, and site stylesheet. Leave generated UI primitives, package dependencies, project data, and unrelated configuration untouched unless an implementation dependency proves necessary.

## Acceptance criteria

- The page has one consistent light visual system and a clear reading order.
- The main navigation is short and reaches the intended sections.
- All six projects and existing profile, education, experience, skills, awards, and contact information remain accessible.
- Project, email, GitHub, and LinkedIn links retain their destinations.
- The former animated/decorative interactions no longer compete with the content.
- The layout adapts cleanly to narrow screens.


