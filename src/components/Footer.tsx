export default function Footer() {
  return (
    <footer className="py-12 border-t border-border text-center">
      <p className="text-sm text-muted">© {new Date().getFullYear()} TradingPulse. All rights reserved.</p>
      <p className="text-xs text-muted mt-2">
        A Product by <span className="text-white font-bold">Vishal Capitals</span>
      </p>
    </footer>
  );
}