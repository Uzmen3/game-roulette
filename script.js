const games = [
  { name: "Call of Duty", category: "FPS" },
  { name: "Fortnite", category: "FPS" },
  { name: "Apex Legends", category: "FPS" },
  { name: "Valorant", category: "FPS" },

  { name: "Minecraft", category: "Sandbox" },
  { name: "Roblox", category: "Sandbox" },
  { name: "Terraria", category: "Sandbox" },
  { name: "The Sims 4", category: "Sandbox" },

  { name: "Elden Ring", category: "Adventure" },
  { name: "Red Dead Redemption 2", category: "Adventure" },
  { name: "The Legend of Zelda", category: "Adventure" },
  { name: "God of War", category: "Adventure" },

  { name: "Rocket League", category: "Sports" },
  { name: "EA Sports FC", category: "Sports" },
  { name: "NBA 2K", category: "Sports" },
];

const pickButton = document.getElementById("pickButton");
const gameName = document.getElementById("gameName");
const gameDescription = document.getElementById("gameDescription");

const categoryButtons = document.querySelectorAll(".category-btn");

const customGame = document.getElementById("customGame");
const customCategory = document.getElementById("customCategory");
const addGameButton = document.getElementById("addGameButton");
const addMessage = document.getElementById("addMessage");

const recentGames = document.getElementById("recentGames");

let selectedCategory = "All";
let history = [];

// Category selection
categoryButtons.forEach((button) => {
  button.addEventListener("click", function () {
    selectedCategory = this.dataset.category;

    categoryButtons.forEach((btn) => {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    this.classList.add("active");
    this.setAttribute("aria-pressed", "true");

    gameName.textContent = "Ready to Play?";

    gameDescription.textContent =
      selectedCategory === "All"
        ? "Choose a game from all categories."
        : "Picking from " + selectedCategory + " games.";
  });
});

// Random game selection
pickButton.addEventListener("click", function () {
  const filteredGames =
    selectedCategory === "All"
      ? games
      : games.filter((game) => game.category === selectedCategory);

  const randomIndex = Math.floor(Math.random() * filteredGames.length);

  const selectedGame = filteredGames[randomIndex];

  gameName.classList.remove("game-result");

  // Trigger the animation again
  void gameName.offsetWidth;

  gameName.textContent = selectedGame.name;
  gameName.classList.add("game-result");

  gameDescription.textContent =
    "Category: " + selectedGame.category + " | Have fun playing!";

  // Add game to history
  history.unshift(selectedGame);

  // Keep only the last five selections
  history = history.slice(0, 5);

  updateHistory();
});

// Add custom game
addGameButton.addEventListener("click", function () {
  const name = customGame.value.trim();
  const category = customCategory.value;

  if (name === "") {
    addMessage.textContent = "Please enter a game name.";
    addMessage.style.color = "#ff7070";
    return;
  }

  const alreadyExists = games.some(
    (game) => game.name.toLowerCase() === name.toLowerCase(),
  );

  if (alreadyExists) {
    addMessage.textContent = "This game is already in your collection.";
    addMessage.style.color = "#ff7070";
    return;
  }

  games.push({
    name: name,
    category: category,
  });

  addMessage.textContent = name + " was added successfully!";
  addMessage.style.color = "#a5ffb5";

  customGame.value = "";
});

// Update recently picked games
function updateHistory() {
  recentGames.innerHTML = "";

  history.forEach((game) => {
    const listItem = document.createElement("li");

    listItem.textContent = game.name + " - " + game.category;

    recentGames.appendChild(listItem);
  });
}
