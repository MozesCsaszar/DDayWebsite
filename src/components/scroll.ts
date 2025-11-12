import { SideNav } from "./sidenav";
import { TopNav } from "./topnav";
import { getElementTop } from "./utilities";

export class Scroll {
  private _nrGuards: number = 0;
  private _hiddenBy: "hero" | "personal" | null = null;
  constructor(private _sideNav: SideNav, private _topNav: TopNav) {
    this._setUpEventListeners();
  }

  show(showBy: "hero" | "personal") {
    if (showBy === this._hiddenBy || !this._hiddenBy) {
      this._hiddenBy = null;
      this._sideNav.show();
      this._topNav.show();
    }
  }

  hide(hideBy: "hero" | "personal") {
    if (hideBy === this._hiddenBy || !this._hiddenBy) {
      this._hiddenBy = hideBy;
      this._sideNav.hide();
      this._topNav.hide();
    }
  }

  private _setUpEventListeners() {
    // when hero is sufficiently in view, hide navigation
    // otherwise, show it
    new IntersectionObserver(
      (e) => {
        e[0].isIntersecting ? this.hide("hero") : this.show("hero");
      },
      {
        root: null,
        threshold: 0.25,
      }
    ).observe(document.querySelector("#hero")!);

    // when personal section is sufficiently in view, hide navigation
    // otherwise show it
    new IntersectionObserver(
      (e) =>
        e[0].isIntersecting ? this.hide("personal") : this.show("personal"),
      {
        root: null,
        threshold: 0.25,
      }
    ).observe(document.querySelector("#personal__photos")!);

    // scroll effects
    window.addEventListener("scroll", this._handleScroll.bind(this));
    this._handleScroll();
  }

  private _handleScroll() {
    // make the top navbar opaque if scrolled
    if (window.scrollY > 32) {
      this._topNav.setOpaque(true);
    } else {
      this._topNav.setOpaque(false);
    }

    // don't let the user escape the photos from below
    const top = getElementTop(document.querySelector("#personal__photos")!);
    if (window.scrollY > top) {
      window.scrollTo({ top, left: 0, behavior: "auto" });
    }
  }
}
