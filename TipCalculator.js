const currencySelect = document.getElementById('currency');
const amountInput = document.getElementById('amount');
const customTipInput = document.getElementById('customTipInput');
const customTipValue = document.getElementById('customTipValue');
const peopleInput = document.getElementById('people');
const resultDiv = document.getElementById('result');
const resultTotal = document.getElementById('result-total');
const resultTip = document.getElementById('result-tip');
const resultTotalTip = document.getElementById('result-total-tip');
const tipPerPerson = document.getElementById('tip-per-person');
const totalPerPerson = document.getElementById('total-per-person');
const tipButtons = document.querySelectorAll('.tip-btn');
const resetBtn = document.getElementById('resetBtn');

let currentTipPercent = 15;

tipButtons.forEach(btn => {
  btn.addEventListener('click', function () {
    tipButtons.forEach(b => b.classList.remove('active'));
    this.classList.add('active');
    const tipValue = this.getAttribute('data-tip');
    if (tipValue === 'custom') {
      customTipInput.classList.add('show');
    } else {
      customTipInput.classList.remove('show');
      currentTipPercent = parseInt(tipValue);
    }
    updateDisplay();
  });
});

currencySelect.addEventListener('change', updateDisplay);
amountInput.addEventListener('input', updateDisplay);
customTipValue.addEventListener('input', updateDisplay);
peopleInput.addEventListener('input', updateDisplay);

resetBtn.addEventListener('click', function () {
  // Reset all input values
  currencySelect.value = 'USD';
  amountInput.value = '';
  customTipValue.value = '';
  peopleInput.value = '1';

  // Reset tip buttons
  tipButtons.forEach(b => b.classList.remove('active'));
  tipButtons[1].classList.add('active');
  currentTipPercent = 15;

  // Hide custom tip input
  customTipInput.classList.remove('show');

  // Clear results
  resultDiv.classList.remove('show');

  // Clear all validation messages and styles
  amountInput.classList.remove('error', 'valid');
  customTipValue.classList.remove('error', 'valid');
  peopleInput.classList.remove('error', 'valid');

  document.getElementById('amountError').classList.remove('error', 'success');
  document.getElementById('amountError').textContent = '';
  document.getElementById('customTipError').classList.remove('error', 'success');
  document.getElementById('customTipError').textContent = '';
  document.getElementById('peopleError').classList.remove('error', 'success');
  document.getElementById('peopleError').textContent = '';
});

function updateDisplay() {
  const currency = currencySelect.value;
  const amount = parseFloat(amountInput.value) || 0;
  const numPeople = parseFloat(peopleInput.value) || 1;
  let tipPercent = currentTipPercent;

  // Check if custom tip is selected and get custom value
  const activeBtn = document.querySelector('.tip-btn.active');
  if (activeBtn && activeBtn.getAttribute('data-tip') === 'custom') {
    tipPercent = parseFloat(customTipValue.value) || 0;
  }

  if (amount > 0) {
    const tipAmount = (amount / 100) * tipPercent;
    const totalWithTip = amount + tipAmount;
    const perPersonAmount = tipAmount / numPeople;
    const totalTip = totalWithTip / numPeople;
    resultTotal.textContent = `Bill: ${currency} ${amount.toFixed(2)}`;
    resultTip.textContent = `Tip (${tipPercent}%): ${currency} ${tipAmount.toFixed(2)}`;
    resultTotalTip.textContent = `Total: ${currency} ${totalWithTip.toFixed(2)}`
    tipPerPerson.textContent = `Tip Per Person: ${currency} ${perPersonAmount.toFixed(2)}`;
    totalPerPerson.textContent = `Total Per Person: ${currency} ${totalTip.toFixed(2)}`
    resultDiv.classList.add('show');
  } else {
    resultDiv.classList.remove('show');
  }
}

function validateAmount() {
  const amountError = document.getElementById('amountError');
  const amount = parseFloat(amountInput.value);

  amountInput.classList.remove('error', 'valid');
  amountError.classList.remove('error', 'success');
  amountError.textContent = '';

  if (amountInput.value === '') {
    amountInput.classList.add('error');
    amountError.classList.add('error');
    amountError.textContent = 'Amount is required';
    return false;
  }

  if (amount <= 0) {
    amountInput.classList.add('error');
    amountError.classList.add('error');
    amountError.textContent = 'Amount must be greater than 0';
    return false;
  }

  amountInput.classList.add('valid');
  amountError.classList.add('success');
  amountError.textContent = 'Valid amount';
  return true;
}

function validatePeople() {
  const peopleError = document.getElementById('peopleError');
  const people = parseFloat(peopleInput.value);

  peopleInput.classList.remove('error', 'valid');
  peopleError.classList.remove('error', 'success');
  peopleError.textContent = '';

  if (peopleInput.value === '') {
    peopleInput.classList.add('error');
    peopleError.classList.add('error');
    peopleError.textContent = 'Number of people is required';
    return false;
  }

  if (people < 1 || !Number.isInteger(people)) {
    peopleInput.classList.add('error');
    peopleError.classList.add('error');
    peopleError.textContent = 'Must be at least 1 person';
    return false;
  }

  if (people > 150) {
    peopleInput.classList.add('error');
    peopleError.classList.add('error');
    peopleError.textContent = 'Cannot exceed 150 people';
    return false;
  }

  peopleInput.classList.add('valid');
  peopleError.classList.add('success');
  peopleError.textContent = 'Valid';
  return true;
}

function validateCustomTip() {
  const customTipError = document.getElementById('customTipError');
  const customTip = parseFloat(customTipValue.value);

  customTipValue.classList.remove('error', 'valid');
  customTipError.classList.remove('error', 'success');
  customTipError.textContent = '';

  const activeBtn = document.querySelector('.tip-btn.active');
  if (activeBtn && activeBtn.getAttribute('data-tip') !== 'custom') {
    return true;
  }

  if (customTipValue.value === '') {
    customTipValue.classList.add('error');
    customTipError.classList.add('error');
    customTipError.textContent = 'Custom tip is required';
    return false;
  }

  if (customTip < 0) {
    customTipValue.classList.add('error');
    customTipError.classList.add('error');
    customTipError.textContent = 'Tip cannot be negative';
    return false;
  }

  if (customTip > 100) {
    customTipValue.classList.add('error');
    customTipError.classList.add('error');
    customTipError.textContent = 'Tip cannot exceed 100%';
    return false;
  }

  customTipValue.classList.add('valid');
  customTipError.classList.add('success');
  customTipError.textContent = 'Valid';
  return true;
}

amountInput.addEventListener('blur', validateAmount);
amountInput.addEventListener('input', validateAmount);
peopleInput.addEventListener('blur', validatePeople);
peopleInput.addEventListener('input', validatePeople);
customTipValue.addEventListener('blur', validateCustomTip);
customTipValue.addEventListener('input', validateCustomTip);