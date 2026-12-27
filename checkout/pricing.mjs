// Conservative price floor for staging. All values are integer cents/basis points.
// This is a pricing reserve, not a separate customer card surcharge.
// Production must confirm actual processing/tax fees and tax jurisdictions first.
export function protectedPrice(target, shipping, {feeBps=500, fixedFee=30, taxBps=1500}={}) {
  for (const n of [target,shipping,feeBps,fixedFee,taxBps]) if (!Number.isSafeInteger(n)||n<0) throw new Error("Invalid pricing input");
  if(target<1||target>1000000||shipping>1000000||feeBps>2000||taxBps>3000||fixedFee>10000) throw new Error("Unsupported pricing input");
  const base=target+shipping;
  const feeAt=(preTax)=>Math.ceil((preTax+Math.ceil(preTax*taxBps/10000))*feeBps/10000)+fixedFee;
  let total=base;
  while(total-base<feeAt(total)) total=base+feeAt(total);
  // Round item price to the next whole dollar for simple advertised prices.
  const itemPrice=Math.ceil((total-shipping)/100)*100;
  return {itemPrice, shipping, preTaxTotal:itemPrice+shipping, feeReserve:feeAt(itemPrice+shipping), protectedNet:itemPrice+shipping-shipping-feeAt(itemPrice+shipping)};
}
