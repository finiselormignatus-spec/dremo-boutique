import { useState } from "react";
import { MotionConfig } from "framer-motion";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import Collections from "./components/Collections.jsx";
import Products from "./components/Products.jsx";
import About from "./components/About.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import { useLocalState } from "./lib/store.js";

export default function App() {
  const [saved, setSaved] = useLocalState("dremo-saved", []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen">
        <Header bagCount={saved.length} />
        <main>
          <Hero />
          <Collections />
          <Products saved={saved} setSaved={setSaved} />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
