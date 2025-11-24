const newQuoteBtn = document.getElementById("newQuoteBtn");
const loading = document.getElementById("loading");
const quoteDisplay = document.getElementById("quoteDisplay");
const errorDisplay = document.getElementById("errorDisplay");

// Fetch Quote Function
async function getQuote() {
    showLoading(true);
    showError(false);

    try {
        const response = await fetch("https://dummyjson.com/quotes/random");

        if (!response.ok) {
            throw new Error("Failed to fetch quote");
        }

        const data = await response.json();
        displayQuote(data.quote, data.author);

    } catch (error) {
        showError(true, "Error loading quote. Please try again.");
    }

    showLoading(false);
}

// UI display helpers
function displayQuote(text, author) {
    quoteDisplay.classList.remove("hidden");

    quoteDisplay.innerHTML = `
        <p>"${text}"</p>
        <h3>- ${author}</h3>
    `;
}

function showLoading(state) {
    loading.classList.toggle("hidden", !state);
}

function showError(state, msg = "") {
    errorDisplay.classList.toggle("hidden", !state);
    if (state) errorDisplay.textContent = msg;
}

// Load initial quote
getQuote();

// Button event
newQuoteBtn.addEventListener("click", getQuote);
