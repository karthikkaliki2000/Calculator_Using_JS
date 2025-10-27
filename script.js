// Pure function for calculation
function calculate(expression) {
  try {
    if (expression.trim() === "") return "";
    // Use eval for now, but wrapped for testability
    return eval(expression);
  } catch {
    return "Error";
  }
}

// Export for testing (Node.js/Jest)
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { calculate };
}

document.addEventListener("DOMContentLoaded", () => {
  // Selecting display element
  const display = document.getElementById("display");

  // Selecting all button elements
  const buttons = document.querySelectorAll("button");

  // Adding event listeners to each button
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      if (button.classList.contains("equal")) {
        display.value = calculate(display.value);
      } else if (button.classList.contains("clear")) {
        display.value = "";
      } else {
        display.value += button.value;
      }
    });
  });

  const outputDiv = document.getElementById("markdown-output");
  if (outputDiv) {
    const md = "# Hello\nThis is **bold** and *italic* and a [link](https://example.com)";
    const html = markdownToHtml(md);
    outputDiv.innerHTML = html;
  }
});

function markdownToHtml(markdown) {
  let html = markdown;

  // Headings
  html = html.replace(/^###### (.*$)/gim, '<h6>$1</h6>');
  html = html.replace(/^##### (.*$)/gim, '<h5>$1</h5>');
  html = html.replace(/^#### (.*$)/gim, '<h4>$1</h4>');
  html = html.replace(/^### (.*$)/gim, '<h3>$1</h3>');
  html = html.replace(/^## (.*$)/gim, '<h2>$1</h2>');
  html = html.replace(/^# (.*$)/gim, '<h1>$1</h1>');

  // Bold
  html = html.replace(/\*\*(.*?)\*\*/gim, '<b>$1</b>');

  // Italic
  html = html.replace(/\*(.*?)\*/gim, '<i>$1</i>');

  // Links
  html = html.replace(/\[(.*?)\]\((.*?)\)/gim, "<a href='$2'>$1</a>");

  // Line breaks
  html = html.replace(/\n/g, '<br>');

  return html.trim();
}

const md = "# Hello\nThis is **bold** and *italic* and a [link](https://example.com)";
const html = markdownToHtml(md);
console.log(html);
