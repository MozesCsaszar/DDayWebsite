document.addEventListener("DOMContentLoaded", function () {
  const sideNav = document.querySelector(".side-nav");

  window.addEventListener("scroll", function () {
    if (window.scrollY >= (window.innerHeight * 4) / 5) {
      sideNav.style.display = "block";
    } else {
      sideNav.style.display = "none";
    }
  });
});
