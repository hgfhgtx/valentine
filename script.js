const pages = document.querySelectorAll(".page");
let currentPage = 0;

const music = document.getElementById("bgMusic");

// Start music on first click (browser rule)
document.body.addEventListener("click", () => {
  music.play().catch(() => {});
}, { once: true });

function nextPage() {
  pages[currentPage].classList.remove("active");
  currentPage++;
  if (currentPage < pages.length) {
    pages[currentPage].classList.add("active");
  }
}
