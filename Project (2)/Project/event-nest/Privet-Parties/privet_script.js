/**
 * Navigation Sidebar Controls
 */
function openSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    sidebar.style.left = "0";
    overlay.style.display = "block";
    document.body.style.overflow = "hidden"; 
}

function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    sidebar.style.left = "-300px";
    overlay.style.display = "none";
    document.body.style.overflow = "auto"; 
}

/**
 * Interactive Search Logic
 */
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('focus', function() {
        this.style.borderColor = "#5aa9e6";
        this.style.boxShadow = "0 0 10px rgba(90, 169, 230, 0.2)";
    });
    
    searchInput.addEventListener('blur', function() {
        this.style.borderColor = "#e2e8f0";
        this.style.boxShadow = "none";
    });
}

/**
 * VIP Booking Alert
 */
document.querySelector('.auth .register').addEventListener('click', () => {
    alert("Inquiry Sent! A member of our Luxury Concierge team will contact you shortly to finalize your VIP table.");
});

/**
 * Scroll Transition for Navbar
 */
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = "#ffffff";
        navbar.style.padding = "10px 5%";
    } else {
        navbar.style.padding = "15px 5%";
    }
});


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