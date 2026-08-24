let currentPage = 1;
const totalPages = 3;

function nextPage() {
  // Hide current page
  document.getElementById(`page${currentPage}`).classList.remove('active');

  // Cycle to next page
  currentPage = (currentPage % totalPages) + 1;

  // Show next page
  document.getElementById(`page${currentPage}`).classList.add('active');

  // Trigger confetti when reaching Page 3
  if (currentPage === 3) {
    confetti({
      particleCount: 130,
      spread: 85,
      origin: { y: 0.6 },
      colors: ['#ff9a9e', '#fecfef', '#ff6b6b', '#4facfe', '#ffeaa7']
    });
  }
}