interface NewsTickerProps {
  highlights: string[];
}

export default function NewsTicker({ highlights }: NewsTickerProps) {
  // Banner text content
  const bannerText = [
    "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    "Urban technology revolutionizing smart cities worldwide",
    "AI-powered infrastructure transforming metropolitan areas",
    "Sustainable development meets digital innovation",
    "Smart transportation systems reducing traffic congestion",
    "Green building technologies shaping future architecture"
  ];

  return (
    <div className="fixed top-44 left-0 right-0 bg-black text-white h-8 overflow-hidden z-30 border-b border-gray-800 relative">
      {/* White dots pattern overlay */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
          backgroundSize: '8px 8px'
        }}
      />
      
      <div className="flex items-center h-full relative z-10">
        {/* Banner Label */}
        <div className="bg-white text-black px-3 py-1 text-xs font-bold uppercase tracking-wide flex-shrink-0 h-full flex items-center font-mono">
          FROM PIXEL
        </div>
        
        {/* Scrolling Text Container */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute whitespace-nowrap animate-scroll">
            {bannerText.map((text, index) => (
              <span key={index} className="inline-block">
                <span className="text-sm font-mono px-8 tracking-wider" style={{ fontFamily: 'monospace', textShadow: '1px 1px 0px rgba(255,255,255,0.3)' }}>
                  {text}
                </span>
                {index < bannerText.length - 1 && (
                  <span className="text-white px-2 font-mono">|</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}