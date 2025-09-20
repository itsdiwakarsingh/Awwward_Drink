import NavBar from "./components/NavBar";
import HeroSection from "./section/HeroSection";
import { ScrollTrigger } from "gsap/all";
import gsap from "gsap";
import MessageSection from "./section/MessageSection";
import FlavorSecction from "./section/FlavorSecction";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  return (
    <main>
      <NavBar />
      <HeroSection />
      <MessageSection />
      <FlavorSecction />
    </main>
  );
};

export default App;
