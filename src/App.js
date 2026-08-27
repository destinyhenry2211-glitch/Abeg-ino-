import logo from "./logo.svg";
import "./App.css";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Navbar from "./components/Navbar";
import Service from "./components/Service";
import Counter from "./components/features/counter/Counter";
import Students from "./components/Student";

function App() {
  return (
    <div className="App">
      <Navbar title="John" Age="40" />
      <Hero />
      <About />
      <Service />
      <Contact />
      <Footer />
      <Counter />
      <Students />
    </div>
  );
}

export default App;
//export default c
