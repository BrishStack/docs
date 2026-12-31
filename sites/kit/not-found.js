// Only for the page that is not there. Links of a live example have addresses that only the example knows: opened in a new
// tab, they end here. `run.mjs` puts this file beside the page.
const from = document.referrer;
if (from.startsWith(`${location.origin}/`)) {
  const text = document.querySelector('main h1 + p');
  text.insertAdjacentHTML('afterend', '<p>Was it a link of a live example? Its pages are only inside that example. <a>Back to the example</a>');
  text.nextElementSibling.lastChild.href = from;
}
