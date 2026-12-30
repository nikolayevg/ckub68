'use strict';
const fs = require('node:fs');
const path = require('node:path');
const esbuild = require('esbuild');
process.chdir(path.resolve(__dirname, '..'));
fs.mkdirSync('public', {recursive:true});
esbuild.buildSync({
  entryPoints:['client/game.js'], bundle:true, minify:true, format:'iife',
  target:'es2022', outfile:'public/club.js', logLevel:'info',
  banner:{js:'// Club 68. Generated from client/ by tools/build.cjs. Includes Three.js (MIT), see LICENSES.txt.'}
});
let css = '', licenses = '';
for (const name of ['three','@fontsource-variable/manrope','@fontsource-variable/oswald']) {
  const dir = path.join('node_modules',name);
  licenses += name+'\n'+fs.readFileSync(path.join(dir,'LICENSE'),'utf8')+'\n\n';
  if (name==='three') continue;
  // Include just the alphabets used by the interface. Inline for offline play.
  for (const [block] of fs.readFileSync(path.join(dir,'wght.css'),'utf8').matchAll(/@font-face\s*{[^}]+}/g)) {
    if (!/-(latin|cyrillic)-wght-normal/.test(block)) continue;
    css += block.replace(/url\(([^)]+)\)/g, (_,file) =>
      'url(data:font/woff2;base64,'+fs.readFileSync(path.join(dir,file)).toString('base64')+')')+'\n';
  }
}
fs.writeFileSync('public/fonts.css', css);
fs.writeFileSync('public/LICENSES.txt', licenses);

// Keep a single-file option for playing from a USB drive or another folder.
// Inline scripts run after the interface exists (defer only works with src).
if(process.argv.includes('--portable')){
  const asset=name=>fs.readFileSync(path.join('public',name),'utf8');
  const scripts=[];
  const html=fs.readFileSync('Pyramid.html','utf8')
    .replace(/<link rel="stylesheet" href="\.\/public\/([\w.]+)">/g,
      (_,file)=>'<style>'+asset(file)+'</style>')
    .replace(/<script defer src="\.\/public\/([\w.]+)"><\/script>/g,(_,file)=>{
      scripts.push('<script>'+asset(file).replace(/<\/script/gi,'<\\/script')+'</script>');
      return '';
    })
    .replace('</body>',()=>scripts.join('\n')+
      '\n<script type="text/plain" id="licenses">'+licenses+'</script></body>');
  if(scripts.length!==2||html.includes('href="./public/'))throw Error('Missing embedded game assets');
  fs.mkdirSync('dist',{recursive:true});
  fs.writeFileSync('dist/Club68.html',html);
  console.log('Standalone game written to dist/Club68.html');
}
