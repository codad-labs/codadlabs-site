// Shared site header. Each page loads this with a plain script tag where the
// header belongs, so the header renders before the rest of the page.
document.currentScript.insertAdjacentHTML("beforebegin", `
<header>
  <a class="logo" href="/"><img src="/images/logo.png" alt="CoDad Labs" /></a>
  <nav>
    <ul>
      <li><a href="/about/">About</a></li>
      <li>
        <details>
          <summary>Portfolio</summary>
          <ul>
            <li><a href="/portfolio/cielito-lindo/">Cielito Lindo</a></li>
            <li><a href="/portfolio/max-loads/">Max Loads</a></li>
          </ul>
        </details>
      </li>
      <li><a href="/events/">Events</a></li>
      <li><a href="/merch/">Merch</a></li>
      <li><a href="https://givebutter.com/cielitolindo">Donate</a></li>
      <li><a href="https://instagram.com/codadlabs">Instagram</a></li>
    </ul>
  </nav>
</header>
`);

for (const link of document.querySelectorAll("header nav a")) {
  if (link.getAttribute("href") === location.pathname) {
    link.setAttribute("aria-current", "page");
    link.closest("details")?.classList.add("current");
  }
}
