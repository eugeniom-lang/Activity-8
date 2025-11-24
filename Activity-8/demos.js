console.log("=== Part A: Asynchronous JavaScript ===");

// Synchronous vs Async Example
console.log("1. Start");
setTimeout(() => console.log("2. Timeout finished (async)"), 1000);
console.log("3. End (sync)");

// Promises
const demoPromise = new Promise((resolve) => {
    setTimeout(() => resolve("Promise resolved!"), 1500);
});

demoPromise.then(msg => console.log(msg));

// Async/Await example
async function asyncDemo() {
    try {
        console.log("Waiting for promise...");
        const result = await demoPromise;
        console.log("Result:", result);
    } catch (err) {
        console.log("Error in asyncDemo:", err);
    }
}

asyncDemo();

// ===============================
// Part B: Fetch API Introduction
// ===============================
console.log("=== Part B: Fetch API ===");

// Basic fetch with .then()
fetch("https://dummyjson.com/quotes/random")
    .then(res => res.json())
    .then(data => console.log("Fetch with .then():", data))
    .catch(err => console.log("Fetch error:", err));

// Async/Await version
async function fetchDemo() {
    try {
        const response = await fetch("https://dummyjson.com/quotes/random");
        const data = await response.json();
        console.log("Fetch with async/await:", data);
    } catch (err) {
        console.log("Async fetch error:", err);
    }
}

fetchDemo();
