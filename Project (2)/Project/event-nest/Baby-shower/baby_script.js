/**
 * Navigation Sidebar Controls
 */
function openSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    sidebar.style.left = "0";
    overlay.style.display = "block";
    document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    sidebar.style.left = "-300px";
    overlay.style.display = "none";
    document.body.style.overflow = "auto"; // Enable background scrolling
}

/**
 * Handle Search Interaction
 */
const searchInput = document.querySelector('.search-box input');
if (searchInput) {
    searchInput.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            console.log('User searched for: ' + this.value);
            // In a live environment, filter cards or redirect to results
        }
    });
}

/**
 * Button Interaction Logic
 */
document.querySelectorAll('.theme-btn').forEach(button => {
    button.addEventListener('click', (e) => {
        const action = e.target.innerText;
        console.log(`Action triggered: ${action}`);
        // Add specific event handling here
    });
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