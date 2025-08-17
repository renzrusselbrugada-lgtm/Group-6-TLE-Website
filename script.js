// script.js
window.addEventListener("DOMContentLoaded", () => {
  const navButtons = document.createElement("div");
  navButtons.innerHTML = `
    <a href="gallery.html" class="back-btn">⬅ Back to Gallery</a>
    <a href="index.html" class="back-btn"> Homepage</a>
  `;
  navButtons.style.display = "flex";
  navButtons.style.gap = "15px";
  navButtons.style.justifyContent = "center";
  navButtons.style.marginTop = "20px";

  const galleryMain = document.querySelector("main.gallery");
  if (galleryMain) {
    galleryMain.appendChild(navButtons);
  }
});

// Add hover-scale class to all clickable items
document.querySelectorAll(".gallery-dump a img, .profile-link").forEach(el => {
  el.classList.add("hover-scale");
});

