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