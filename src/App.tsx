// src/App.tsx

import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import PlatformPage from "./pages/PlatformPage";
import PricingPage from "./pages/PricingPage";
import WallOfWinsPage from "./pages/WallOfWinsPage";
import MarketIntelligencePage from "./pages/MarketIntelligencePage";
import LiveTerminalPage from "./pages/LiveTerminalPage";
import SignupPage from "./pages/SignupPage";
import LoginPage from "./pages/LoginPage"
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import TelegramIntegrationPage from "./pages/TelegramIntegrationPage";
import WebhookApiPage from "./pages/WebhookApiPage";
import TermsOfServicePage from "./pages/TermsOfServicePage.tsx";
import RiskDisclosurePage from "./pages/RiskDisclosurePage.tsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.tsx";
import RefundPolicyPage from "./pages/RefundPolicyPage.tsx";
import CookiePreferencesPage from "./pages/CookiePreferencesPage.tsx";
import AboutPage from "./pages/AboutPage.tsx";
import AffiliatePage from "./pages/AffiliatePage.tsx";
import SecurityPage from "./pages/SecurityPage.tsx";
import ContactPage from "./pages/ContactPage.tsx";
import CareersPage from "./pages/CareersPage.tsx";
import DocsPage from "./pages/DocsPage.tsx";
import TradingPlaybooksPage from "./pages/TradingPlaybooksPage.tsx";
import SystemChangelogPage from "./pages/SystemChangelogPage.tsx";
import HelpFaqsPage from "./pages/HelpFaqsPage.tsx";
import NseScannerPage from "./pages/NseScannerPage.tsx";
import BankniftyScannerPage from "./pages/BankniftyScannerPage.tsx";
import CryptoScannerPage from "./pages/CryptoScannerPage.tsx";
import RsiDivergenceScannerPage from "./pages/RsiDivergenceScannerPage.tsx";
import UnusualVolumeRadarPage from "./pages/UnusualVolumeRadarPage.tsx";


import DashboardLayout from "./pages/Dashboard/DashboardLayout";
import Overview from "./pages/Dashboard/Overview";
import Scanner from "./pages/Dashboard/Scanner";
import AlertHistory from "./pages/Dashboard/AlertHistory";
import Watchlist from "./pages/Dashboard/Watchlist";
import Settings from "./pages/Dashboard/Settings";
import Billing from "./pages/Dashboard/Billing";


import ScrollToTop from "./components/ScrollToTop.tsx";
import NotFoundPage from "./pages/NotFoundPage.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";

export default function App() {
  return (
    <BrowserRouter>
    <ScrollToTop />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/platform" element={<PlatformPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/wall-of-wins" element={<WallOfWinsPage />} />
        <Route path="/market-intelligence" element={<MarketIntelligencePage />} />
        <Route path="/live-terminal" element={<LiveTerminalPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/forgotPassword" element={<ForgotPasswordPage />} />
        <Route path="/telegram-bot" element={<TelegramIntegrationPage />} />
        <Route path="/api-docs" element={<WebhookApiPage />} />
        <Route path="/terms" element={<TermsOfServicePage />} />
        <Route path="/risk-disclosure" element={<RiskDisclosurePage />} />
        <Route path="/privacy" element={<PrivacyPolicyPage />} />  
        <Route path="/refund-policy" element={<RefundPolicyPage />} />  
        <Route path="/cookies" element={<CookiePreferencesPage />} />  
        <Route path="/about" element={<AboutPage />} />  
        <Route path="/affiliates" element={<AffiliatePage />} />  
        <Route path="/security" element={<SecurityPage />} /> 
        <Route path="/contact" element={<ContactPage />} />  
        <Route path="/careers" element={<CareersPage />} />  
        <Route path="/docs" element={<DocsPage />} />  
        <Route path="/guides" element={<TradingPlaybooksPage />} />  
       < Route path="/changelog" element={<SystemChangelogPage />} />  
        < Route path="/support" element={< HelpFaqsPage/>} />  
        <Route path="/scanners/nse" element={<NseScannerPage />} />
        <Route path="/scanners/banknifty" element={<BankniftyScannerPage />} />
        <Route path="/scanners/crypto" element={<CryptoScannerPage />} />
        <Route path="/scanners/rsi" element={<RsiDivergenceScannerPage />} />
        <Route path="/scanners/volume" element={<UnusualVolumeRadarPage />} />

       <Route element={<ProtectedRoute />}>
       <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="scanner" element={<Scanner />} />
          <Route path="history" element={<AlertHistory />} />
          <Route path="watchlist" element={<Watchlist />} />
          <Route path="settings" element={<Settings />} />
          <Route path="billing" element={<Billing />} />
        </Route>
    </Route>
        <Route path="*" element={<NotFoundPage />} />

      </Routes>
    </BrowserRouter>
  );
}

