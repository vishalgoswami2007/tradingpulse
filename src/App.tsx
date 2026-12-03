// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PlatformPage from "./pages/PlatformPage";
import PricingPage from "./pages/PricingPage";
import WallOfWinsPage from "./pages/WallOfWinsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/platform" element={<PlatformPage />} />
       <Route path="/pricing" element={<PricingPage />} />
       <Route path="/wall-of-wins" element={<WallOfWinsPage />} />
      </Routes>
    </BrowserRouter>
  );
}