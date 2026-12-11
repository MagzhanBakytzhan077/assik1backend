const fs=require('node:fs/promises');
const path=require('node:path');
const file=path.join(__dirname,'../data/history.json');
let queue=Promise.resolve();
async function read(){
  try { const data=JSON.parse(await fs.readFile(file,'utf8')); if(!Array.isArray(data)) throw Error('Invalid history'); return data; }
  catch(e){if(e.code==='ENOENT') return []; throw e;}
}
function update(fn){
  const job=queue.then(async()=>{const data=fn(await read()); await fs.mkdir(path.dirname(file),{recursive:true}); await fs.writeFile(file,JSON.stringify(data,null,2));});
  queue=job.catch(()=>{}); return job;
}
module.exports={read:async()=>{await queue;return read();},append:item=>update(data=>[item,...data]),clear:()=>update(()=>[])};
