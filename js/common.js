document.addEventListener("DOMContentLoaded", function () {
  // Small utility
  function debounce(fn, wait) {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), wait);
    };
  }

  // Side Navigation Scroll Behavior
  const sideNav = document.querySelector(".side-nav");

  // Show side navigation after scrolling down 4/5 of the viewport height
  window.addEventListener("scroll", function () {
    if (window.scrollY >= (window.innerHeight * 4) / 5) {
      sideNav.style.display = "block";
    } else {
      sideNav.style.display = "none";
    }
  });

  // Set active link based on index
  const navLinks = [...sideNav.querySelectorAll("a")];
  // Section ids corresponding to nav links
  const sections = navLinks
    .map((link) => link.getAttribute("href").substring(1))
    .map((id) => document.getElementById(id));

  function setActiveLink(linkIndex) {
    navLinks.forEach(function (link) {
      link.parentElement.classList.remove("active");
    });
    navLinks[linkIndex].parentElement.classList.add("active");
  }

  // Section height indexing for active link setting
  let sectionHeights = [];
  const getTop = (el) =>
    Math.round(el.getBoundingClientRect().top + window.scrollY);

  function updateSectionHeights() {
    sectionHeights = sections.map((section) => getTop(section));
    sectionHeights.push(Infinity); // Sentinel value for easier comparison
    updateActiveLink();
  }

  function updateActiveLink() {
    const scrollPosition = window.scrollY + window.innerHeight / 4;
    for (let i = 0; i < sections.length - 1; i++) {
      if (
        scrollPosition >= sectionHeights[i] &&
        scrollPosition < sectionHeights[i + 1]
      ) {
        setActiveLink(i);
        break;
      }
    }
  }

  // On scroll, update active link
  window.addEventListener("scroll", function () {
    updateActiveLink();
  });

  // On resize/orientation change/load/font load, recalculate section heights
  window.addEventListener("resize", debounce(updateSectionHeights, 100));
  window.addEventListener("orientationchange", updateSectionHeights);
  window.addEventListener("load", updateSectionHeights);
  if (document.fonts?.ready) document.fonts.ready.then(updateSectionHeights);

  const ro = new ResizeObserver(() => updateSectionHeights());
  sections.forEach((s) => ro.observe(s));

  // Initial calculation
  updateSectionHeights();
});
