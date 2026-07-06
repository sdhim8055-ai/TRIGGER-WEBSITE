import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";
import { useEffect } from "react";
import Nav from "@/components/site/Nav";
import Hero from "@/components/site/Hero";
import Games from "@/components/site/Games";
import Specs from "@/components/site/Specs";
import Pricing from "@/components/site/Pricing";
import Tournaments from "@/components/site/Tournaments";
import Contact from "@/components/site/Contact";
import Footer from "@/components/site/Footer";
import KineticMarquee from "@/components/site/KineticMarquee";

const Landing = () => {
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("in");
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <div className="App relative">
      <Nav />
      <Hero />
      <KineticMarquee text="TRIGGER · GAMING CAFE · MANIPAL · " />
      <Games />
      <Specs />
      <Pricing />
      <Tournaments />
      <Contact />
      <Footer />
    </div>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Toaster theme="dark" position="top-right" richColors />
      <Routes>
        <Route path="/" element={<Landing />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
