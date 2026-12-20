import fs from 'fs';

let h = fs.readFileSync('../index.html', 'utf8');
let body = h.match(/<body>([\s\S]*)<script src="assets\/motion\/behaviour\.js"><\/script>/)[1];

// remove the two sections we'll replace with React components
const flowStart = body.indexOf('<!-- ==================== STACK CENTER FLOW (branches) ==================== -->');
const flowEnd = body.indexOf('<!-- ==================== PARCOURS ==================== -->');
if (flowStart < 0 || flowEnd < 0) throw new Error('flow markers not found');
const beforeFlow = body.slice(0, flowStart);
const afterFlow = body.slice(flowEnd);

const formStart = afterFlow.indexOf('<form class="contact-form frame-border" id="contact-form" novalidate>');
const formEnd = afterFlow.indexOf('</form>', formStart);
if (formStart < 0 || formEnd < 0) throw new Error('form markers not found');
const beforeForm = afterFlow.slice(0, formStart);
const formInner = afterFlow.slice(formStart + '<form class="contact-form frame-border" id="contact-form" novalidate>'.length, formEnd);
const afterForm = afterFlow.slice(formEnd + '</form>'.length);

function toJsx(html) {
  let s = html;
  // comments
  s = s.replace(/<!--([\s\S]*?)-->/g, '{/*$1*/}');
  // class -> className
  s = s.replace(/\bclass=/g, 'className=');
  s = s.replace(/\bfor=/g, 'htmlFor=');
  s = s.replace(/\btabindex=/g, 'tabIndex=');
  s = s.replace(/\bautocomplete=/g, 'autoComplete=');
  s = s.replace(/\bcrossorigin\b/g, 'crossOrigin');
  s = s.replace(/\bnovalidate\b/g, 'noValidate');
  s = s.replace(/\breadonly\b/g, 'readOnly');
  // style="a:b; c:d" -> style={{a:'b', c:'d'}}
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
  // self-close void tags
  s = s.replace(/<(img|input|br|hr|meta|link|source|area|base|col|embed|track)([^>]*?)(?<!\/)>/gi, (m, tag, attrs) => {
    // avoid double closing
    if (m.endsWith('/>')) return m;
    return `<${tag}${attrs} />`;
  });
  // fix inline svg attributes that React dislikes
  s = s.replace(/\bclip-rule=/g, 'clipRule=');
  s = s.replace(/\bfill-rule=/g, 'fillRule=');
  s = s.replace(/\bstroke-width=/g, 'strokeWidth=');
  s = s.replace(/\bstroke-linecap=/g, 'strokeLinecap=');
  s = s.replace(/\bstroke-linejoin=/g, 'strokeLinejoin=');
  s = s.replace(/\bstop-color=/g, 'stopColor=');
  s = s.replace(/\bstop-opacity=/g, 'stopOpacity=');
  s = s.replace(/\bxlink:href=/g, 'xlinkHref=');
  s = s.replace(/\bxml:space=/g, 'xmlSpace=');
  return s;
}

const out = {
  beforeFlow: toJsx(beforeFlow),
  afterFlowBeforeForm: toJsx(beforeForm),
  formInner: toJsx(formInner),
  afterForm: toJsx(afterForm),
};
fs.writeFileSync('src/portfolio-sections.json', JSON.stringify(out));
console.log('ok', out.beforeFlow.length, out.formInner.length);
