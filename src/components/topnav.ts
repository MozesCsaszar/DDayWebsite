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

  _createElements() {
    this._element = document.createElement("nav");
    document.querySelector("header")!.appendChild(this._element);

    this._list = document.createElement("ul");
    this._element.appendChild(this._list);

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

  show() {}
  hide() {}
}
