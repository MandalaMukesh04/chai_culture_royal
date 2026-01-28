import Hero from "./components/Hero";
import Brewing from "./components/Brewing";
import Story from "./components/Story";
import Countdown from "./components/Countdown";
import Signup from "./components/Signup";
import Socials from "./components/Socials";
import Promise from "./components/Promise";

export default function App() {
  return (
    <>
      {/* Paper blast animation layers */}
      <div className="paper-blast left"></div>
      <div className="paper-blast right"></div>

      {/* Main content */}
      <div className="app-container">
        <Hero />
        <Brewing />
        <Story />
        <Promise />
        <Countdown />
        <Signup />
        <Socials />
      </div>
    </>
  );
}
