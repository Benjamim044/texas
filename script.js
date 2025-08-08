// Inicializa o mapa centrado no Texas
const map = L.map("map").setView([31.0, -100.0], 5);

// Tile layer dark (CartoDB)
L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
  maxZoom: 18,
  attribution:
    '&copy; <a href="https://carto.com/attributions">CARTO</a> | &copy; OpenStreetMap',
}).addTo(map);

// Ícone personalizado (opcional)
const cowboyIcon = L.icon({
  iconUrl: "assets/cowboy-icon.png", // Coloque a imagem nesta pasta
  iconSize: [32, 37],
  iconAnchor: [16, 37],
  popupAnchor: [0, -35],
});

// Dados dos pontos turísticos
const pontos = [
  {
    nome: "The Alamo",
    cidade: "San Antonio",
    latlng: [29.425967, -98.486142],
    desc: "Local icônico da Batalha do Alamo em 1836, símbolo da luta pela independência do Texas.",
    img: "assets/Alamo.jpg",
  },
  {
    nome: "Fort Worth Stockyards",
    cidade: "Fort Worth",
    latlng: [32.781129, -97.332415],
    desc: "Antiga área de comércio de gado que preserva o charme do Velho Oeste com rodeios e saloons.",
    img: "assets/FortWorth.jpg",
  },
  {
    nome: "Texas Ranger Hall of Fame",
    cidade: "Waco",
    latlng: [31.549333, -97.146669],
    desc: "Museu que homenageia os lendários Texas Rangers, heróis do Velho Oeste.",
    img: "assets/TexasRanger.jpg",
  },
  {
    nome: "Palo Duro Canyon",
    cidade: "Canyon",
    latlng: [34.9886, -101.9182],
    desc: "Segundo maior cânion dos EUA, cenário de batalhas históricas e beleza natural marcante.",
    img: "assets/PaloDuro.jpg",
  },
  {
    nome: "Billy Bob's Texas",
    cidade: "Fort Worth",
    latlng: [32.7831, -97.3473],
    desc: "O maior honky tonk do mundo, famoso pela música country e ambiente típico do Velho Oeste.",
    img: "assets/Billy.jpg",
  },
];
// Guarda os marcadores para usar depois
const markers = [];

// Função para criar os cards e adicionar interação
function criarCards() {
  const container = document.getElementById("cards-container");
  pontos.forEach((ponto, index) => {
    const card = document.createElement("article");
    card.className = "card";
    card.style.animationDelay = `${0.2 + index * 0.2}s`;

    card.innerHTML = `
      <img src="${ponto.img}" alt="${ponto.nome}" />
      <div class="card-content">
        <h3>${ponto.nome}</h3>
        <h4>${ponto.cidade}</h4>
        <p>${ponto.desc}</p>
      </div>
    `;

    // Evento clique no card: centraliza mapa e abre popup
    card.addEventListener("click", () => {
      const marker = markers[index];
      if (marker) {
        map.setView(marker.getLatLng(), 13, { animate: true });
        marker.openPopup();
      }
    });

    container.appendChild(card);
  });
}

// Adiciona os marcadores no mapa
pontos.forEach((ponto) => {
  const marker = L.marker(ponto.latlng, { icon: cowboyIcon }).addTo(map);
  const popup = `
    <div style="text-align:center;">
      <h3 style="color:#FFD700;">${ponto.nome}</h3>
      <h4 style="color:#DEB887;">${ponto.cidade}</h4>
      <img src="${ponto.img}" alt="${ponto.nome}" style="width:150px; height:90px; object-fit:cover; border:2px solid #8B4513; border-radius:6px;" />
      <p style="color:#F5DEB3;">${ponto.desc}</p>
    </div>
  `;
  marker.bindPopup(popup);
  markers.push(marker);
});

// Executa a criação dos cards
criarCards();
