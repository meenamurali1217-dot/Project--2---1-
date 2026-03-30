// --- SIDEBAR NAVIGATION ---
function openSidebar() {
  document.getElementById("sidebar").style.left = "0";
  document.getElementById("overlay").style.display = "block";
  document.body.style.overflow = "hidden"; // Disable background scrolling
}

function closeSidebar() {
  document.getElementById("sidebar").style.left = "-300px";
  document.getElementById("overlay").style.display = "none";
  document.body.style.overflow = "auto";
}

// --- CATEGORY REDIRECTION FILTER ---
document.addEventListener('DOMContentLoaded', () => {
    const filterButtons = document.querySelectorAll('.f-tag');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            const destination = button.getAttribute('data-target');
            
            // Visual feedback
            button.style.backgroundColor = "#4caf50";
            button.style.color = "white";
            button.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
            
            // Artificial delay for better UX feel
            setTimeout(() => {
                window.location.href = destination;
            }, 400);
        });
    });
});

// --- SEARCH BUTTON FEEDBACK ---
const searchBtn = document.querySelector('.btn-primary');
if(searchBtn) {
    searchBtn.addEventListener('click', () => {
        searchBtn.innerText = "Searching...";
        setTimeout(() => { searchBtn.innerText = "Search"; }, 1000);
    });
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