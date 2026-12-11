// Find the parts of the page we need to read from or write to
const amountInput = document.getElementById('amount');
const receiveInput = document.getElementById('receive');
const feeEl = document.getElementById('fee');
const totalEl = document.getElementById('total');
const totalReceiveEl = document.getElementById('total-receive');
const errorEl = document.getElementById('error');

// Turn cents into dollars: 10300 -> "$103.00"
function dollars(cents) {
  return '$' + (cents / 100).toFixed(2);
}

// Ask the API for the fee and show the results on the card
async function updateFee() {
  const amount = amountInput.value;
  receiveInput.value = amount; // USD to USD, so they receive what you send

  const res = await fetch(`/fees?amount=${encodeURIComponent(amount)}`);
  const data = await res.json();

  if (!res.ok) {
    errorEl.textContent = data.error;
    feeEl.textContent = '-';
    totalEl.textContent = '-';
    totalReceiveEl.textContent = '-';
    return;
  }

  errorEl.textContent = '';
  feeEl.textContent = dollars(data.fee_cents);
  totalEl.textContent = dollars(data.total_cents);
  totalReceiveEl.textContent = dollars(data.amount_cents);
}

// Recalculate every time the user types, and once when the page loads
amountInput.addEventListener('input', updateFee);
updateFee();