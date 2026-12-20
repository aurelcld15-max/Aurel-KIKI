import fs from 'fs';
const h = fs.readFileSync('../index.html', 'utf8');
const body = h.slice(h.indexOf('<body>') + 6, h.lastIndexOf('<script src="assets/motion/behaviour.js">'));
console.log('len', body.length);
console.log('flow', body.indexOf('STACK CENTER FLOW (branches)'));
console.log('form', body.indexOf('contact-form frame-border'));
fs.writeFileSync('debug-out.txt', String(body.length) + ' ' + body.indexOf('STACK CENTER FLOW (branches)') + ' ' + body.indexOf('contact-form frame-border'));
