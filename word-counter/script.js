// 1. Grab the elements we need from the page
const textInput = document.getElementById("text-input");
const wordCount = document.getElementById("word-count");
const charCount = document.getElementById("char-count");

// 2. Count again every time the text changes
function updateCounts() {
  const text = textInput.value;
  const trimmed = text.trim(); // remove spaces at the start and end

  // Split on spaces and new lines. Empty text means 0 words.
  const words = trimmed === "" ? 0 : trimmed.split(/\s+/).length;

  wordCount.textContent = words;
  charCount.textContent = text.length; // includes spaces
}

// 3. Run the function whenever the user types or pastes
textInput.addEventListener("input", updateCounts);

// 4. Run once on load, in case the browser kept old text
updateCounts();
