// src/components/ScrollToTop.tsx

import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Har route change pe page ko top pe scroll karo
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant", // Smooth scroll nahi, instant jump
    });
  }, [pathname]);

  return null;
}