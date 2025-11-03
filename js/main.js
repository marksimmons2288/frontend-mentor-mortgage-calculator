// HTML Selectors
const mainForm = document.getElementById("mortgageForm");
const amountImput = document.getElementById("amount");
const termInput = document.getElementById("years");
const interestInput = document.getElementById("rate");

// Form Event listener
mainForm.addEventListener('submit', (e) => {
    // Prevent the default action
    e.preventDefault();
    // Test submit in console
    console.log('test submit');
});

