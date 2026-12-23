import {createServer} from 'node:http'
import {readFile} from 'node:fs/promises'
import {extname} from 'node:path'
createServer(async(req,res)=>{
 const path=new URL(req.url,'http://localhost').pathname
 if(path==='/api/contact'){res.writeHead(503,{'Content-Type':'application/json'});return res.end('{"sent":false}')}
 try{
 const file='dist'+path+(path.endsWith('/')?'index.html':'')
 const data=await readFile(file)
 res.setHeader('Content-Type',({'.webp':'image/webp','.svg':'image/svg+xml','.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json'})[extname(file)]||'application/octet-stream')
 res.end(data)
 }catch{res.writeHead(404);res.end()}
}).listen(4186,'127.0.0.1',()=>console.log('http://127.0.0.1:4186'))
