interface NewsTickerProps {
  highlights: string[];
}

export default function NewsTicker({ highlights }: NewsTickerProps) {
  // Create pixel text using CSS
  const PixelText = ({ text }: { text: string }) => (
    <span 
      className="inline-block text-white font-mono text-sm px-4"
      style={{
        fontFamily: '"Courier New", monospace',
        fontWeight: 'bold',
        letterSpacing: '2px',
        textShadow: `
          0 0 0 white,
          1px 0 0 white, -1px 0 0 white,
          0 1px 0 white, 0 -1px 0 white,
          1px 1px 0 white, -1px -1px 0 white,
          1px -1px 0 white, -1px 1px 0 white,
          0 0 2px white, 0 0 4px white
        `,
        filter: 'contrast(3) brightness(1.5)',
        fontSize: '12px'
      }}
    >
      {text}
    </span>
  );

  const bannerMessages = [
    "LOREM IPSUM TECH NEWS",
    "URBAN SMART CITIES AI",
    "DIGITAL INNOVATION HUB", 
    "FUTURE ARCHITECTURE",
    "SUSTAINABLE TECH WORLD",
    "PIXEL MATRIX DISPLAY"
  ];

  return (
    <div className="fixed top-44 left-0 right-0 bg-black h-8 overflow-hidden z-30 border-b border-gray-800 relative">
      {/* Pixel grid background */}
      <div 
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, #222 0.5px, transparent 0.5px)',
          backgroundSize: '3px 3px',
          opacity: 0.3
        }}
      />
      
      <div className="flex items-center h-full relative z-10">
        {/* FROM PIXEL label using pixels */}
        <div className="bg-black px-2 h-full flex items-center border-r border-gray-600">
          <span 
            className="text-white font-mono text-xs font-bold uppercase"
            style={{
              fontFamily: '"Courier New", monospace',
              letterSpacing: '1px',
              textShadow: `
                0 0 0 white,
                1px 0 0 white, -1px 0 0 white,
                0 1px 0 white, 0 -1px 0 white,
                0 0 2px white
              `,
              filter: 'contrast(2) brightness(1.3)'
            }}
          >
            FROM PIXEL
          </span>
        </div>
        
        {/* Scrolling pixel text */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute whitespace-nowrap animate-scroll flex items-center h-full">
            {bannerMessages.map((message, index) => (
              <span key={index} className="inline-flex items-center">
                <PixelText text={message} />
                {index < bannerMessages.length - 1 && (
                  <span 
                    className="text-white px-2 font-mono"
                    style={{
                      textShadow: '0 0 2px white, 1px 0 0 white, -1px 0 0 white'
                    }}
                  >
                    •
                  </span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}