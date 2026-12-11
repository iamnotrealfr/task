// pricing.js - Order Discount Calculator
function calculateTotal(price, discountPercent) {
  const discount = (price * discountPercent) / 100;
  return price - discount;
}

console.log("Final price ($100 with 20% off):", calculateTotal(100, 20));
module.exports = { calculateTotal };
