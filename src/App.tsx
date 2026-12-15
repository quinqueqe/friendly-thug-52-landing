import Header from "./components/Header";
import Hero from "./components/Hero";
import About from "./components/About";
import Tracks from "./components/Tracks";
import Gallery from "./components/Gallery";
import Tour from "./components/Tour";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="app">
      <Header />
      <main className="main">
        <Hero />
        <About />
        <Tracks />
        <Gallery />
        <Tour />
      </main>
      <Footer />
    </div>
  );
}
