/* =========================================
   SIDEBAR NAVIGATION LOGIC
   ========================================= */

/**
 * Opens the sidebar by sliding it in from the left
 * and showing the dark overlay.
 */
function openSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar && overlay) {
        sidebar.style.left = "0";              // Bring sidebar into view
        overlay.style.display = "block";       // Show the dark background
        document.body.style.overflow = "hidden"; // Disable scrolling on the main page
    }
}

/**
 * Closes the sidebar by sliding it back off-screen
 * and hiding the overlay.
 */
function closeSidebar() {
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");
    
    if (sidebar && overlay) {
        sidebar.style.left = "-300px";         // Push sidebar off-screen
        overlay.style.display = "none";        // Hide the dark background
        document.body.style.overflow = "auto";   // Re-enable scrolling
    }
}

/* =========================================
   OPTIONAL: SEARCH BAR HIGHLIGHT
   ========================================= */
// This adds a nice glow effect when you click inside the search box
const searchInput = document.querySelector('.search-box input');

if (searchInput) {
    searchInput.addEventListener('focus', function() {
        this.parentElement.style.boxShadow = "0 0 8px rgba(33, 150, 243, 0.3)";
    });

    searchInput.addEventListener('blur', function() {
        this.parentElement.style.boxShadow = "none";
    });
}