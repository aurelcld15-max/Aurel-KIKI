import fs from 'fs';
let s = fs.readFileSync('../assets/motion/behaviour.js', 'utf8');
if (!s.includes('window.__portfolioInit')) {
  s = s.replace("function init() {", "function init() {\n    if (window.__portfolioInit) return;\n    window.__portfolioInit = true;");
}
fs.writeFileSync('src/portfolio-behaviour.js', s, 'utf8');
console.log('ok');