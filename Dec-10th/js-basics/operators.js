const annualPremium = 600;
const discount = 60;
const monthlyPremium = (annualPremium - discount) / 12;
console.log('Monthly premium:', monthlyPremium);
console.log('Within budget:', monthlyPremium <= 50);
console.log('Discount applied:', discount > 0 && discount < annualPremium);
