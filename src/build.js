const fs = require('fs');
const dir = __dirname;
const LS = String.fromCharCode(0x2028), PS = String.fromCharCode(0x2029);
let data = fs.readFileSync(dir + '/data.json', 'utf8')
  .split('<').join('\\u003c')          // never let content close the <script>
  .split(LS).join('\\u2028')           // JS line-separator guard
  .split(PS).join('\\u2029');
let shell = fs.readFileSync(dir + '/shell.html', 'utf8');

// inject embedded fonts
const fontsCss = fs.existsSync(dir + '/fonts-css.txt') ? fs.readFileSync(dir + '/fonts-css.txt', 'utf8') : '';
shell = shell.replace('/*__FONTS__*/', () => fontsCss);

const content = shell.replace('/*__DATA__*/ null', () => data);

// content-only for the Artifact (platform wraps doctype/head/body)
fs.writeFileSync(dir + '/artifact.html', content, 'utf8');

// standalone full doc for local browser verification
const standalone =
`<!doctype html><html lang="es"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<style>*{margin:0}img{max-width:100%}</style>
</head><body>
${content}
</body></html>`;
fs.writeFileSync(dir + '/standalone.html', standalone, 'utf8');

console.log('artifact.html  :', fs.statSync(dir + '/artifact.html').size, 'bytes');
console.log('standalone.html:', fs.statSync(dir + '/standalone.html').size, 'bytes');
console.log('placeholder replaced:', !content.includes('/*__DATA__*/ null'));
console.log('parses:', (()=>{ try{ JSON.parse(fs.readFileSync(dir+'/data.json','utf8')); return true;}catch(e){return e.message;} })());
