function quote(basePremium, discount = 0) {
  return basePremium - discount;
}
const monthly = (annual) => annual / 12;
console.log('Standard quote:', quote(600));
console.log('Discounted monthly quote:', monthly(quote(600, 60)));
