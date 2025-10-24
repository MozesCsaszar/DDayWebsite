document.addEventListener("DOMContentLoaded", function () {
  const sideNav = document.querySelector(".side-nav");

  window.addEventListener("scroll", function () {
    if (window.scrollY >= (window.innerHeight * 4) / 5) {
      sideNav.style.opacity = "1";
    } else {
      sideNav.style.opacity = "0";
    }
  });
});
