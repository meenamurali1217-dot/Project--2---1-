function openSidebar() {
    document.getElementById("sidebar").style.left = "0";
    document.getElementById("overlay").style.display = "block";
    document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
}

function closeSidebar() {
    document.getElementById("sidebar").style.left = "-300px";
    document.getElementById("overlay").style.display = "none";
    document.body.style.overflow = "auto";
}

// Optional: Close sidebar when clicking on a link
document.querySelectorAll('.sidebar-content a').forEach(link => {
    link.addEventListener('click', closeSidebar);
});

// Search bar functionality (Simple alert for demo)
const searchInput = document.querySelector('.search-box input');
searchInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        alert('Searching for: ' + this.value);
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