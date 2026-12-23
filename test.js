import {readdirSync,readFileSync,existsSync} from 'node:fs'
import assert from 'node:assert/strict'
import handler from './api/contact.js'
import {services} from './content.js'
const files=readdirSync('dist',{recursive:true}).filter(x=>x.endsWith('.html'))
assert.equal(files.length,15)
for(const file of files){
 const html=readFileSync('dist/'+file,'utf8')
 for(const [,url] of html.matchAll(/(?:href|src)="(\/[^"#]*)/g))assert.ok(existsSync('dist'+url+(url.endsWith('/')?'index.html':'')),url)
 assert.equal(html.match(/<h1>/g)?.length,1)
}
for(const s of services)assert.ok(readFileSync('dist'+s.url+'index.html','utf8').includes('<option selected>'+s.title))
const res={status(code){this.code=code;return this},json(obj){this.body=obj},end(){}}
const req={method:'POST',headers:{'content-type':'application/json'},body:{privacy:'on',tipo:'Informazioni',nome:'Test',email:'test@example.com',servizio:'Test',telefono:'',messaggio:'Prova locale'}}
delete process.env.RESEND_API_KEY
await handler(req,res)
assert.equal(res.code,503)
process.env.RESEND_API_KEY='mock'
process.env.DN1_FROM='test@example.com'
global.fetch=async()=>({ok:true,json:async()=>({id:'mock'})})
await handler(req,res)
assert.equal(res.body.sent,true)
req.body.email='errore'
await handler(req,res)
assert.equal(res.code,400)
console.log('OK: 15 pagine, link, preselezioni e API simulata')
