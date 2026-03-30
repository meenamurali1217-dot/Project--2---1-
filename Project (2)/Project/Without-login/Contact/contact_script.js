function openSidebar() {
  document.getElementById("sidebar").style.left = "0";
  document.getElementById("overlay").style.display = "block";
}

function closeSidebar() {
  document.getElementById("sidebar").style.left = "-300px";
  document.getElementById("overlay").style.display = "none";
}
function uploadPhoto(event) {
  const file = event.target.files[0];
  const reader = new FileReader();

  reader.onload = function () {
    document.getElementById("profilePic").src = reader.result;

    const user = JSON.parse(localStorage.getItem("eventUser"));
    user.photo = reader.result;
    localStorage.setItem("eventUser", JSON.stringify(user));
  };

  reader.readAsDataURL(file);
}

function openSidebar() {
  document.getElementById("sidebar").style.left = "0";
  document.getElementById("overlay").style.display = "block";
}

function closeSidebar() {
  document.getElementById("sidebar").style.left = "-300px";
  document.getElementById("overlay").style.display = "none";
}
function uploadPhoto(event) {
  const file = event.target.files[0];
  const reader = new FileReader();

  reader.onload = function () {
    document.getElementById("profilePic").src = reader.result;

    const user = JSON.parse(localStorage.getItem("eventUser"));
    user.photo = reader.result;
    localStorage.setItem("eventUser", JSON.stringify(user));
  };

  reader.readAsDataURL(file);
}
