import React from "react";
import Navbar from "./components/Navbar";
import SectionOne from "./components/SectionOne";
import SectionTwo from "./components/SectionTwo";
import CardsSection from "./components/CardsSection";
import Footer from "./components/Footer";

export default function App() {
  return (
    <>
      <Navbar />
      <SectionOne />
      <SectionTwo />
      <CardsSection />
      <Footer />
    </>
  );
}
