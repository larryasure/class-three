import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import MidBody from "./Components/MidBody";
import Explore from "./Components/Explore";
import Clients from "./Components/Clients";
import Counter from "./Components/Counter";
import Articles from "./Components/Articles";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

export default function App() {
  return (
    <div className="overflow-hidden" >
      <Navbar />
      <Hero  />
      <MidBody />
      <Explore />
      <Clients />
      <Counter />
      <Articles  />
      <Contact />
      < Footer />
    </div>
  );
}
