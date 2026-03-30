/* ================= SIDEBAR LOGIC ================= */
function openSidebar() {
    document.getElementById("sidebar").style.left = "0";
    document.getElementById("overlay").style.display = "block";
    document.body.style.overflow = "hidden";
}

function closeSidebar() {
    document.getElementById("sidebar").style.left = "-300px";
    document.getElementById("overlay").style.display = "none";
    document.body.style.overflow = "auto";
}

/* ================= MENU DATA ================= */
const menuDatabase = {
    'royal-spice': {
        name: "Royal Spice Banquet",
        items: [
            { id: 101, category: "starter", name: "Paneer Tikka", desc: "Cottage cheese marinated in spiced yogurt", price: 250 },
            { id: 102, category: "starter", name: "Chicken Seekh Kebab", desc: "Minced chicken skewers with spices", price: 350 },
            { id: 103, category: "main", name: "Butter Chicken", desc: "Classic creamy tomato curry with chicken", price: 450 },
            { id: 104, category: "main", name: "Dal Makhani", desc: "Slow-cooked black lentils with butter", price: 300 },
            { id: 105, category: "main", name: "Mutton Rogan Josh", desc: "Aromatic Kashmiri style lamb curry", price: 550 },
            { id: 106, category: "dessert", name: "Gulab Jamun", desc: "Fried milk dumplings in syrup", price: 150 },
            { id: 107, category: "dessert", name: "Moong Dal Halwa", desc: "Rich lentil pudding with nuts", price: 200 },
            { id: 108, category: "beverage", name: "Masala Chaas", desc: "Spiced buttermilk", price: 50 }
        ]
    },
    'dakshin-flavors': {
        name: "Dakshin Flavors",
        items: [
            { id: 201, category: "starter", name: "Chicken 65", desc: "Spicy, deep-fried chicken bites", price: 280 },
            { id: 202, category: "starter", name: "Medu Vada", desc: "Crispy lentil donuts with chutney", price: 120 },
            { id: 203, category: "main", name: "Hyderabadi Chicken Biryani", desc: "Aromatic rice and chicken", price: 350 },
            { id: 204, category: "main", name: "Chettinad Fish Curry", desc: "Spicy fish curry with roasted spices", price: 400 },
            { id: 205, category: "main", name: "Masala Dosa", desc: "Crispy crepe filled with potato masala", price: 180 },
            { id: 206, category: "dessert", name: "Payasam", desc: "Traditional South Indian sweet pudding", price: 150 },
            { id: 207, category: "beverage", name: "Filter Coffee", desc: "Strong South Indian coffee", price: 60 }
        ]
    },
    'continental-table': {
        name: "The Continental Table",
        items: [
            { id: 301, category: "starter", name: "Bruschetta", desc: "Toasted bread with tomato and basil", price: 220 },
            { id: 302, category: "starter", name: "Chicken Wings", desc: "BBQ glazed spicy wings", price: 300 },
            { id: 303, category: "main", name: "Wood-Fired Pizza", desc: "Margherita with fresh mozzarella", price: 450 },
            { id: 304, category: "main", name: "Grilled Salmon", desc: "With mashed potatoes and veggies", price: 750 },
            { id: 305, category: "main", name: "Penne Alfredo", desc: "Pasta in rich white cream sauce", price: 380 },
            { id: 306, category: "dessert", name: "Cheesecake", desc: "Classic New York style slice", price: 250 },
            { id: 307, category: "beverage", name: "Virgin Mojito", desc: "Mint and lime refresher", price: 150 }
        ]
    },
    'sweet-tooth': {
        name: "Sweet Tooth Events",
        items: [
            { id: 401, category: "starter", name: "Mini Quiches", desc: "Savory spinach and cheese tarts", price: 180 },
            { id: 402, category: "dessert", name: "Chocolate Fountain", desc: "With fruit skewers (per person)", price: 200 },
            { id: 403, category: "dessert", name: "Macaron Tower", desc: "Assorted macarons (set of 6)", price: 450 },
            { id: 404, category: "dessert", name: "Cupcakes", desc: "Vanilla and Chocolate frosted", price: 120 },
            { id: 405, category: "dessert", name: "Waffles", desc: "With maple syrup and cream", price: 250 },
            { id: 406, category: "beverage", name: "Hot Chocolate", desc: "Rich cocoa with marshmallows", price: 180 }
        ]
    }
};

/* ================= MODAL LOGIC ================= */
const modal = document.getElementById("menu-modal");
const modalTitle = document.getElementById("modal-caterer-name");
const menuContainer = document.getElementById("menu-items-container");
const totalPriceEl = document.getElementById("cart-total");
let currentMenu = [];
let totalCost = 0;

function openMenuModal(catererId) {
    const data = menuDatabase[catererId];
    if(!data) { alert("Menu data not available!"); return; }

    // Reset State
    currentMenu = data.items;
    modalTitle.innerText = data.name;
    totalCost = 0;
    totalPriceEl.innerText = "₹0";

    // Set Default Tab
    filterMenu('all');

    // Show Modal
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeMenuModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

function filterMenu(category) {
    // Update Tab UI
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.innerText.toLowerCase().includes(category === 'all' ? 'all' : category)) {
            btn.classList.add('active');
        }
    });

    // Filter Items
    const filteredItems = category === 'all' 
        ? currentMenu 
        : currentMenu.filter(item => item.category === category);

    // Render Items
    menuContainer.innerHTML = "";
    
    if(filteredItems.length === 0) {
        menuContainer.innerHTML = "<p style='text-align:center; color:#888; grid-column:1/-1;'>No items in this category.</p>";
        return;
    }

    filteredItems.forEach(item => {
        const itemDiv = document.createElement('div');
        itemDiv.className = 'menu-item';
        itemDiv.innerHTML = `
            <div class="menu-item-info">
                <h4>${item.name}</h4>
                <p>${item.desc}</p>
            </div>
            <div style="display:flex; align-items:center;">
                <span class="menu-item-price">₹${item.price}</span>
                <input type="checkbox" class="item-checkbox" value="${item.price}" onchange="updateTotal(this)">
            </div>
        `;
        menuContainer.appendChild(itemDiv);
    });
}

function updateTotal(checkbox) {
    const price = parseInt(checkbox.value);
    if(checkbox.checked) { totalCost += price; } else { totalCost -= price; }
    totalPriceEl.innerText = "₹" + totalCost.toLocaleString();
}

// Close on outside click
window.onclick = function(event) {
    if (event.target == modal) { closeMenuModal(); }
}


/* =========================================
   LOGOUT FUNCTIONALITY
   ========================================= */
function confirmLogout() {
    // 1. Show Confirmation Dialog
    const userConfirmed = confirm("Do you want to log out?");

    // 2. If User clicks "Yes" (OK)
    if (userConfirmed) {
        // Show Success Message
        alert("You logged out of the website.");

        // NAVBAR: Hide User Name, Show Login/Register Buttons
        document.getElementById('nav-logged-in').style.display = 'none';
        document.getElementById('nav-logged-out').style.display = 'flex';

        // SIDEBAR: Hide Logout Link, Show Login/Register Links
        document.getElementById('sidebar-logged-in').style.display = 'none';
        document.getElementById('sidebar-logged-out').style.display = 'block';

        // SIDEBAR HEADER: Update Name to Guest
        const sidebarUser = document.getElementById('sidebar-username');
        if(sidebarUser) {
            sidebarUser.innerText = "Guest User";
        }
    }
}