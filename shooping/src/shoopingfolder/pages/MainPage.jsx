import React, { useState } from "react";
import Banner from "./components/Banner";
import Header from "./components/Header";
import Collections from "./components/Collections";
import Footer from "./components/Footer";
import { Gents, Ladies } from "../data";
import WomanCollection from "./components/WomanCollection";

const MainPage = () => {
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [ladiesFashion, setLadiesFashion] = useState(Ladies);

  return (
    <div>
      <Header />
      <Banner />

      {/* Men Collection */}
      <Collections gentsFashion={gentsFashion} />

      {/* Women Collection */}
      <WomanCollection ladiesFashion={ladiesFashion} />

      {/* Footer always at bottom */}
      <Footer />
    </div>
  );
};

export default MainPage;
