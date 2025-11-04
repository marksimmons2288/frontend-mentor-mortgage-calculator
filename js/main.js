// JS imports
import computeMortgage from "./calculateMortgage.js";

// HTML Selectors

const mainForm = document.getElementById("mortgageForm");
const amountInput = document.getElementById("amount");
const yearsInput = document.getElementById("years");
const interestInput = document.getElementById("rate");

// Form Event listener
mainForm.addEventListener('submit', (e) => {
    // Prevent the default action
    e.preventDefault();
    // Test submit in console
    console.log('test submit');

    // Getting values
const amount = amountInput.value;
const years = yearsInput.value;
const interest = interestInput.value;

const result = computeMortgage(amount, years, interest);

console.log(result);
git 
});



