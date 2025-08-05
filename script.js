function filterGames() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const cards = document.querySelectorAll(".game-card");

  cards.forEach((card) => {
    const gameName = card.querySelector("span").innerText.toLowerCase();
    if (gameName.includes(input)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
}