const BASE_URL =
  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

// populate dropdowns
for (let select of dropdowns) {
  for (let currCode in countryList) {
    const option = document.createElement("option");
    option.value = currCode;
    option.innerText = currCode;

    if (select.name === "from" && currCode === "USD") option.selected = true;
    if (select.name === "to" && currCode === "INR") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => updateFlag(e.target));
}

// update flag
function updateFlag(element) {
  const countryCode = countryList[element.value];
  const img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// fetch exchange rate
async function updateExchangeRate() {
  const amountInput = document.querySelector(".amount input");
  const amount = amountInput.value || 1;

  const from = fromCurr.value.toLowerCase();
  const to = toCurr.value.toLowerCase();

  const URL = `${BASE_URL}/${from}/${to}.json`;
  console.log("FETCHING:", URL);

  const response = await fetch(URL);
  const data = await response.json();

  const rate = data[to];
  msg.innerText = `${amount} ${fromCurr.value} = ${(amount * rate).toFixed(2)} ${toCurr.value}`;
}

btn.addEventListener("click", updateExchangeRate);
window.addEventListener("load", updateExchangeRate);
