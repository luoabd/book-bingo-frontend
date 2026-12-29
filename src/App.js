import React from "react";
import "./App.css";
import { HashRouter, Routes, Route } from "react-router-dom";
import FullyBooked26 from "./pages/FullyBooked26";
import FullyBooked27 from "./pages/FullyBooked27";
import RFantasy from "./pages/RFantasy";
import Home from "./pages/Home";
import ErrorPage from "./pages/ErrorPage";

function App() {
  return (
    <HashRouter>
    <Routes>
        <Route index element={<Home />} />
        <Route path="fullybooked26" element={<FullyBooked26 />} />
        <Route path="fullybooked27" element={<FullyBooked27 />} />
        <Route path="rfantasy" element={<RFantasy />} />
        <Route path="*" element={<ErrorPage />} />
    </Routes>
  </HashRouter>
  )
}

export default App;
