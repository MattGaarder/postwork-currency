// get elements by ID from HTML

const form = document.getElementById('form');
const amountEl = document.getElementById('amount');
const fromEl = document.getElementById('from');
const toEl = document.getElementById('to');
const output = document.getElementById('output');

// API key for https://www.exchangerate-api.com/docs/pair-conversion-requests where we will be making our calls

const API_KEY = "8e98bf0502915e0f2461de87";

// listing currency codes as strings for simplicity 

const currencies = ["USD", "EUR", "GBP", "JPY", "AUD", "ARS", "LYD", "SSP", "SYP"];

// iterate through currency array creating an option element for each element in the array https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/option
// we give a value to the element for later calculation and also text content for display in the element (do this for to and from "select" dropdowns)

for (const currencyCode of currencies) {
    const opt1 = document.createElement('option');
    opt1.value = currencyCode; opt1.textContent = currencyCode;
    fromEl.appendChild(opt1);
    console.log(opt1);

    const opt2 = document.createElement('option');
    opt2.value = currencyCode; opt2.textContent = currencyCode;
    toEl.appendChild(opt2);

}

// default values

fromEl.value = "USD";
toEl.value = "EUR";

// event listener triggered on form submit

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // getting all the values (as defined above for our dropwdowns)

    const amount = parseFloat(amountEl.value);
    const from = fromEl.value;
    const to = toEl.value;

    // text for when waiting for the call to finish

    output.textContent = "Converting...";

    try {

        // our api call constructed with our values retrieved above https://www.exchangerate-api.com/docs/pair-conversion-requests

        const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/pair/${from}/${to}/${amount}`
        const res = await fetch(url);

        // validation and getting desired data from our response to the call

        if(!res.ok) throw new Error("No network");

        const data = await res.json();
        if(data.result !== "success") {
            throw new Error("API error: " + data[error-type]); 
        }
        const converted = data.conversion_result;
        const rate = data.conversion_rate;

        // using interpolated string to display the result in our output p element
        
        output.textContent = `${formatMoney(amount, from)} = ${formatMoney(converted, to)} (Rate: ${rate})`;

    } catch (err) {
        console.log(err);
        output.textContent = "Sorry there was an error, please try again later."
    }

});

// using Intl.NumberFormat constructor to display our results correctly 
// see here for more details https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat/NumberFormat

function formatMoney(amount, currency) {
    try {
        return new Intl.NumberFormat(undefined, { style: "currency", currency: currency}).format(amount);
    } catch {
        return value + currency;
    }
};
