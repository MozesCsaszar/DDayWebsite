import { FeedbackForm } from "./components/feedback";
import { TopNav } from "./components/topnav";
import "./styles/common.css";
import "./styles/contact.css";

class App {
  constructor() {
    new TopNav();
    new FeedbackForm();
  }
}

new App();
