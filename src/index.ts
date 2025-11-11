import "./styles/common.css";
import "./styles/home.css";
import { SideNav } from "./components/sidenav";
import { PersonalPhotos } from "./components/personal";
import { Stages } from "./components/stages";
import { Scroll } from "./components/scroll";
import { TopNav } from "./components/topnav";

class App {
  constructor() {
    new Scroll(new SideNav(), new TopNav());
    new PersonalPhotos(14);
    new Stages();
  }
}

new App();
