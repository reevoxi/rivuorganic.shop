import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import WhyChooseUs from "./components/WhyChooseUs";
import About from "./components/About";
import Products from "./components/Products";
import Testimonials from "./components/Testimonials";
import ProcessTimeline from "./components/ProcessTimeline";
import Stats from "./components/Stats";
import FAQ from "./components/FAQ";
import CTA from "./components/CTA";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Categories />
        <WhyChooseUs />
        <About />
        <Products />
        <Testimonials />
        <ProcessTimeline />
        <Stats />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
