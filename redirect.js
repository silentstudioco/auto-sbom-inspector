// 0-second client redirect preserving query string and hash fragment.
const target = document.documentElement.getAttribute("data-redirect-target");
if (target) {
  window.location.replace(target + window.location.search + window.location.hash);
}
