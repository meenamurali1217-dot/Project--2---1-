// Sidebar Controls
function openSidebar() {
  document.getElementById("sidebar").style.left = "0";
  document.getElementById("overlay").style.display = "block";
  document.body.style.overflow = "hidden"; // Prevent scrolling
}

function closeSidebar() {
  document.getElementById("sidebar").style.left = "-300px";
  document.getElementById("overlay").style.display = "none";
  document.body.style.overflow = "auto";
}

// Vendor Selection Logic
function selectVendor(vendorName) {
  const confirmSelection = confirm(`You are about to select ${vendorName} for your event. Do you want to proceed to the booking details?`);
  
  if (confirmSelection) {
    // Redirect simulation
    alert(`Great choice! Redirecting to booking page for ${vendorName}...`);
    // Actual redirect code: window.location.href = `booking.html?vendor=${encodeURIComponent(vendorName)}`;
  }
}

// View Menu Logic
function viewMenu(vendorCode) {
  // Simulate opening a menu modal or pdf
  if (vendorCode === 'royal') {
    alert("Opening Royal Spice Menu:\n- Butter Chicken\n- Dal Makhani\n- Naan Basket");
  } else if (vendorCode === 'dakshin') {
    alert("Opening Dakshin Flavors Menu:\n- Masala Dosa\n- Chettinad Chicken\n- Filter Coffee");
  }
}

// Close sidebar on overlay click
document.getElementById("overlay").addEventListener("click", closeSidebar);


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