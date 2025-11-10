import { getElementTop, debounce } from "./utilities";

export class SideNav {
  private _sideNav!: HTMLElement;
  private _navLinks: HTMLElement[];
  private _sections: HTMLElement[];
  private _sectionHeights: number[] = [];

  constructor() {
    // Side Navigation Scroll Behavior
    this._sideNav = document.querySelector(".side-nav") as HTMLElement;
    // Set active link based on index
    this._navLinks = [...this._sideNav.querySelectorAll("a")];
    // Section ids corresponding to nav links
    this._sections = this._navLinks
      .map((link) => link.getAttribute("href")!.substring(1))
      .map((id) => document.getElementById(id)!);

    // Set up the event listeners
    this._setUpEventListeners();

    // Initial calculation
    this._updateSectionHeights();
  }

  _setUpEventListeners() {
    // Show side navigation after scrolling down 4/5 of the viewport height
    window.addEventListener("scroll", () => {
      if (window.scrollY >= (window.innerHeight * 4) / 5) {
        this._sideNav.style.display = "block";
      } else {
        this._sideNav.style.display = "none";
      }
      this._updateActiveLink();
    });

    // On resize/orientation change/load/font load, recalculate section heights
    window.addEventListener(
      "resize",
      debounce(this._updateSectionHeights.bind(this), 100)
    );
    window.addEventListener(
      "orientationchange",
      this._updateSectionHeights.bind(this)
    );
    window.addEventListener("load", this._updateSectionHeights.bind(this));

    const ro = new ResizeObserver(() => this._updateSectionHeights());
    this._sections.forEach((s) => ro.observe(s));

    if (document.fonts?.ready)
      document.fonts.ready.then(this._updateSectionHeights.bind(this));
  }

  _setActiveLink(linkIndex: number) {
    this._navLinks.forEach(function (link) {
      link.parentElement!.classList.remove("active");
    });
    this._navLinks[linkIndex].parentElement!.classList.add("active");
  }

  _updateActiveLink() {
    const scrollPosition = window.scrollY + window.innerHeight / 4;

    for (let i = 0; i < this._sections.length; i++) {
      if (
        scrollPosition >= this._sectionHeights[i] &&
        scrollPosition < this._sectionHeights[i + 1]
      ) {
        this._setActiveLink(i);
        break;
      }
    }
  }

  _updateSectionHeights() {
    this._sectionHeights = this._sections.map((section) =>
      getElementTop(section)
    );

    this._sectionHeights.push(Infinity); // Sentinel value for easier comparison

    this._updateActiveLink();
  }
}
