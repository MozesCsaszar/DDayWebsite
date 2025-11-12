export class FeedbackForm {
  private _element: HTMLFormElement;
  private _emailEl: HTMLInputElement;
  private _messageEl: HTMLTextAreaElement;
  private _imagesCheckboxEl: HTMLInputElement;
  private _lettersCheckboxEl: HTMLInputElement;
  private _statisticsCheckboxEl: HTMLInputElement;

  constructor() {
    this._element = document.querySelector("#form") as HTMLFormElement;
    this._emailEl = this._element.querySelector("#email") as HTMLInputElement;
    this._messageEl = this._element.querySelector(
      "#message"
    ) as HTMLTextAreaElement;
    this._imagesCheckboxEl = this._element.querySelector(
      "#images"
    ) as HTMLInputElement;
    this._lettersCheckboxEl = this._element.querySelector(
      "#letters"
    ) as HTMLInputElement;
    this._statisticsCheckboxEl = this._element.querySelector(
      "#statistics"
    ) as HTMLInputElement;

    this._addEventListeners();
  }

  private _addEventListeners() {
    this._element.addEventListener("submit", (e) => {
      e.preventDefault();

      //   extract requested resources
      const resources: string[] = [];
      if (this._imagesCheckboxEl.checked) {
        resources.push("images");
      }
      if (this._lettersCheckboxEl.checked) {
        resources.push("letters");
      }
      if (this._statisticsCheckboxEl.checked) {
        resources.push("statistics");
      }

      // create response string
      let resorucesStr = "";
      if (resources.length !== 0) {
        if (resources.length === 1) {
          resorucesStr =
            ` As requested, we will send you` + ` ${resources[0]} about D-Day.`;
        } else if (resources.length === 2) {
          resorucesStr =
            ` As requested, we will send you` +
            ` ${resources[0]} and ${resources[1]} about D-Day.`;
        } else {
          resorucesStr =
            ` As requested, we will send you` +
            ` ${resources[0]}, ${resources[1]} and ${resources[2]} about D-Day.`;
        }
      }

      const messageStr =
        this._messageEl.value.length === 0
          ? "for showing interest in D-Day!"
          : "for your feedback!";

      const message =
        `Thank you ${this._emailEl.value} ${messageStr}` + resorucesStr;

      alert(message);
    });
  }
}
