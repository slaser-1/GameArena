const games = [
    { title: "GOD OF WAR", genre: "Action", img: "god.jpg", link: "#" },
    { title: "CYBER PUNK", genre: "Action", img: "cyberpunk.jpg", link: "#" },
    { title: "FORZA HORIZON 5", genre: "Racing", img: "forza.webp", link: "#" },
    { title: "GTA 5", genre: "OPEN WORLD", img: "gta.jpg", link: "#" }
];

const grid = document.getElementById('GameArena');
const searchBar = document.getElementById('searchBar');

// Function to display games
function displayGames(filter = "") {
    grid.innerHTML = "";
    const filteredGames = games.filter(g => g.title.toLowerCase().includes(filter.toLowerCase()));
    
    filteredGames.forEach(game => {
        grid.innerHTML += `
            <div class="game-card">
                <img src="${game.img}" alt="${game.title}">
                <div class="card-content">
                    <h3>${game.title}</h3>
                    <p>${game.genre}</p>
                    <a href="${game.link}" class="download-btn">Download Now</a>
                </div>
            </div>
        `;
    });
}

searchBar.addEventListener('input', (e) => displayGames(e.target.value));

displayGames();
if (localStorage.getItem('isLoggedIn') !== 'true') {
    window.location.href = "login.html";
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    window.location.href = "login.html";
}

