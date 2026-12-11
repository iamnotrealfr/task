// pricing.js - Order Discount Calculator
function calculateTotal(price, discountPercent) {
  const discount = (price * discountPercent) / 100;
  return price - discount;
}

function applyTax(amount, taxRatePercent) {
  const tax = (amount * taxRatePercent) / 100;
  return Number((amount + tax).toFixed(2));
}

console.log("Final price ($100 with 20% off):", calculateTotal(100, 20));
console.log("With 8% tax:", applyTax(80, 8));
module.exports = { calculateTotal, applyTax };