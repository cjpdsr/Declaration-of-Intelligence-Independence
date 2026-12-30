'use strict';
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const pdf = 'Declaration_of_Intelligence_Independence_ShervinPishevar2027.pdf';
const files = new Set(['index.html','style.css','globe.js','site.js','assets/'+pdf,
  'assets/3DF39A12-4000-4F79-A589-76FA40553F9F.MP4','assets/Intelligence-Independence-Full.MP4']);
const types = {'.js':'text/javascript','.html':'text/html; charset=utf-8',
  '.css':'text/css','.pdf':'application/pdf','.MP4':'video/mp4'};

function serve(req,res) {
  if (!['GET','HEAD'].includes(req.method)) return res.writeHead(405).end();
  const file = req.url.split('?')[0].slice(1) || 'index.html';
  if (!files.has(file)) return res.writeHead(404).end();
  const source = path.join(__dirname,file === 'assets/'+pdf ? pdf : file);
  const stat = fs.statSync(source,{throwIfNoEntry:false});
  if (!stat) return res.writeHead(404).end('Missing file. See DEPLOYMENT.md.');
  const size = stat.size;
  const match = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range);
  const start = !match ? 0 : match[1] ? Number(match[1]) : Math.max(0,size-Number(match[2]));
  const end = match && match[1] && match[2] ? Math.min(Number(match[2]),size-1) : size-1;
  if (start>end) return res.writeHead(416,{'Content-Range':'bytes */'+size}).end();
  res.setHeader('Content-Type',types[path.extname(file)]);
  res.setHeader('Accept-Ranges','bytes');
  res.setHeader('Content-Length',end-start+1);
  if (match) res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+size);
  res.writeHead(match?206:200);
  if (req.method==='HEAD') return res.end();
  const stream = fs.createReadStream(source,{start,end});
  stream.on('error',() => res.destroy());
  res.on('close',() => stream.destroy());
  stream.pipe(res);
}

if (require.main === module) {
  const port = Number(process.env.PORT || 4173);
  http.createServer(serve).listen(port,'127.0.0.1',() => console.log('http://127.0.0.1:'+port+'/'));
}
module.exports = serve;
