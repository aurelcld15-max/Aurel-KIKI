import fs from 'fs';

let h = fs.readFileSync('../index.html', 'utf8');
let body = h.slice(h.indexOf('<body>') + 6, h.lastIndexOf('<script src="assets/motion/behaviour.js">'));

const flowMarker = '<div id="center-flow-root" class="stack-flow reveal"></div>';
const formMarker = '<div id="contact-form-root"></div>';
const fi = body.indexOf(flowMarker);
const fo = body.indexOf(formMarker);
if (fi < 0 || fo < 0) { console.error('NOTFOUND', fi, fo); process.exit(1); }

const part1 = body.slice(0, fi);
const part2 = body.slice(fi + flowMarker.length, fo);
const part3 = body.slice(fo + formMarker.length);

function toJsx(html) {
  let s = html;
  s = s.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
  s = s.replace(/\bclass=/g, 'className=');
  s = s.replace(/\bfor=/g, 'htmlFor=');
  s = s.replace(/\btabindex=/g, 'tabIndex=');
  s = s.replace(/\bautocomplete=/g, 'autoComplete=');
  s = s.replace(/\bcrossorigin\b/g, 'crossOrigin');
  s = s.replace(/\bnovalidate\b/g, 'noValidate');
  s = s.replace(/\breadonly\b/g, 'readOnly');
  s = s.replace(/\bcharset=/g, 'charSet=');
  // style="..." -> style={{...}}
  s = s.replace(/style="([^"]+)"/g, (m, styleStr) => {
    const props = styleStr.split(';').map(x => x.trim()).filter(Boolean).map(pair => {
      const idx = pair.indexOf(':');
      if (idx < 0) return null;
      const k = pair.slice(0, idx).trim();
      const v = pair.slice(idx + 1).trim();
      const kk = k.startsWith('--') ? "'" + k + "'" : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return kk + ": '" + v.replace(/'/g, "\\'") + "'";
    }).filter(Boolean);
    return 'style={{' + props.join(', ') + '}}';
  });
  // self-close void tags
  s = s.replace(/<(img|input|br|hr|meta|link|source|area|base|col|embed|track|wbr)(\s[^>]*?)?\s*\/?>/gi, (m, tag, attrs) => {
    const a = attrs || '';
    if (m.endsWith('/>')) return m;
    return '<' + tag + a + ' />';
  });
  // SVG/HTML attribute fixes
  s = s.replace(/\bclip-rule=/g, 'clipRule=');
  s = s.replace(/\bfill-rule=/g, 'fillRule=');
  s = s.replace(/\bstroke-width=/g, 'strokeWidth=');
  s = s.replace(/\bstroke-linecap=/g, 'strokeLinecap=');
  s = s.replace(/\bstroke-linejoin=/g, 'strokeLinejoin=');
  s = s.replace(/\bstroke-dasharray=/g, 'strokeDasharray=');
  s = s.replace(/\bstroke-miterlimit=/g, 'strokeMiterlimit=');
  s = s.replace(/\bxml:space=/g, 'xmlSpace=');
  s = s.replace(/\bxlink:href=/g, 'xlinkHref=');
  s = s.replace(/\bxmlns:xlink=/g, 'xmlnsXlink=');
  return s;
}

const p1 = toJsx(part1);
const p2 = toJsx(part2);
const p3 = toJsx(part3);

const app = `import { useEffect } from "react";
import FrameBorder from "./components/FrameBorder";
import CenterFlow from "./components/CenterFlow";
import "./portfolio.css";
import "./reactbits.css";

/**
 * Portfolio Marc-Aurel KIKI
 * - Frame Border (React Bits Pro component) wraps the contact form ONLY.
 * - Center Flow (React Bits Pro component) renders the compétences "branches".
 *   Center hub = the header star. Nodes = real tech icons.
 *
 * To install the official React Bits Pro versions (requires REACTBITS_LICENSE_KEY in .env.local):
 *   npx shadcn@latest add @reactbits-starter/frame-border-tw
 *   npx shadcn@latest add @reactbits-starter/center-flow-tw
 * Then replace the imports above with the generated components.
 */
const flowNodes = [
  { id: "html5", label: "HTML5", icon: "/assets/icons/html5.svg", x: 16, y: 22 },
  { id: "css", label: "CSS3", icon: "/assets/icons/css.svg", x: 50, y: 12 },
  { id: "php", label: "PHP", icon: "/assets/icons/php.svg", x: 84, y: 22 },
  { id: "mariadb", label: "MariaDB", icon: "/assets/icons/mariadb.svg", x: 86, y: 72 },
  { id: "vercel", label: "Vercel", icon: "/assets/icons/vercel.svg", x: 50, y: 88 },
  { id: "git", label: "Git", icon: "/assets/icons/git.svg", x: 14, y: 72 },
];

const centerStar = (
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <path d="M12 2l1.8 4.7L18.5 8.5l-4.2 3.2 1.5 4.8L12 13.6 8.2 16.5l1.5-4.8L5.5 8.5l4.7-1.8L12 2Z" fill="currentColor" opacity=".95"/>
    <path d="M18.5 14.5l.9 2.3 2.4.9-2.1 1.6.7 2.4-1.9-1.4-1.9 1.4.7-2.4-2.1-1.6 2.4-.9.9-2.3Z" fill="currentColor" opacity=".55"/>
  </svg>
);

export default function App() {
  useEffect(() => {
    // Initialise portfolio behaviours (scroll/laptop/theme/form reveal/etc.)
    // after React has mounted the DOM.
    import("./portfolio-behaviour.js");
  }, []);

  return (
    <>
${p1}
        {/* ==================== STACK CENTER FLOW (React Bits Pro: Center Flow) ==================== */}
        <div className="stack-flow reveal" aria-label="Technologies maîtrisées">
          <CenterFlow
            centerIcon={centerStar}
            nodes={flowNodes}
            pulseColor="#8fe3c2"
            lineColor="rgba(125, 196, 170, 0.35)"
          />
          <p className="flow-caption">Mon socle technique, connecté à la même exigence : clarté, solidité, utilité.</p>
        </div>
${p2}
          {/* ==================== CONTACT FORM wrapped with Frame Border (React Bits Pro) ==================== */}
          <FrameBorder className="contact-form-frame" color="#8fe3c2" glowColor="rgba(125,196,170,0.35)" duration={4.8} radius={18} borderWidth={2}>
            <form className="contact-form contact-form-inner" id="contact-form" noValidate>
              <div className="field-row">
                <div className="field">
                  <label className="field-label" htmlFor="name">Nom</label>
                  <input className="field-input" id="name" name="name" type="text" autoComplete="name" placeholder="Votre nom" required />
                </div>
                <div className="field">
                  <label className="field-label" htmlFor="email">Email</label>
                  <input className="field-input" id="email" name="email" type="email" autoComplete="email" placeholder="vous@exemple.com" required />
                </div>
              </div>
              <div className="field">
                <label className="field-label" htmlFor="subject">Sujet</label>
                <input className="field-input" id="subject" name="subject" type="text" placeholder="De quoi s'agit-il ?" />
              </div>
              <div className="field">
                <label className="field-label" htmlFor="message">Message</label>
                <textarea className="field-input field-textarea" id="message" name="message" rows={6} placeholder="Parlez-moi de votre projet, de votre idée..." required></textarea>
              </div>
              <div className="form-footer">
                <button className="btn btn-accent btn-submit magnetic" type="submit">
                  <span>Envoyer sur WhatsApp</span>
                  <svg className="btn-arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-5 5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </button>
                <p className="form-hint" id="form-hint">Le message s'ouvre directement dans WhatsApp.</p>
              </div>
            </form>
          </FrameBorder>
${p3}
    </>
  );
}
`;

fs.writeFileSync('src/App.tsx', app, 'utf8');
console.log('written', app.length);
