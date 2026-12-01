// src/components/animations/ScannerRadar.tsx

export function ScannerRadar() {
  return (
    <div className="relative w-8 h-8 flex items-center justify-center">
      {/* Outer Pulsing Ring */}
      <div className="absolute inset-0 rounded-full border border-accent/30 animate-ping" style={{ animationDuration: '3s' }} />
      
      {/* Inner Ring */}
      <div className="absolute inset-1 rounded-full border border-accent/10" />
      
      {/* Rotating Beam */}
      <div className="absolute inset-0 rounded-full overflow-hidden">
        <div 
          className="w-full h-1/2 bg-linear-to-t from-accent/20 to-transparent origin-bottom animate-spin"
          style={{ animationDuration: '2s' }}
        />
      </div>
      
      {/* Center Dot */}
      <div className="w-2 h-2 bg-accent rounded-full shadow-[0_0_8px_rgba(0,230,118,0.8)]" />
    </div>
  );
}