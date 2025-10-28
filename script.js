'use strict';

// Variables
const billInput = document.querySelector('.billInput');
if (!billInput) throw new Error('Missing .billInput element');

const btnInput = document.querySelectorAll('.btn');
if (!btnInput) throw new Error('Missing .btn element');

const formInputBtn = document.querySelector('.custom-tip-percent');
if (!formInputBtn) throw new Error('Missing custom-tip-percent element');

const numberPeople = document.querySelector('.numPeople');
if (!numberPeople) throw new Error('Missing .numPeople element');

// Global Variables
let bill;
let btnValue;
let NumOfPeople;
let inputBtn;

// listening for input changes
billInput.addEventListener('input', function () {
  bill = parseFloat(billInput.value);
  console.log(bill);
  calculatorTip();
});

btnInput.forEach(e => {
  e.addEventListener('click', function (b) {
    btnInput.forEach(btn => {
      btn.classList.remove('active');
    });
    const inputPercent = e.textContent;
    btnValue = parseFloat(inputPercent);
    console.log(btnValue);
    if (b.target === e) {
      e.classList.add('active');
    }
    calculatorTip();
  });
});

formInputBtn.addEventListener('input', function () {
  btnInput.forEach(btn => {
    btnInput.forEach(btn => btn.classList.remove('active'));
  }); // deactivate button

  inputBtn = parseFloat(formInputBtn.value);
  console.log(inputBtn);
  calculatorTip();
});

numberPeople.addEventListener('input', function () {
  NumOfPeople = parseFloat(numberPeople.value);
  console.log(NumOfPeople);
  calculatorTip();
});

// output variables
const amountValue = document.querySelector('#amount-value');
const totalValue = document.querySelector('#totals-value');

// Main Calculator logic

function calculatorTip() {
  // check if number of people is equals or less than 0
  if (NumOfPeople <= 0) {
    amountValue.textContent = '$0.00';
    totalValue.textContent = '$0.00';
    return;
  }
  // Button input variables
  const validInputs =
    bill != undefined &&
    !isNaN(bill) &&
    btnValue != undefined &&
    !isNaN(btnValue) &&
    NumOfPeople > 0;

  // custom input helper variables
  const validCustomInput =
    inputBtn != undefined &&
    !isNaN(inputBtn) &&
    !btnValue &&
    NumOfPeople != undefined;

  // Calculator Logic conditionals
  if (validInputs) {
    const tipPerPerson = (bill * btnValue) / 100 / NumOfPeople;
    const totalPerPerson = (bill + (bill * btnValue) / 100) / NumOfPeople;

    amountValue.textContent = `$ ${tipPerPerson.toFixed(2)}`;
    totalValue.textContent = `$ ${totalPerPerson.toFixed(2)}`;
  } else if (validCustomInput) {
    const tipPerPer = (bill * inputBtn) / 100 / NumOfPeople;
    const totalPer = (bill + (bill * inputBtn) / 100) / NumOfPeople;

    amountValue.textContent = `$ ${tipPerPer.toFixed(2)}`;
    console.log(amountValue.textContent);
    totalValue.textContent = `$ ${totalPer.toFixed(2)}`;
    console.log(totalValue.textContent);
  }
}
// Reset Logic
const reset = document.querySelector('.reset');
reset.addEventListener('click', function () {
  amountValue.textContent = '$0.00';
  totalValue.textContent = '$0.00';
  billInput.value = '';
  formInputBtn.value = '';
  numberPeople.value = '';
  btnInput.forEach(btn => btn.classList.remove('active'));
  bill = undefined;
  btnValue = undefined;
  inputBtn = undefined;
  NumOfPeople = undefined;
});
