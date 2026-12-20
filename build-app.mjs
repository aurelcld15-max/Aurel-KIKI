import fs from 'fs';

let h = fs.readFileSync('../index.html', 'utf8');
let bodyMatch = h.match(/<body>([\s\S]*)<script src="assets\/motion\/behaviour\.js"><\/script>/);
if (!bodyMatch) throw new Error('body not found');
let body = bodyMatch[1];

// Markers
const flowStartMarker = '<!-- ==================== STACK CENTER FLOW (branches) ==================== -->';
const parcoursMarker = '<!-- ==================== PARCOURS ==================== -->';
const formStartMarker = '<form class="contact-form frame-border" id="contact-form" novalidate>';
const formEndMarker = '</form>';

const flowStart = body.indexOf(flowStartMarker);
const flowEnd = body.indexOf(parcoursMarker);
if (flowStart < 0 || flowEnd < 0) throw new Error('flow markers not found: ' + flowStart + ' ' + flowEnd);

const formStart = body.indexOf(formStartMarker, flowEnd);
const formEnd = body.indexOf(formEndMarker, formStart);
if (formStart < 0 || formEnd < 0) throw new Error('form markers not found: ' + formStart + ' ' + formEnd);

const part1 = body.slice(0, flowStart); // header..expertise cards
const part2 = body.slice(flowEnd, formStart); // parcours..contact aside
const formInner = body.slice(formStart + formStartMarker.length, formEnd);
const part3 = body.slice(formEnd + formEndMarker.length); // rest of contact..footer

function toJsx(html) {
  let s = html;
  // comments
  s = s.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
  // attributes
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
      const kk = k.startsWith('--') ? `'${k}'` : k.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
      return `${kk}: '${v.replace(/'/g, "\\'")}'`;
    }).filter(Boolean);
    return `style={{${props.join(', ')}}}`;
  });
  // self-close void tags that aren't already self-closed
  s = s.replace(/<(img|input|br|hr|meta|link|source|area|base|col|embed|track|wbr)(\s[^>]*?)?\s*\/?>/gi, (m, tag, attrs) => {
    const a = attrs || '';
    if (m.endsWith('/>')) return m;
    return `<${tag}${a} />`;
  });
  // SVG/HTML attribute fixes for JSX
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
  // aria-* and data-* are fine in React
  return s;
}

const p1 = toJsx(part1);
const p2 = toJsx(part2);
const pForm = toJsx(formInner);
const p3 = toJsx(part3);

const app = `import { useEffect } from "react";
import FrameBorder from "@/components/FrameBorder";
import CenterFlow from "@/components/CenterFlow";
import "./portfolio.css";
import "./reactbits.css";

/**
 * Portfolio Marc-Aurel KIKI
 * - Frame Border (React Bits Pro component) wraps the contact form only.
 * - Center Flow (React Bits Pro component) renders the "branches" under Compétences.
 *   Center hub = the header star. Nodes = real tech icons.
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
  <svg width="34" height="34" viewBox="0 0 24 24" fill="none">
    <path d="M12 2l1.8 4.7L18.5 8.5l-4.2 3.2 1.5 4.8L12 13.6 8.2 16.5l1.5-4.8L5.5 8.5l4.7-1.8L12 2Z" fill="currentColor" opacity=".95"/>
    <path d="M18.5 14.5l.9 2.3 2.4.9-2.1 1.6.7 2.4-1.9-1.4-1.9 1.4.7-2.4-2.1-1.6 2.4-.9.9-2.3Z" fill="currentColor" opacity=".55"/>
  </svg>
);

export default function App() {
  useEffect(() => {
    // Initialise the portfolio behaviours (scroll/laptop/theme/form reveal/etc.)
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
      </div>
    </section>

${p2}
          {/* ==================== CONTACT FORM wrapped with Frame Border (React Bits Pro) ==================== */}
          <FrameBorder className="contact-form-frame" color="#8fe3c2" glowColor="rgba(125,196,170,0.35)" duration={4.8} radius={18} borderWidth={2}>
            <form className="contact-form contact-form-inner" id="contact-form" noValidate>
${pForm}
            </form>
          </FrameBorder>
${p3}
    </>
  );
}
`;

fs.writeFileSync('src/App.tsx', app, 'utf8');
console.log('written', app.length);
