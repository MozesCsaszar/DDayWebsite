import { animateToCenter, rotateBack } from "./transformations";

class PersonalPhoto {
  private _outerElement!: HTMLDivElement;
  private _triggerElement!: HTMLDivElement;
  private _imgElement!: HTMLImageElement;
  private _rotation: number = Math.floor(Math.random() * 360);
  private _height!: number;
  private _mouseenterAnimations: Animation[] = [];
  constructor(
    private _id: number,
    private _top: number,
    private _layout: { width: number; top: number; left: number },
    private _onHideElement: (id: number) => void
  ) {
    // create element
    this._createElements();
    // set up event listeners
    this._setUpEventListeners();
  }

  applyLayout(layout: LayoutStats, top: number) {
    // set new layout
    this._layout = layout;
    this._top = top;
    // resize image
    this._resize();
    // lay the images out along a grid
    this._imgElement.style.top = `${this._layout.top + this._top}px`;
    this._imgElement.style.left = `${this._layout.left}px`;
    this._triggerElement.style.top = `${this._layout.top + this._top}px`;
    this._triggerElement.style.left = `${this._layout.left}px`;
  }

  show() {
    this._outerElement.hidden = false;
  }

  private _createElements() {
    // create elements
    this._outerElement = document.createElement("div");
    this._outerElement.classList.add("personal__photo-outer");

    this._triggerElement = document.createElement("div");
    this._triggerElement.classList.add("personal__photo-trigger");

    this._imgElement = document.createElement("img") as HTMLImageElement;

    this._imgElement.classList.add("personal__photo");
    this._imgElement.src = `images/personal-${this._id}.jpg`;

    this._imgElement.onload = () => {
      this._resize();
    };

    // lay the images out along a grid
    this._imgElement.style.top = `${this._layout.top + this._top}px`;
    this._imgElement.style.left = `${this._layout.left}px`;
    this._triggerElement.style.top = `${this._layout.top + this._top}px`;
    this._triggerElement.style.left = `${this._layout.left}px`;

    this._triggerElement.style.transform = `rotateZ(${this._rotation}deg)`;
    this._imgElement.style.transform = `rotateZ(${this._rotation}deg)`;

    // attach elements
    this._outerElement.appendChild(this._triggerElement);
    this._outerElement.appendChild(this._imgElement);

    document
      .getElementById("personal__photos")
      ?.appendChild(this._outerElement);
  }

  private _rotateUpscale() {
    this._imgElement.style.zIndex = "1100";

    const anim1 = rotateBack(
      this._imgElement,
      (this._rotation < 180 ? this._rotation : 360 - this._rotation) * 8 + 50,
      this._rotation < 180 ? 0 : 360
    );

    this._mouseenterAnimations.push(anim1);
    anim1.onfinish = () => {
      this._mouseenterAnimations.push(animateToCenter(this._imgElement, 600));
      this._triggerElement.style.cursor = "none";
    };
  }

  private _restore() {
    this._mouseenterAnimations.forEach((a) => {
      a.cancel();
    });

    this._mouseenterAnimations.splice(0, this._mouseenterAnimations.length);

    this._triggerElement.style.zIndex = "0";

    this._imgElement.style.zIndex = "0";
    this._imgElement.style.boxShadow = "0 0 3px rgba(0, 0, 0, 1)";

    this._triggerElement.style.cursor = "pointer";
  }

  private _resize() {
    const widthPx = `${this._layout.width}px`;

    this._triggerElement.style.width = widthPx;
    this._imgElement.style.width = widthPx;
    // Calculate proportional height
    this._height =
      (this._layout.width / (this._imgElement.naturalWidth || 1)) *
      this._imgElement.naturalHeight;

    const heightPx = `${this._height}px`;
    this._triggerElement.style.height = heightPx;
    this._imgElement.style.height = heightPx;
  }

  private _hide() {
    this._onHideElement(this._id);
    this._outerElement.hidden = true;
  }

  private _setUpEventListeners() {
    this._triggerElement.addEventListener("mouseenter", () => {
      this._triggerElement.style.zIndex = "1100";

      this._imgElement.style.zIndex = "1100";
      this._imgElement.style.boxShadow =
        "0 2px 7px 2px rgba(var(--accent-1-sep), 1)";
    });
    // on click, rotate image to face upright and center it
    this._triggerElement.addEventListener("click", () => {
      // rotate and enlarge if not shown already
      if (this._mouseenterAnimations.length == 0) {
        this._rotateUpscale();
      }
      // restore to normal otherwise
      else {
        this._restore();
      }
    });
    this._triggerElement.addEventListener("contextmenu", (e) => {
      // prevent default contextmenu shown
      e.preventDefault();

      this._hide();
    });
    // on mouse leave, cancel and empty animations
    this._triggerElement.addEventListener("mouseleave", () => {
      this._restore();
    });
  }
}

type LayoutStats = {
  width: number;
  top: number;
  left: number;
};

class PhotoLayout {
  private static _imgScaleMult = 1.33;
  private _layout: LayoutStats[] = [];
  private _imgWidth: number = 0;
  constructor(
    private _nrPhotos: number,
    private _rows: number,
    private _cols: number,
    // TODO: Actually use the margin
    private _marginY: number = 0,
    private _marginX: number = 0
  ) {
    this._layout = this._createLayout();
  }

  private _getWidthHeight() {
    return [
      window.innerWidth - this._marginX * 2,
      window.innerHeight - this._marginY * 2,
    ];
  }

  private _getRowColDist(width: number, height: number) {
    return [height / this._rows, width / this._cols];
  }

  private _createLayout() {
    // calculate usable width and height of the photos
    const [width, height] = this._getWidthHeight();

    this._imgWidth = (width / this._cols) * PhotoLayout._imgScaleMult;

    const [rowDist, colDist] = this._getRowColDist(width, height);

    const layout: LayoutStats[] = [];
    for (let i = 0; i < this._nrPhotos; i++) {
      layout.push({
        width: Math.ceil(
          (1 + Math.random() * (PhotoLayout._imgScaleMult - 1)) * this._imgWidth
        ),
        // TODO: Add randomization here
        top: (Math.floor(i / this._cols) - 0.2) * rowDist,
        left: ((i % this._cols) - 0.2) * colDist,
      });
    }

    return layout;
  }

  get(index: number) {
    return this._layout[index];
  }

  resizeLayout() {
    const oldWidth = this._imgWidth;
    // calculate usable width and height of the photos
    const [width, height] = this._getWidthHeight();

    const [rowDist, colDist] = this._getRowColDist(width, height);

    this._imgWidth =
      (rowDist < colDist ? colDist : rowDist) * PhotoLayout._imgScaleMult;

    this._layout = this._layout.map((e, i) => ({
      width: (e.width / oldWidth) * this._imgWidth,
      // TODO: Add randomization here
      top: (Math.floor(i / this._cols) - 0.2) * rowDist,
      left: ((i % this._cols) - 0.2) * colDist,
    }));

    return this._layout;
  }

  changeLayoutGrid(rows: number, cols: number) {
    this._rows = rows;
    this._cols = cols;

    this.resizeLayout();
  }
}

export class PersonalPhotos {
  private _hidden: boolean[];
  private _photos: PersonalPhoto[] = [];
  private _restoreButton: HTMLButtonElement;
  private _layout: PhotoLayout;

  constructor(private _nrPhotos: number) {
    this._hidden = Array.from({ length: this._nrPhotos }, (_) => false);
    this._restoreButton = document.querySelector(
      "#personal__photos .personal__show-hidden-photos"
    )!;

    this._layout = new PhotoLayout(this._nrPhotos, 3, 5);

    window.addEventListener("resize", this._resizeLayout.bind(this));

    this._createPhotos();
    this._restoreButton.addEventListener("click", this._showPhotos.bind(this));
    this._updateRestoreButton(true);
  }

  private _updateRestoreButton(hidden: boolean) {
    this._restoreButton.style.display = hidden ? "none" : "block";
  }

  private _showPhotos() {
    this._hidden.forEach((_, i) => {
      this._photos[i].show();
    });

    this._updateRestoreButton(true);
  }

  private _onHidePhoto(id: number) {
    this._hidden[id - 1] = true;
    this._updateRestoreButton(false);
  }

  private _resizeLayout() {
    // change layout grid size based on window size
    if (window.innerWidth < 576) {
      this._layout.changeLayoutGrid(7, 2);
    } else if (window.innerWidth < 800) {
      this._layout.changeLayoutGrid(5, 3);
    } else {
      this._layout.changeLayoutGrid(3, 5);
    }

    // apply layout to elements
    const top = document.getElementById("personal__photos")?.offsetTop!;
    this._photos.forEach((p, i) => p.applyLayout(this._layout.get(i), top));
  }

  private _createPhotos() {
    const top = document.getElementById("personal__photos")?.offsetTop!;
    const photosOrder = Array.from({ length: this._nrPhotos }, (_, i) => i);

    // create photos in random order according to layout
    for (let i = 0; i < this._nrPhotos; i++) {
      const id = photosOrder.splice(
        Math.floor(Math.random() * photosOrder.length),
        1
      )[0];
      this._photos.push(
        new PersonalPhoto(
          id + 1,
          top,
          this._layout.get(i),
          this._onHidePhoto.bind(this, i)
        )
      );
    }

    // resize the layout for the first time
    this._resizeLayout();
  }
}
