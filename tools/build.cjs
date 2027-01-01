'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const esbuild = require('esbuild');
process.chdir(path.resolve(__dirname, '..'));
fs.mkdirSync('public', {recursive:true});
// Avoid truncating a file that a running browser has memory-mapped on Windows.
function publish(file,content){
  const data=Buffer.from(content);
  if(fs.existsSync(file)&&fs.readFileSync(file).equals(data))return;
  const next=file+'.'+process.pid+'.tmp';
  fs.writeFileSync(next,data,{flag:'wx'});
  try{fs.renameSync(next,file)}
  finally{fs.rmSync(next,{force:true})}
}
const bundle=esbuild.buildSync({
  entryPoints:['client/game.js'], bundle:true, minify:true, format:'iife',
  write:false,
  target:'es2022', outfile:'public/club.js', logLevel:'info',
  banner:{js:'// Club 68. Generated from client/ by tools/build.cjs. Includes Three.js (MIT), see LICENSES.txt.'}
});
publish('public/club.js',bundle.outputFiles[0].contents);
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
publish('public/fonts.css',css);
licenses+=fs.readFileSync('assets/SOURCES.txt','utf8');
publish('public/LICENSES.txt',licenses);

// A local copy of Pyramid.html may keep a previous script or stylesheet
// in the browser cache. Only change the URL for assets whose content changed.
const original=fs.readFileSync('Pyramid.html','utf8');
const page=original.replace(/\.\/(public\/(?:models\.js|club\.js|style\.css))(?:\?v=[a-f0-9]+)?(?=")/g,(_,file)=>{
  const version=createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0,12);
  return './'+file+'?v='+version;
});
if(page!==original)publish('Pyramid.html',page);

// Keep a single-file option for playing from a USB drive or another folder.
// Inline scripts run after the interface exists (defer only works with src).
if(process.argv.includes('--portable')){
  const asset=name=>fs.readFileSync(path.join('public',name),'utf8');
  const scripts=[];
  const html=page
    .replace(/<link rel="stylesheet" href="\.\/public\/([\w.]+)(?:\?v=[a-f0-9]+)?">/g,
      (_,file)=>'<style>'+asset(file)+'</style>')
    .replace(/<script defer src="\.\/public\/([\w.]+)(?:\?v=[a-f0-9]+)?"><\/script>/g,(_,file)=>{
      scripts.push('<script>'+asset(file).replace(/<\/script/gi,'<\\/script')+'</script>');
      return '';
    })
    .replace('</body>',()=>scripts.join('\n')+
      '\n<script type="text/plain" id="licenses">'+licenses+'</script></body>');
  if(scripts.length!==2||html.includes('href="./public/'))throw Error('Missing embedded game assets');
  fs.mkdirSync('dist',{recursive:true});
  publish('dist/Club68.html',html);
  console.log('Standalone game written to dist/Club68.html');
}
