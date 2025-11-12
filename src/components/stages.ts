import { animateToCenter, rotate } from "./transformations";

export class Stages {
  private _animations: ([Animation, Animation | null] | null)[] = Array.from(
    { length: 6 },
    () => null
  );
  constructor() {
    this._setUpStageAnimations();
  }

  private _showStageImage(element: HTMLElement, index: number) {
    const imgEl = element.querySelector("img") as HTMLImageElement;
    const innerEl = element.querySelector(
      ".rotating-card__inner"
    ) as HTMLElement;
    element.style.cursor = "none";
    imgEl.style.borderRadius = "0";

    const rotateAnim = rotate(innerEl, 600);

    this._animations[index] = [rotateAnim, null];

    rotateAnim.onfinish = () => {
      const centerAnim = animateToCenter(imgEl, 600, innerEl);

      this._animations[index]![1] = centerAnim;
    };
  }

  private _hideStageImage(element: HTMLElement, index: number) {
    if (this._animations[index]) {
      element.style.cursor = "pointer";

      this._animations[index][0]?.cancel();
      this._animations[index][1]?.cancel();

      this._animations[index] = null;
    }
  }

  private _setUpStageAnimations() {
    document
      .querySelectorAll<HTMLElement>(".stages-card.rotating-card")
      .forEach((e, i) => {
        e.addEventListener("click", () => {
          if (!this._animations[i]) {
            this._showStageImage(e, i);
          } else {
            this._hideStageImage(e, i);
          }
        });
        e.addEventListener("contextmenu", () => {
          this._hideStageImage(e, i);
        });
        e.addEventListener("mouseleave", () => {
          this._hideStageImage(e, i);
        });
      });
  }
}
