// ===== MENU DATA =====
const menuData = [
    {
        image: "images/expresso.jpg",
        name: "Espresso Ristretto",
        description: "Short and intense espresso, extracted with precision to reveal the full richness of the aromas",
        price: "45 DH",
        category: "coffee",
        badge: "Signature"
    },
    {
        image: "images/cappuccino.jpg",
        name: "Traditional Cappuccino",
        description: "Double espresso with micro-textured milk foam and a hint of cocoa",
        price: "35 DH",
        category: "coffee",
        badge: "Popular"
    },
    {
        image: "images/FlateWhite.jpg",
        name: "Flat White",
        description: "Double espresso with velvety milk, latte art by our expert baristas",
        price: "40 DH",
        category: "coffee",
        badge: "New"
    },
    {
        image: "images/filtercoffee.jpg",
        name: "Filter Coffee",
        description: "Specialty filter coffee, origin changes weekly",
        price: "10 DH",
        category: "coffee"
    },
    {
        image:"images/Iced Mocha.jpg",
        name: "Iced Mocha",
        description: "Espresso, 70% dark chocolate, milk and crushed ice, topped with whipped cream",
        price: "25 DH",
        category: "cold",
        badge: "Summer"
    },
    {
        image:"images/Cold Brew Nitro.jpg",
        name: "Cold Brew Nitro",
        description: "24-hour cold infusion, served on nitrogen for a unique creamy texture",
        price: "16 DH",
        category: "cold",
        badge: "Signature"
    },
    {
        image:"images/caramel frappuccino.jpg",
        name: "Caramel Frappuccino",
        description: "Whipped iced coffee, homemade caramel sauce, whipped cream and caramel bits",
        price: "24 DH",
        category: "cold"
    },
    {
        image:"images/Artisanal Lemonade.jpg",
        name: "Artisanal Lemonade",
        description: "Freshly squeezed organic lemons, cane syrup, sparkling water and fresh mint",
        price: "15 DH",
        category: "cold"
    },
    {
        image:"images/croissant.jpg",
        name: "Butter Croissant",
        description: "Crispy flaky pastry, AOP Charentes-Poitou butter",
        price: "40 DH",
        category: "pastry",
        badge: "Homemade"
    },
    {
        image:"images/Chocolate Croissants.jpg",
        name: "Chocolate Croissant",
        description: "Golden puff pastry with two bars of 64% dark chocolate",
        price: "32 DH",
        category: "pastry"
    },
    {
        image:"images/Lemon Meringue Tart.jpg",
        name: "Lemon Meringue Tart",
        description: "Tangy lemon cream, lightly torched Italian meringue",
        price: "20 DH",
        category: "pastry",
        badge: "Chef"
    },
    {
        image:"images/Coffee Éclair.jpg",
        name: "Coffee Éclair",
        description: "Choux pastry, coffee mousseline cream, shiny glaze",
        price: "40 DH",
        category: "pastry"
    },
    {
        image:"images/New York Cheesecake.jpg",
        name: "New York Cheesecake",
        description: "Creamy fresh cheese, speculoos base, red fruit coulis",
        price: "50 DH",
        category: "pastry",
        badge: "Signature"
    },
    {
        image:"images/Chocolate Muffin.jpg",
        name: "Chocolate Muffin",
        description: "Soft muffin with Belgian chocolate chips, molten center",
        price: "44 DH",
        category: "pastry"
    }
];

// ===== RENDER MENU =====
function renderMenu(category = 'all') {
    const menuGrid = document.getElementById('menuGrid');
    const filteredItems = category === 'all'
        ? menuData
        : menuData.filter(item => item.category === category);

    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card">
            <img src="${item.image || 'images/default.jpg'}" alt="${item.name}" class="menu-img">
            <div class="menu-card-header">
                <div>
                    <h3 class="menu-item-name">${item.name}</h3>
                    ${item.badge ? `<span class="menu-item-badge">${item.badge}</span>` : ''}
                </div>
                <div class="menu-item-price">${item.price}</div>
            </div>
            <p class="menu-item-description">${item.description}</p>
        </div>
    `).join('');
}

// ===== MENU TABS =====
document.querySelectorAll('.menu-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
        renderMenu(this.dataset.category);
    });
});

// ===== MOBILE MENU =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.classList.remove('transparent');
    } else {
        navbar.classList.add('transparent');
    }
});

// ===== LEAFLET MAP =====
const map = L.map('map').setView([34.020882, -6.841650], 14); // Rabat

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

const cafeIcon = L.divIcon({
    className: 'custom-marker',
    html: '<div style="font-size: 40px; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">☕</div>',
    iconSize: [40, 40],
    iconAnchor: [20, 40]
});

L.marker([34.020882, -6.841650], { icon: cafeIcon }).addTo(map)
    .bindPopup(`<div style="text-align:center;"><h3>☕ The Coffee Nook</h3><p>Rabat</p></div>`);

// Geolocation
if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(position => {
        const userLat = position.coords.latitude;
        const userLon = position.coords.longitude;
        const userIcon = L.divIcon({
            className: 'user-marker',
            html: '<div style="font-size: 35px;">📍</div>',
            iconSize: [35, 35],
            iconAnchor: [17, 35]
        });
        L.marker([userLat, userLon], { icon: userIcon })
            .addTo(map)
            .bindPopup(' Vous êtes ici');
        map.fitBounds([[userLat, userLon], [34.020882, -6.841650]], { padding: [50, 50] });
    });
}

// ===== VISITOR COUNTER =====
function updateVisitorCounter() {
    const storageKey = 'cafeVisits';
    let visits = localStorage.getItem(storageKey) || 0;
    visits = parseInt(visits) + 1;
    localStorage.setItem(storageKey, visits);

    const counterElement = document.getElementById('visitorCount');
    let count = 0;
    const increment = Math.ceil(visits / 60);
    const timer = setInterval(() => {
        count += increment;
        if (count >= visits) {
            count = visits;
            clearInterval(timer);
        }
        counterElement.textContent = count.toLocaleString('fr-FR');
    }, 25);
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    renderMenu();
    updateVisitorCounter();
});

//mobilenet

function suggestMenu(type) {
  const container = document.getElementById("aiSuggestions");

  let suggestions = [];

  if (type === "hot") {
    suggestions = menuData.filter(item => item.category === "coffee");
  }

  if (type === "cold") {
    suggestions = menuData.filter(item => item.category === "cold");
  }

  container.innerHTML = suggestions.slice(0, 3).map(item => `
    <div class="menu-card">
      <img src="${item.image || 'images/default.jpg'}" class="menu-img">
      <h3 class="menu-item-name">${item.name}</h3>
      <p class="menu-item-description">${item.description}</p>
      <div class="menu-item-price">${item.price}</div>
    </div>
  `).join("");
}
