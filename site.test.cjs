'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const {createHash} = require('node:crypto');
const {once} = require('node:events');
const {draftURL,readSignature,publicName} = require('./site.js');
const serve = require('./preview.cjs');
const html = fs.readFileSync('index.html','utf8');
const pdf = 'Declaration_of_Intelligence_Independence_ShervinPishevar2027.pdf';
const short = 'assets/3DF39A12-4000-4F79-A589-76FA40553F9F.MP4';
const full = 'assets/Intelligence-Independence-Full.MP4';
const base = 'https://github.com/cjpdsr/Declaration-of-Intelligence-Independence/issues';

test('Name and explicit consent are both required', () => {
  for (const value of ['', '   ', '<script>', 'Name\nOther', 'a&labels=bug', 'A'.repeat(101),null])
    assert.equal(draftURL(value,true), null);
  for (const consent of [undefined, false, 1, 'true']) assert.equal(draftURL('Test',consent),null);
  assert.equal(publicName('  Ana   María  '),'Ana María');
});

function fixture(name) {
  const url = new URL(draftURL(name,true));
  assert.equal(url.origin+url.pathname,base+'/new');
  assert.deepEqual([...url.searchParams.keys()],['title','body']);
  const title = url.searchParams.get('title');
  const body = url.searchParams.get('body');
  assert.equal(title,'Declaration signature: '+name);
  assert.ok(body.includes('I agree to publish my name and GitHub username.'));
  return {number:42,title,body,state:'open',user:{login:'example',type:'User'}};
}

test('A published GitHub issue alone reconstructs a signature for another visitor',() => {
  for (const name of ['李明','Ana-María O’Neil','علی','Sam O\'Connor']) {
    const item = fixture(name);
    item.body = item.body.replaceAll('\n','\r\n');
    assert.deepEqual(readSignature(JSON.parse(JSON.stringify(item))),
      {name, login:'example', url:base+'/42'});
  }
});

test('Closed, unrelated, mismatched and malformed issues, bots and PRs are excluded',() => {
  const item=fixture('Test Name');
  for (const change of [{state:'closed'},{title:'Proposal'},{body:null},{body:'Test Name'},
    {body:item.body+' changed'},{title:'Declaration signature: Another Name'},
    {pull_request:{}},{user:null},{user:{login:'bot',type:'Bot'}},{number:-1},
    {title:'Declaration signature: <img>',body:item.body.replace('Test Name','<img>')}])
    assert.equal(readSignature({...item,...change}),null);
});

test('Every internal anchor resolves and signing is an explicit public GitHub handoff',() => {
  const ids = [...html.matchAll(/ id="([^"]+)"/g)].map(m=>m[1]);
  assert.equal(new Set(ids).size,ids.length);
  for (const [,target] of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(target),target);
  assert.match(html,/GitHub account is required/);
  assert.match(html,/id="consent" required/);
  assert.match(html,/public issue/);
  assert.match(html,/href="assets\/Declaration_of_Intelligence_Independence_ShervinPishevar2027.pdf" download/);
});

test('Preamble, ten sections and proclamation match the PDF-verified transcription',() => {
  const content=html.split('<section id="preamble">')[1].split('<section id="signatures">')[0];
  assert.equal((content.match(/<section id="section-/g)||[]).length,10);
  const words=content.replace(/<[^>]+>/g,' ').toLowerCase().trim().replace(/\s+/g,' ');
  assert.equal(words.split(' ').length,2802);
  assert.equal(createHash('sha256').update(words).digest('hex'),
    '7b201c209a06e54504356382b7f22176bbe21046b3bf8aa66fa1d0534650fb54');
});

test('The original PDF and both release videos match the supplied files',async () => {
  for (const [file,hash] of [
    [pdf,'ddf1320fafd32adb71fa8a9a59a658048b5852d096b8fc328fc314004c51d610'],
    [short,'b6f5eb88bfbaf00a6d7c56667f6103cb9e29755b0c3dfca475ee3ff5ed98fd99'],
    [full,'2dbd945d11eb846d5ebbff1f1e23f83ac00644e66f32f18841de460eab3c718e']
  ]) {
    const digest=createHash('sha256');
    for await(const chunk of fs.createReadStream(file)) digest.update(chunk);
    assert.equal(digest.digest('hex'),hash,file);
  }
});

test('Native video players have the correct order and labels',() => {
  const players=[...html.matchAll(/<video [^>]*controls playsinline[^>]*src="([^"#]+)/g)];
  assert.deepEqual(players.map(match=>match[1]),[short,full]);
  assert.match(html,/Short Video <span>1:33[\s\S]+Full Video <span>18:02/);
});

test('Preview serves only public files and supports seeking in both MP4s',async t=>{
  const server=http.createServer(serve);
  server.listen(0,'127.0.0.1');
  await once(server,'listening');
  t.after(()=>server.close());
  const root='http://127.0.0.1:'+server.address().port+'/';
  for (const file of ['','style.css','site.js','globe.js','assets/'+pdf]) {
    assert.equal((await fetch(root+file,{method:'HEAD'})).status,200,file);
  }
  assert.equal((await fetch(root+'.git/config')).status,404);
  for (const file of [short,full]){
    const response=await fetch(root+file,{headers:{Range:'bytes=500000-500099'}});
    assert.equal(response.status,206);
    assert.equal(response.headers.get('content-type'),'video/mp4');
    assert.equal(response.headers.get('content-range'),'bytes 500000-500099/'+fs.statSync(file).size);
    assert.equal((await response.arrayBuffer()).byteLength,100);
    assert.equal((await fetch(root+file,{headers:{Range:'bytes=999999999-'}})).status,416);
  }
});
