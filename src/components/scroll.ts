import { SideNav } from "./sidenav";
import { TopNav } from "./topnav";
import { getElementTop } from "./utilities";

export class Scroll {
  private _nrGuards: number = 0;
  private _hiddenBy: "hero" | "personal" | null = null;
  constructor(private _sideNav: SideNav, private _topNav: TopNav) {
    this._setUpEventListeners();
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

    window.addEventListener("scroll", (e) => {
      const top = getElementTop(document.querySelector("#personal__photos")!);
      if (window.scrollY > top) {
        window.scrollTo({ top, left: 0, behavior: "auto" });
      }
    });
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
}
