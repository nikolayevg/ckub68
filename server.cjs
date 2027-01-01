'use strict';
const http=require('node:http'), fs=require('node:fs'),path=require('node:path');
const {command,clean}=require('./game.cjs');
const mime={html:'text/html',css:'text/css',js:'text/javascript',txt:'text/plain'};
function loadPages(){
 const pages=new Map();
 for(const name of ['Pyramid.html','public/club.js','public/models.js','public/fonts.css','public/style.css','public/LICENSES.txt']){
  const file=path.join(__dirname,name);
  const data=fs.readFileSync(file);
  pages.set('/'+name,{data,type:mime[path.extname(name).slice(1)]+'; charset=utf-8',
   tag:'"'+data.length+'-'+Math.trunc(fs.statSync(file).mtimeMs)+'"'});
 }
 pages.set('/',pages.get('/Pyramid.html'));
 return pages;
}
let pages=loadPages();
function createServer(){return http.createServer((req,res)=>{
 function send(code,obj){
  res.writeHead(code,{'Content-Type':'application/json; charset=utf-8',
   'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});
  res.end(JSON.stringify(obj))
 }
 const url=req.url.split('?')[0];
 if((req.method==='GET'||req.method==='HEAD')&&pages.has(url)){
  const {data,type,tag}=pages.get(url);
  const cached=req.headers['if-none-match']===tag;
  res.writeHead(cached?304:200,{'Content-Type':type,ETag:tag,'Cache-Control':'no-cache',
   'X-Content-Type-Options':'nosniff','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY',
   ...(!cached?{'Content-Length':data.length}:{})});
  return res.end(cached||req.method==='HEAD'?undefined:data)
 }
 if(req.method!=='POST'||url!=='/api')return send(404,{error:'Нет такого адреса'});
 if(req.headers['content-type']!=='application/json'||req.headers['sec-fetch-site']==='cross-site')return send(403,{error:'Недопустимый запрос'});
 let data='';
 req.setEncoding('utf8');
 req.on('data',chunk=>{
  if(res.writableEnded)return;
  data+=chunk;if(data.length>4096)send(413,{error:'Слишком длинный запрос'})
 });
 req.on('end',()=>{
  if(res.writableEnded)return;
  let p;
  try{p=JSON.parse(data)}catch{return send(400,{error:'Неверный формат'})}
  try{send(200,command(p))}catch(e){send(409,{error:e.message})}
 });
})}
if(require.main===module){
 // Swap the whole client together, preserving in-memory multiplayer rooms.
 if(process.platform!=='win32')process.on('SIGHUP',()=>{
  try{pages=loadPages()}catch(error){console.error('Client reload failed',error.message)}
 });
 setInterval(clean,60000).unref();
 const server=createServer();
 server.requestTimeout=15000;
 const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||8080);
 server.listen(port,host,()=>console.log('Клуб 68: http://'+host+':'+server.address().port));
}
module.exports={createServer};
