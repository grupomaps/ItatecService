import About from "./components/About";
import Footer from "./components/Footer";
import Header from "./components/Header";
import { Hero } from "./components/Hero";
import Services from "./components/Services";
import StatsAndContact from "./components/Testimonials";
import WhyChooseUs from "./components/WhyChooseUs";

function App() {
  return (
    <section>
      <Header />
      <Hero />
      <div className="mb-[50px]" />
      <About />
      <div className="mb-[75px]" />
      <Services />
      <div className="mb-[75px]" />
      <WhyChooseUs />
      <div className="mb-[75px]" />
<StatsAndContact />
      <div className="mb-[75px]" />
<Footer />
    </section>
  );
}

export default App;
