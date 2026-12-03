// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PlatformPage from "./pages/PlatformPage";
import PricingPage from "./pages/PricingPage";
import WallOfWinsPage from "./pages/WallOfWinsPage";
import MarketIntelligencePage from "./pages/MarketIntelligencePage";
import LiveTerminalPage from "./pages/LiveTerminalPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/platform" element={<PlatformPage />} />
       <Route path="/pricing" element={<PricingPage />} />
       <Route path="/wall-of-wins" element={<WallOfWinsPage />} />
       <Route path="/market-intelligence" element={<MarketIntelligencePage />} />
       <Route path="/live-terminal" element={<LiveTerminalPage />} />
      </Routes>
    </BrowserRouter>
  );
}