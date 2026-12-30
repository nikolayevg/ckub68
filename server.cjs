'use strict';
const http=require('node:http'), fs=require('node:fs'),path=require('node:path');
const {command,clean}=require('./game.cjs');
const page=fs.readFileSync(path.join(__dirname,'Pyramid.html'));
setInterval(clean,60000).unref();
const server=http.createServer((req,res)=>{
 function send(code,obj){
  res.writeHead(code,{'Content-Type':obj===page?'text/html; charset=utf-8':'application/json; charset=utf-8',
   'X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Referrer-Policy':'no-referrer','X-Frame-Options':'DENY'});
  res.end(obj===page?page:JSON.stringify(obj))
 }
 const url=req.url.split('?')[0];
 if(req.method==='GET'&&['/','/Pyramid.html'].includes(url))return send(200,page);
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
});
server.requestTimeout=15000;
const host=process.env.HOST||'127.0.0.1',port=Number(process.env.PORT||8080);
server.listen(port,host,()=>console.log('Клуб 68: http://'+host+':'+port));
