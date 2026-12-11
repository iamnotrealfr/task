// formatter.js - Currency Formatting Utility
function formatUSD(amount) {
  return `$${Number(amount).toFixed(2)}`;
}

module.exports = { formatUSD };
