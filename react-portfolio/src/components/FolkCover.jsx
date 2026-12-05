import { TiltedCardLayer } from './TiltedCard.jsx';

const esc = (s) =>
  String(s)
    .slice(0, 22)
    .toUpperCase()
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

/**
 * Reusable Indian folk-art project cover template.
 * Automatically renders the Rajasthani/Madhubani artwork with the project name centered over the mandala.
 */
export default function FolkCover({ title }) {
  return (
    <div className="proj-cover">
      <img className="proj-cover__bg" src="/assets/folk-cover.jpg" alt="" aria-hidden="true" />
      <TiltedCardLayer depth={26}>
        <span className="proj-cover__title">{title}</span>
      </TiltedCardLayer>
    </div>
  );
}

/**
 * Generates an inline SVG folk-art thumbnail data URL for FlowingMenu hover previews.
 */
export function folkCoverPreview(name) {
  const label = esc(name);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 150">` +
    `<rect width="330" height="150" fill="#e83e3b"/>` +
    `<rect x="4" y="4" width="322" height="142" fill="none" stroke="#fcbf0c" stroke-width="8"/>` +
    `<path d="M8,8 H56 A48,48 0 0 1 8,56 Z" fill="#17bebb" stroke="#fcbf0c" stroke-width="3"/>` +
    `<path d="M322,8 H274 A48,48 0 0 0 322,56 Z" fill="#17bebb" stroke="#fcbf0c" stroke-width="3"/>` +
    `<path d="M8,142 H56 A48,48 0 0 0 8,94 Z" fill="#17bebb" stroke="#fcbf0c" stroke-width="3"/>` +
    `<path d="M322,142 H274 A48,48 0 0 1 322,94 Z" fill="#17bebb" stroke="#fcbf0c" stroke-width="3"/>` +
    `<circle cx="24" cy="24" r="8" fill="#e8368f"/><circle cx="306" cy="24" r="8" fill="#e8368f"/>` +
    `<circle cx="24" cy="126" r="8" fill="#e8368f"/><circle cx="306" cy="126" r="8" fill="#e8368f"/>` +
    `<circle cx="165" cy="75" r="50" fill="rgba(29,17,20,0.28)" stroke="#b81d28" stroke-width="2" stroke-dasharray="6 4"/>` +
    `<circle cx="165" cy="75" r="34" fill="none" stroke="#b81d28" stroke-width="1.5"/>` +
    `<text x="165" y="84" text-anchor="middle" font-family="Anton,Impact,sans-serif" font-size="24" fill="#ffffff" stroke="#1d1114" stroke-width="1" paint-order="stroke">${label}</text>` +
    `</svg>`;
  return 'data:image/svg+xml,' + encodeURIComponent(svg).replace(/\(/g, '%28').replace(/\)/g, '%29').replace(/'/g, '%27');
}
