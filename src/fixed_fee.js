//again amount is viewed in cents rather than dollars with decimals
function calculateFee(amount) {
  if (!Number.isInteger(amount) || amount < 1000 || amount > 100000) {
    throw new Error('Amount must be a whole number between 1000 and 100000'); // The rule that the transfer is between $10 and $1000
  }

  const fee = Math.round(amount * 0.03);
  return Math.max(fee, 200); 
}

module.exports = { calculateFee };
