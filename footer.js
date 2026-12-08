// Shared site footer. Each page loads this with a plain script tag where the
// footer belongs.
document.currentScript.insertAdjacentHTML(
  "beforebegin",
  `
<footer>
  <p>CoDad Labs &middot; <a href="https://instagram.com/codadlabs">Instagram</a></p>
</footer>
`,
);
