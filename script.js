const state = {
  bill: 0,
  people: 1,
  tipPercent: 0,
  tipAmountPerson: 0,
  totalSumPerson: 0
};

// 2. DOM Elemente auswählen
const tipOptions = document.querySelector('.tip-options');
const reset = document.querySelector('#reset');
const amountInput = document.querySelector('#amount-input');
const nop = document.querySelector('.nop-input');
const customTipInput = document.querySelector('.custom-tip');
const resultTotal = document.querySelector('#totalSumPerson');
const tipTotal = document.querySelector('#tipAmountPerson');
const customTip = document.querySelector('.custom-tip');
const errorMessage = document.querySelector('#errorMessage');

customTip.addEventListener('click', (e) => {
  document.querySelectorAll('.tip-options button')
        .forEach(btn => btn.classList.remove('active'));

  e.target.classList.add('active');
});

tipOptions.addEventListener('click', (e) => {
  if (e.target.matches('button[data-tip]')) {
    const tipValue = Number(e.target.dataset.tip);
    console.log('Clicked tip:', tipValue);
    state.tipPercent = tipValue;
    calculate();

    
    customTip.classList.remove('active');

    document.querySelectorAll('.tip-options button')
      .forEach(btn => btn.classList.remove('active'));


    e.target.classList.add('active');
  }
});

reset.addEventListener('click', (e) => {
    e.preventDefault();
    console.log('Reset gedrückt!');

    // Reset aller Eingaben
    if(customTipInput) customTipInput.value = '';
    if(nop) nop.value = '';
    if(amountInput) amountInput.value = '';
    if(resultTotal) resultTotal.textContent = '$0';
    if(tipTotal) tipTotal.textContent = '$0';
    customTip.classList.remove('active');
    document.querySelectorAll('.tip-options button')
        .forEach(btn => btn.classList.remove('active'));

    state.bill = 0;
    state.people = 1;
    state.tipPercent = 0;
});


amountInput.addEventListener('input', () => {
    state.bill = Number(amountInput.value);
    console.log(state.bill);
    calculate();
});

nop.addEventListener('input', () => {
    state.people = Number(nop.value);
    if (state.people <= 0) {
      errorMessage.hidden = false;
    } else {
        errorMessage.hidden = true;
        calculate();
    }
    
});

customTip.addEventListener('input', () => {
    state.tipPercent = Number(customTip.value);
    console.log(state.tipPercent);
    calculate();
});

function calculate() {
  if (state.bill <= 0 || state.people <= 0) {
    console.log("Warte auf Eingaben...");
    return;
  }

  const sum = (state.bill * (1 + state.tipPercent / 100)) / state.people;
  const tipAmount = ((state.bill * (1 + state.tipPercent / 100))- state.bill) / state.people;

  if (Number.isInteger(tipAmount)) {
    state.tipAmountPerson = tipAmount;
    tipTotal.innerHTML = `$${state.tipAmountPerson}`;
  } else {
    state.tipAmountPerson = tipAmount.toFixed(2);
    tipTotal.innerHTML = `$${state.tipAmountPerson}`;
  }

  if (Number.isInteger(sum)) {
    state.totalSumPerson = sum;
    resultTotal.innerHTML = `$${state.totalSumPerson}`;
  } else {
    state.totalSumPerson = sum.toFixed(2);
    resultTotal.innerHTML = `$${state.totalSumPerson}`;
  }
}

