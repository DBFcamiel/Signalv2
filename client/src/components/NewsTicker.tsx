interface NewsTickerProps {
  highlights: string[];
}

export default function NewsTicker({ highlights }: NewsTickerProps) {
  return (
    <div className="fixed top-44 left-0 right-0 bg-black text-white h-8 overflow-hidden z-30 border-b border-gray-800">
      <div className="flex items-center h-full">
        {/* Breaking News Label */}
        <div className="bg-red-600 text-white px-3 py-1 text-xs font-bold uppercase tracking-wide flex-shrink-0 h-full flex items-center">
          BREAKING
        </div>
        
        {/* Scrolling Text Container */}
        <div className="flex-1 relative overflow-hidden">
          <div className="absolute whitespace-nowrap animate-scroll">
            {highlights.map((highlight, index) => (
              <span key={index} className="inline-block">
                <span className="text-sm font-body px-8">
                  {highlight}
                </span>
                {index < highlights.length - 1 && (
                  <span className="text-red-500 px-2">•</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}