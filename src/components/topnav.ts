export class TopNav {
  private static _pages = [
    { href: "index.html", title: "Home" },
    { href: "contact.html", title: "Contact Us" },
  ];
  private _element!: HTMLElement;
  private _list!: HTMLUListElement;
  constructor() {
    this._createElements();
  }

  setOpaque(opaque: boolean) {
    if (opaque) {
      this._element.classList.add("opaque");
    } else {
      this._element.classList.remove("opaque");
    }
  }

  show() {
    this._element.style.display = "block";
  }
  hide() {
    this._element.style.display = "none";
  }

  private _createElements() {
    this._element = document.createElement("nav");
    this._list = document.createElement("ul");

    this._element.classList.add("head-nav");

    this._element.appendChild(this._list);
    document.querySelector("header")!.appendChild(this._element);

    // create elements
    TopNav._pages.forEach((p) => {
      // create elements
      const li = document.createElement("li");
      const a = document.createElement("a");

      // set up elements
      a.textContent = p.title;
      a.href = p.href;

      // append elements
      li.appendChild(a);
      this._list.appendChild(li);
    });
  }
}
