
import Navbar from "./components/Navbar/Navbar";  
import Hero from "./components/Hero";
import Carousel from "./components/Carousel";
import Features from "./components/Features";
import AnimatedCards from "./components/AnimatedCards";
import Stats from "./components/Stats";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import Action from "./components/Action"

export default function App() {
  return (
    <div className="text-white font-sans overflow-x-hidden bg-[#0B0F19]">
      <Navbar />
      <Hero />
      <Carousel />
      <Features />
      <Action />
      <AnimatedCards />
      <Stats />
      <CTA />
      <Footer />
    </div>
  );
}