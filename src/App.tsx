// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PlatformPage from "./pages/PlatformPage";
import PricingPage from "./pages/PricingPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/platform" element={<PlatformPage />} />
       <Route path="/pricing" element={<PricingPage />} />
      </Routes>
    </BrowserRouter>
  );
}