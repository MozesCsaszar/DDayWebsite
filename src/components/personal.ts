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

  private _createElements() {
    // create elements
    this._outerElement = document.createElement("div");
    this._outerElement.classList.add("personal__photo-outer");

    this._triggerElement = document.createElement("div");
    this._triggerElement.classList.add("personal__photo-trigger");

    this._imgElement = document.createElement("img") as HTMLImageElement;

    this._imgElement.classList.add("personal__photo");
    this._imgElement.src = `images/personal-${this._id}.jpg`;

    const widthPx = `${this._layout.width}px`;
    this._imgElement.onload = () => {
      this._triggerElement.style.width = widthPx;
      this._imgElement.style.width = widthPx;
      // Calculate proportional height
      this._height =
        (this._layout.width / this._imgElement.naturalWidth) *
        this._imgElement.naturalHeight;

      const heightPx = `${this._height}px`;
      this._triggerElement.style.height = heightPx;
      this._imgElement.style.height = heightPx;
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

    this._imgElement.style.zIndex = "0";

    this._triggerElement.style.cursor = "pointer";
  }

  show() {
    this._outerElement.hidden = false;
  }

  private _hide() {
    this._onHideElement(this._id);
    this._outerElement.hidden = true;
  }

  private _setUpEventListeners() {
    this._triggerElement.addEventListener("mouseenter", () => {
      this._imgElement.style.zIndex = "1100";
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

class PhotoLayoutGenerator {
  private static _imgScaleMult = 1.33;
  static generateLayout(
    _nrPhotos: number,
    _rows: number,
    _cols: number,
    _marginY: number = 0,
    _marginX: number = 0
  ) {
    // calculate usable width and height of the photos
    const [width, height] = [
      window.innerWidth - _marginX * 2,
      window.innerHeight - _marginY * 2,
    ];

    const imgWidth = (width / _cols) * PhotoLayoutGenerator._imgScaleMult;

    const [rowDist, colDist] = [height / _rows, width / _cols];

    const layout: { width: number; top: number; left: number }[] = [];
    for (let i = 0; i < _nrPhotos; i++) {
      layout.push({
        width: Math.ceil(
          (1 + Math.random() * (PhotoLayoutGenerator._imgScaleMult - 1)) *
            imgWidth
        ),
        // TODO: Add randomization here
        top: (Math.floor(i / _cols) - 0.2) * rowDist,
        left: ((i % _cols) - 0.2) * colDist,
      });
    }

    return layout;
  }
}

export class PersonalPhotos {
  private _hidden: boolean[];
  private _photos: PersonalPhoto[] = [];
  private _restoreButton: HTMLButtonElement;
  constructor(private _nrPhotos: number) {
    this._hidden = Array.from({ length: this._nrPhotos }, (_) => false);
    this._restoreButton = document.querySelector(
      "#personal__photos .personal__show-hidden-photos"
    )!;

    console.log(this._restoreButton);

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

  private _createPhotos() {
    const top = document.getElementById("personal__photos")?.offsetTop!;
    const layout = PhotoLayoutGenerator.generateLayout(this._nrPhotos, 3, 5);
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
          layout[i],
          this._onHidePhoto.bind(this, i)
        )
      );
    }
  }
}
