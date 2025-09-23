import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage";
import Home from "./components/Home";
import Dogs from "./components/Dogs";
import Cats from "./components/Cats";
import Rabbits from "./components/Rabbits";
import Birds from "./components/Birds";
import About from "./components/About";
import Tips from "./components/Tips";
import Volunteer from "./components/Volunteer";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/home" element={<Home />} />
        <Route path="/dogs" element={<Dogs />} />
        <Route path="/cats" element={<Cats />} />
        <Route path="/rabbits" element={<Rabbits />} />
        <Route path="/birds" element={<Birds />} />
        <Route path="/about" element={<About />} />
        <Route path="/tips" element={<Tips />} />
        <Route path="/volunteer" element={<Volunteer />} />
      </Routes>
    </Router>
  );
}
