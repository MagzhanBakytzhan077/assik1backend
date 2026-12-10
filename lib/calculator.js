function calculate({dailyRate,startDate,endDate,insurance,driverAge}) {
  const start = new Date(startDate), end = new Date(endDate);
  const days = (end-start)/86400000;
  let weekendDays = 0;
  for(let i=0;i<days;i++) {
    const day = new Date(start.getTime()+i*86400000).getUTCDay();
    if(day===0 || day===6) weekendDays++;
  }
  const subtotal = days*dailyRate;
  const weekend = weekendDays*dailyRate*0.1;
  const insuranceFee = insurance==='full' ? (subtotal+weekend)*0.25 : 0;
  const youngDriver = driverAge<23 ? days*3000 : 0;
  const fees = {weekend, insurance:insuranceFee, youngDriver};
  const total = subtotal+weekend+insuranceFee+youngDriver;
  return {days,weekendDays,subtotal,fees,deposit:total*0.3,total,category:driverAge<23?'Young driver':'Standard driver'};
}
module.exports = calculate;
