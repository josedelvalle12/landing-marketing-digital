import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import CallToAction from "./components/CallToAction";

const App = () => {
  return (
    <div className="font-sans scroll-smooth">
      <Navbar />
      <main className="">
        <Hero />
        <Services />
        <Testimonials />
        <CallToAction />
      </main>
    </div>
  );
};

export default App;
