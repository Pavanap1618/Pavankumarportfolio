/* eslint-disable no-unused-vars */
import React, { useState } from "react";
import HeroPage from "./components/HeroPage";
import About from "./components/About";
import Works from "./components/Works";
import Process from "./components/Process";
import Insights from "./components/Insights";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Intro from "./components/Intro";
import Loader from "./components/Loader";


const App = () => {
    const [loading, setLoading] = useState(true);

  if (loading) {
    return <Loader onComplete={() => setLoading(false)} />;
  }

  return (
    <div className="bg-black text-white overflow-hidden">
      <HeroPage />
      <Intro />
       <About />
      <Works />
      <Process />
      <Insights />
      <Contact />
      <Footer />
      
    </div>
  );
};

export default App;