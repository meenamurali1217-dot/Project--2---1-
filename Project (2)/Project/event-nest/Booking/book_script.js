// Sidebar Controls
function openSidebar() {
  document.getElementById("sidebar").style.left = "0";
  document.getElementById("overlay").style.display = "block";
}

function closeSidebar() {
  document.getElementById("sidebar").style.left = "-300px";
  document.getElementById("overlay").style.display = "none";
}

// Time Slot Selection logic
document.querySelectorAll(".slot").forEach(slot => {
  slot.addEventListener("click", () => {
    // Remove 'selected' from all other slots
    document.querySelectorAll(".slot").forEach(s => s.classList.remove("selected"));
    // Add to clicked slot
    slot.classList.add("selected");
  });
});

// Date Selection logic
document.querySelectorAll(".day").forEach(day => {
  day.addEventListener("click", () => {
    if (day.innerText !== "") { // Ensure it's a valid date
      document.querySelectorAll(".day").forEach(d => d.classList.remove("active"));
      day.classList.add("active");
    }
  });
});

console.log("Booking Page: Poppins theme and Responsive Grid initialized.");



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