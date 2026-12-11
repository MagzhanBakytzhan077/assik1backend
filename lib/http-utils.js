function sendHtml(res,status,html){res.writeHead(status,{'Content-Type':'text/html; charset=utf-8'});res.end(html);}
function sendJson(res,status,data){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8'});res.end(JSON.stringify(data));}
function parseQuery(params){return Object.fromEntries(params);}
function readBody(req){return new Promise((resolve,reject)=>{let size=0;const chunks=[];req.on('data',chunk=>{size+=chunk.length;if(size>10240){const e=Error('Body too large');e.status=413;reject(e);}else chunks.push(chunk);});req.on('end',()=>resolve(parseQuery(new URLSearchParams(Buffer.concat(chunks).toString()))));req.on('error',reject);});}
module.exports={sendHtml,sendJson,parseQuery,readBody};
