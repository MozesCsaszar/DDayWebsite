import "./styles/common.css";
import "./styles/home.css";
import { SideNav } from "./components/sidenav";
import { PersonalPhotos } from "./components/personal";
import { Stages } from "./components/stages";

class App {
  constructor() {
    new SideNav();
    new PersonalPhotos(14);
    new Stages();
  }
}

new App();
