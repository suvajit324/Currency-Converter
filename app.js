// Use exchangerate-api.com - free tier, CORS enabled, reliable
const API_URL = "https://api.exchangerate-api.com/v4/latest";

const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");

console.log("✓ app.js loaded - DOM elements found:", {
  dropdowns: dropdowns.length,
  button: !!btn,
  fromSelect: !!fromCurr,
  toSelect: !!toCurr,
  msgDiv: !!msg,
});

// Define updateFlag first (before it's called)
const updateFlag = (element) => {
  const currCode = element.value;
  const countryCode = countryList[currCode];
  const newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
  const img = element.parentElement.querySelector("img");
  if (img) {
    img.src = newSrc;
  }
};

// Populate dropdown options
for (let select of dropdowns) {
  for (let currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if (select.name === "from" && currCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && currCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }

  select.addEventListener("change", (evt) => {
    updateFlag(evt.target);
  });
}

// Set initial flags
updateFlag(fromCurr);
updateFlag(toCurr);

const updateExchangeRate = async () => {
  console.log("🔄 updateExchangeRate called");
  
  let amount = document.querySelector(".amount input");
  let amtVal = parseFloat(amount.value);
  
  if (isNaN(amtVal) || amtVal <= 0) {
    amtVal = 1;
    amount.value = "1";
  }

  const from = fromCurr.value;
  const to = toCurr.value;
  
  msg.innerText = "⏳ Loading...";
  const url = `${API_URL}/${from}`;
  
  console.log(`📡 Fetching: ${url}`);
  
  try {
    const response = await fetch(url);
    console.log(`Response status: ${response.status}`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log("✓ Data received:", data);
    
    if (!data.rates || !data.rates[to]) {
      msg.innerText = `❌ Currency ${to} not found`;
      return;
    }
    
    const rate = data.rates[to];
    const finalAmount = (amtVal * rate).toFixed(2);
    
    msg.innerText = `${amtVal} ${from} = ${finalAmount} ${to}`;
    console.log(`✓ Conversion complete: ${amtVal} ${from} @ rate ${rate} = ${finalAmount} ${to}`);
    
  } catch (error) {
    console.error("❌ Error:", error);
    msg.innerText = `❌ Error: ${error.message}`;
  }
};

// Attach button click listener
if (btn) {
  btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    updateExchangeRate();
  });
  console.log("✓ Button listener attached");
} else {
  console.error("❌ Button not found!");
}

// Auto-fetch on page load
window.addEventListener("load", () => {
  console.log("📄 Page loaded - fetching initial rates");
  updateExchangeRate();
});