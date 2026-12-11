const http=require('node:http');
const fs=require('node:fs/promises');
const path=require('node:path');
const {randomUUID}=require('node:crypto');
const calculate=require('./lib/calculator');
const validate=require('./lib/validate');
const storage=require('./lib/storage');
const {sendHtml,sendJson,readBody,parseQuery}=require('./lib/http-utils');
const student=require('./student.json');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const page=body=>`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Car Rental</title><link rel="stylesheet" href="/style.css"></head><body><main>${body}<footer>${esc(student.name)} | ${esc(student.id)} | Variant 11</footer></main></body></html>`;
async function form(values={},errors={}){
 let html=await fs.readFile(path.join(__dirname,'public/index.html'),'utf8');
 const fields={...values,basic:values.insurance==='full'?'':'selected',full:values.insurance==='full'?'selected':'',errors:Object.entries(errors).map(([k,v])=>`<p class="error">${esc(k)}: ${esc(v)}</p>`).join('')};
 return page(html.replace(/\{\{(\w+)\}\}/g,(_,k)=>k==='errors'?fields.errors:esc(fields[k])));
}
const routes={'/':['GET'],'/style.css':['GET'],'/calculate':['POST'],'/api/calculate':['GET'],'/api/history':['GET','DELETE'],'/about':['GET'],'/history':['GET']};
const money=n=>n.toFixed(2)+' KZT';
const server=http.createServer(async(req,res)=>{
 const start=performance.now();res.on('finish',()=>console.log(`${new Date().toISOString()} ${req.method} ${req.url} ${res.statusCode} ${(performance.now()-start).toFixed(1)}ms`));
 const url=new URL(req.url,'http://localhost');const p=url.pathname;const api=p.startsWith('/api/');
 const error=(status,message)=>api?sendJson(res,status,{error:message}):sendHtml(res,status,page(`<h1>${status}</h1><p>${esc(message)}</p><a href="/">Home</a>`));
 try{
  if(!Object.hasOwn(routes,p)) return error(404,'Not found');
  if(!routes[p].includes(req.method)){res.setHeader('Allow',routes[p].join(', '));return error(405,'Method not allowed');}
  if(p==='/') return sendHtml(res,200,await form());
  if(p==='/style.css'){const css=await fs.readFile(path.join(__dirname,'public/style.css'));res.writeHead(200,{'Content-Type':'text/css; charset=utf-8'});return res.end(css);}
  if(p==='/about') return sendHtml(res,200,page(`<h1>About</h1><p>Variant 11 — Car Rental</p><p>${esc(student.name)} — ${esc(student.id)}</p><a href="/">Home</a>`));
  if(p==='/calculate'||p==='/api/calculate'){
   const raw=api?parseQuery(url.searchParams):await readBody(req);const checked=validate(raw);
   if(!checked.ok) return api?sendJson(res,400,{error:'ValidationError',details:checked.errors}):sendHtml(res,400,await form(raw,checked.errors));
   const input=checked.values,result=calculate(input),createdAt=new Date().toISOString();
   await storage.append({id:randomUUID(),input,result,createdAt});
   if(api) return sendJson(res,200,{input,result,calculatedAt:createdAt});
   return sendHtml(res,200,page(`<h1>Rental result</h1><p class="${input.driverAge<23?'young':'standard'}">${result.category}</p><pre>${esc(JSON.stringify(input,null,2))}</pre><p>Days: ${result.days} | Weekend days: ${result.weekendDays}</p><p>Subtotal: ${money(result.subtotal)}</p><p>Weekend fee: ${money(result.fees.weekend)}</p><p>Insurance: ${money(result.fees.insurance)}</p><p>Young driver fee: ${money(result.fees.youngDriver)}</p><p>Deposit: ${money(result.deposit)}</p><h2>Total: ${money(result.total)}</h2><a href="/">Calculate again</a> · <a href="/history">Last 10 calculations</a>`));
  }
  if(p==='/history'){const items=(await storage.read()).slice(0,10);return sendHtml(res,200,page('<h1>History</h1>'+items.map(i=>`<p>${esc(i.createdAt)} — ${money(i.result.total)}</p>`).join('')+'<a href="/">Home</a>'));}
  if(req.method==='DELETE'){await storage.clear();res.writeHead(204);return res.end();}
  const limit=url.searchParams.has('limit')?Number(url.searchParams.get('limit')):20;
  if(!Number.isInteger(limit)||limit<1||limit>100)return error(400,'Invalid limit');
  return sendJson(res,200,(await storage.read()).slice(0,limit));
 }catch(e){console.error(e);return error(e.status||500,e.status===413?'Body too large':'Internal server error');}
});
server.listen(process.env.PORT||3000,()=>console.log('Server started'));
