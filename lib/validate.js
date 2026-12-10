function validate(raw) {
  const errors = {};
  const values = {...raw};
  for(const key of ['dailyRate','driverAge']) {
    const n = Number(raw[key]);
    if(!String(raw[key]??'').trim() || !Number.isFinite(n)) errors[key]='Enter a valid number';
    else values[key]=n;
  }
  if(!errors.dailyRate && (values.dailyRate<0.01 || values.dailyRate>100000000)) errors.dailyRate='Rate must be positive and at most 100000000';
  if(!errors.driverAge && (!Number.isInteger(values.driverAge)||values.driverAge<18||values.driverAge>100)) errors.driverAge='Age must be an integer from 18 to 100';
  for(const key of ['startDate','endDate']) {
    const s=raw[key]||''; const d=new Date(s);
    if(!/^\d{4}-\d{2}-\d{2}$/.test(s)||!Number.isFinite(+d)||d.toISOString().slice(0,10)!==s) errors[key]='Enter a valid date';
  }
  if(!errors.startDate&&!errors.endDate && raw.endDate<=raw.startDate) errors.endDate='End date must be after start date';
  if(!['basic','full'].includes(raw.insurance)) errors.insurance='Choose basic or full';
  return {ok:Object.keys(errors).length===0,values:Object.fromEntries(['dailyRate','startDate','endDate','insurance','driverAge'].map(k=>[k,values[k]])),errors};
}
module.exports=validate;
