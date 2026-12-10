import { JSDOM } from 'jsdom';
import fs from 'fs';
import path from 'path';

const html = fs.readFileSync('dist/index.html', 'utf8');
const dom = new JSDOM(html, { runScripts: "dangerously", resources: "usable" });

dom.window.console.log = (...args) => console.log('LOG:', ...args);
dom.window.console.error = (...args) => console.error('ERROR:', ...args);
dom.window.onerror = function(msg, source, lineno, colno, error) {
  console.error('GLOBAL ERROR:', msg, error);
};

// Find the script tag
const scriptFile = fs.readdirSync('dist/assets').find(f => f.endsWith('.js'));
if (scriptFile) {
  const scriptContent = fs.readFileSync(path.join('dist/assets', scriptFile), 'utf8');
  const scriptEl = dom.window.document.createElement('script');
  scriptEl.textContent = scriptContent;
  dom.window.document.body.appendChild(scriptEl);
}

setTimeout(() => {
  console.log("App HTML:", dom.window.document.getElementById('root').innerHTML);
  process.exit(0);
}, 2000);
