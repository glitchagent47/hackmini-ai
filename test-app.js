import { JSDOM } from 'jsdom';
JSDOM.fromURL("http://localhost:3000", { runScripts: "dangerously", resources: "usable" }).then(dom => {
  dom.window.console.log = (...args) => console.log('LOG:', ...args);
  dom.window.console.error = (...args) => console.error('ERROR:', ...args);
  dom.window.onerror = function(msg, source, lineno, colno, error) {
    console.error('GLOBAL ERROR:', msg, error);
  };
  setTimeout(() => {
    console.log("App HTML:", dom.window.document.getElementById('root').innerHTML);
  }, 2000);
});
