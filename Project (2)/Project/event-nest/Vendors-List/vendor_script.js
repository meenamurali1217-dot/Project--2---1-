/* ================= SIDEBAR LOGIC ================= */
function openSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    if(sidebar && overlay) {
        sidebar.style.left = "0";
        overlay.style.display = "block";
        document.body.style.overflow = "hidden";
    }
}

function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    if(sidebar && overlay) {
        sidebar.style.left = "-300px";
        overlay.style.display = "none";
        document.body.style.overflow = "auto";
    }
}

// Close sidebar when clicking links inside it
document.querySelectorAll('.sidebar-content a').forEach(link => {
    link.addEventListener('click', closeSidebar);
});

/* ================= VENDOR DATA ================= */
const vendorData = [
    {
        id: 1,
        name: "Smart Events",
        // Wedding Planning / Team
        image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=800&auto=format&fit=crop",
        category: "Full Event Planning",
        rating: 4.9,
        services: [
            { name: "Venue Selection", price: 15000 },
            { name: "Vendor Coordination", price: 25000 },
            { name: "On-day Management", price: 20000 },
            { name: "Guest Hospitality", price: 10000 }
        ]
    },
    {
        id: 2,
        name: "Dream Decor",
        // Floral Decoration
        image: "https://images.unsplash.com/photo-1478146059778-26028b07395a?q=80&w=800&auto=format&fit=crop",
        category: "Decoration",
        rating: 4.8,
        services: [
            { name: "Floral Setup", price: 50000 },
            { name: "Stage Lighting", price: 30000 },
            { name: "Entrance Arch", price: 15000 },
            { name: "Table Centerpieces", price: 20000 }
        ]
    },
    {
        id: 3,
        name: "Elegant Catering",
        // Buffet / Food
        image: "https://images.unsplash.com/photo-1555244162-803834f70033?q=80&w=800&auto=format&fit=crop",
        category: "Catering",
        rating: 4.7,
        services: [
            { name: "Buffet Setup (Veg)", price: 800 },
            { name: "Buffet Setup (Non-Veg)", price: 1200 },
            { name: "Live Counters", price: 50000 },
            { name: "Dessert Bar", price: 30000 }
        ]
    },
    {
        id: 4,
        name: "Pixel Perfect",
        // Camera Lens
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=800&auto=format&fit=crop",
        category: "Photography",
        rating: 4.9,
        services: [
            { name: "Candid Photography", price: 70000 },
            { name: "Cinematic Video", price: 90000 },
            { name: "Drone Coverage", price: 25000 },
            { name: "Pre-wedding Shoot", price: 35000 }
        ]
    },
    {
        id: 5,
        name: "Rhythm DJ's",
        // UPDATED: High Energy DJ/Club Image
        image: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
        category: "Music & Entertainment",
        rating: 4.6,
        services: [
            { name: "DJ Setup", price: 25000 },
            { name: "Sound System", price: 15000 },
            { name: "LED Floor", price: 20000 },
            { name: "Dhol Players", price: 12000 }
        ]
    },
    {
        id: 6,
        name: "Glamour Makeup",
        // Makeup Brushes
        image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?q=80&w=800&auto=format&fit=crop",
        category: "Beauty & Wellness",
        rating: 4.8,
        services: [
            { name: "Bridal Makeup", price: 25000 },
            { name: "Guest Makeup (per person)", price: 3000 },
            { name: "Hair Styling", price: 5000 },
            { name: "Saree Draping", price: 2000 }
        ]
    },
    {
        id: 7,
        name: "Royal Rides",
        // Luxury Car
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=800&auto=format&fit=crop",
        category: "Transportation",
        rating: 4.5,
        services: [
            { name: "Vintage Car Rental", price: 40000 },
            { name: "Guest Bus (AC)", price: 15000 },
            { name: "Luxury Sedan", price: 8000 }
        ]
    },
    {
        id: 8,
        name: "Sweet Tooth Bakers",
        // Wedding Cake
        image: "https://images.unsplash.com/photo-1535254973040-607b474cb50d?q=80&w=800&auto=format&fit=crop",
        category: "Bakery",
        rating: 4.9,
        services: [
            { name: "3-Tier Wedding Cake", price: 12000 },
            { name: "Cupcake Tower", price: 5000 },
            { name: "Custom Chocolates", price: 4000 }
        ]
    },
    {
        id: 9,
        name: "SafeGuard Security",
        // Security Detail
        image: "https://images.unsplash.com/photo-1555952517-2e8e729e0b44?q=80&w=800&auto=format&fit=crop",
        category: "Security",
        rating: 4.4,
        services: [
            { name: "Bouncers (per 5)", price: 10000 },
            { name: "Valet Parking Team", price: 15000 },
            { name: "CCTV Setup", price: 8000 }
        ]
    },
    {
        id: 10,
        name: "Bloom Florists",
        // UPDATED: Bright Pink Flowers Image
        image: "https://images.unsplash.com/photo-1596073419667-9d77d59f033f?q=80&w=800&auto=format&fit=crop",
        category: "Decoration",
        rating: 4.7,
        services: [
            { name: "Mandap Flowers", price: 30000 },
            { name: "Garlands (Varmala)", price: 5000 },
            { name: "Car Decoration", price: 3000 }
        ]
    }
];

/* ================= RENDER VENDORS ================= */
const vendorGrid = document.getElementById('vendor-grid');

function renderVendors() {
    if (!vendorGrid) return; 
    
    vendorGrid.innerHTML = ""; 
    
    vendorData.forEach((vendor, index) => {
        const card = document.createElement('div');
        card.className = 'vendor-card';
        // Calls the wrapper function to open modal with correct index
        card.setAttribute('onclick', `prepareVendorModal(${index})`);
        
        // Note: Added onerror fallback to a generic placeholder if image fails
        card.innerHTML = `
            <img src="${vendor.image}" 
                 alt="${vendor.name}" 
                 class="card-img" 
                 onerror="this.onerror=null; this.src='https://via.placeholder.com/400x200?text=Vendor+Image';">
            <div class="card-info">
                <h3>${vendor.name}</h3>
                <p class="card-category">${vendor.category}</p>
                <div class="card-rating">⭐ ${vendor.rating} / 5.0</div>
                <button class="view-btn">View Services & Pricing</button>
            </div>
        `;
        vendorGrid.appendChild(card);
    });
}

// Initial Render
renderVendors();

/* ================= MODAL & PRICING LOGIC ================= */
const modal = document.getElementById('service-modal');
const modalImg = document.getElementById('modal-img');
const modalTitle = document.getElementById('modal-title');
const modalRating = document.getElementById('modal-rating');
const servicesListContainer = document.getElementById('services-list');
const totalPriceElement = document.getElementById('total-price');

let currentTotal = 0;

// Helper to bridge the index from HTML attribute to Data Array
function prepareVendorModal(index) {
    const vendor = vendorData[index];
    if(vendor) {
        openVendorModal(vendor);
    }
}

function openVendorModal(vendor) {
    // 1. Reset State
    currentTotal = 0;
    if(totalPriceElement) totalPriceElement.innerText = "₹0";
    
    // 2. Populate Header Info
    if(modalImg) {
        modalImg.src = vendor.image;
        // Fallback for modal image as well
        modalImg.onerror = function() {
            this.src = 'https://via.placeholder.com/400x200?text=Vendor+Image';
        };
    }
    if(modalTitle) modalTitle.innerText = vendor.name;
    if(modalRating) modalRating.innerText = `⭐ ${vendor.rating} Rating`;

    // 3. Populate Services with Checkboxes
    if(servicesListContainer) {
        servicesListContainer.innerHTML = ""; // Clear previous items
        
        vendor.services.forEach(service => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'service-item';
            
            itemDiv.innerHTML = `
                <label class="service-label">
                    <input type="checkbox" value="${service.price}" onchange="updateTotal(this)">
                    <span>${service.name}</span>
                </label>
                <span class="service-price">₹${service.price.toLocaleString()}</span>
            `;
            
            servicesListContainer.appendChild(itemDiv);
        });
    }

    // 4. Show Modal
    if(modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop background scrolling
    }
}

function closeModal() {
    if(modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto'; // Enable scrolling
    }
}

// Update Total Price Calculation
function updateTotal(checkbox) {
    const price = parseInt(checkbox.value);
    
    if (checkbox.checked) {
        currentTotal += price;
    } else {
        currentTotal -= price;
    }
    
    if(totalPriceElement) {
        totalPriceElement.innerText = "₹" + currentTotal.toLocaleString();
    }
}

// Close modal if clicking outside content
window.onclick = function(event) {
    if (event.target == modal) {
        closeModal();
    }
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