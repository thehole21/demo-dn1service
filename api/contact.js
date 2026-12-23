export default async function handler(req,res){
 if(req.method!=='POST')return res.status(405).end()
 if(!process.env.RESEND_API_KEY||!process.env.DN1_FROM)return res.status(503).json({sent:false})
 const d=req.body
 if(!req.headers['content-type']?.startsWith('application/json')||!d||d.privacy!=='on'||!['nome','tipo','email','servizio','messaggio','telefono'].every(k=>typeof d[k]==='string'&&d[k].length<=(k==='messaggio'?1300:150))||!d.nome.trim()||d.messaggio.trim().length<10||!/^\S+@\S+\.\S+$/.test(d.email)||/[\r\n]/.test(d.tipo+d.servizio+d.email))return res.status(400).json({sent:false})
 try{
 const response=await fetch('https://api.resend.com/emails',{method:'POST',headers:{Authorization:'Bearer '+process.env.RESEND_API_KEY,'Content-Type':'application/json'},body:JSON.stringify({from:process.env.DN1_FROM,to:'commerciale@dn1service.it',reply_to:d.email,subject:d.tipo+' · '+d.servizio,text:[d.nome,d.email,d.telefono,'',d.messaggio].join('\n')}),signal:AbortSignal.timeout(9000)})
 const sent=response.ok&&!!(await response.json()).id
 return res.status(sent?200:502).json({sent})
 }catch{return res.status(502).json({sent:false})}
}
