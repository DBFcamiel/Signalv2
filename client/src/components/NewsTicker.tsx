interface NewsTickerProps {
  highlights: string[];
}

export default function NewsTicker({ highlights }: NewsTickerProps) {
  // Dot matrix patterns for characters (5x7 grid)
  const dotPatterns: { [key: string]: number[][] } = {
    'F': [
      [1,1,1,1,1],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,1,1,1,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0]
    ],
    'R': [
      [1,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,0],
      [1,0,1,0,0],
      [1,0,0,1,0],
      [1,0,0,0,1]
    ],
    'O': [
      [0,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [0,1,1,1,0]
    ],
    'M': [
      [1,0,0,0,1],
      [1,1,0,1,1],
      [1,0,1,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1]
    ],
    'P': [
      [1,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0]
    ],
    'I': [
      [1,1,1],
      [0,1,0],
      [0,1,0],
      [0,1,0],
      [0,1,0],
      [0,1,0],
      [1,1,1]
    ],
    'X': [
      [1,0,0,0,1],
      [0,1,0,1,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,1,0,1,0],
      [1,0,0,0,1]
    ],
    'E': [
      [1,1,1,1,1],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,1,1,1,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,1,1,1,1]
    ],
    'L': [
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,1,1,1,1]
    ],
    'S': [
      [0,1,1,1,1],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [0,1,1,1,0],
      [0,0,0,0,1],
      [0,0,0,0,1],
      [1,1,1,1,0]
    ],
    'G': [
      [0,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,0],
      [1,0,1,1,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [0,1,1,1,0]
    ],
    'N': [
      [1,0,0,0,1],
      [1,1,0,0,1],
      [1,0,1,0,1],
      [1,0,0,1,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1]
    ],
    'A': [
      [0,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1]
    ],
    'W': [
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,1,0,1],
      [1,0,1,0,1],
      [1,1,0,1,1],
      [1,0,0,0,1]
    ],
    'H': [
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1]
    ],
    'T': [
      [1,1,1,1,1],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0]
    ],
    'C': [
      [0,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,0],
      [1,0,0,0,1],
      [0,1,1,1,0]
    ],
    'U': [
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [0,1,1,1,0]
    ],
    'B': [
      [1,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,0]
    ],
    'Y': [
      [1,0,0,0,1],
      [1,0,0,0,1],
      [0,1,0,1,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0],
      [0,0,1,0,0]
    ],
    'D': [
      [1,1,1,1,0],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,0,0,0,1],
      [1,1,1,1,0]
    ],
    ' ': [
      [0,0,0],
      [0,0,0],
      [0,0,0],
      [0,0,0],
      [0,0,0],
      [0,0,0],
      [0,0,0]
    ]
  };

  const DotMatrixText = ({ text }: { text: string }) => {
    const chars = text.toUpperCase().split('');
    
    return (
      <div className="inline-flex items-start">
        {chars.map((char, charIndex) => {
          const pattern = dotPatterns[char] || dotPatterns[' '];
          
          return (
            <div key={charIndex} className="inline-flex flex-col mr-0.5">
              {pattern.map((row, rowIndex) => (
                <div key={rowIndex} className="flex mb-0.5" style={{ marginBottom: '0.44px' }}>
                  {row.map((dot, colIndex) => (
                    <div
                      key={colIndex}
                      className={`${dot ? 'bg-white' : 'bg-transparent'} rounded-full`}
                      style={{
                        marginRight: '0.44px',
                        width: '1.75px',
                        height: '1.75px',
                        borderRadius: '50%',
                        boxShadow: dot ? '0 0 0.9px white' : 'none'
                      }}
                    />
                  ))}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  const PinkSeparator = () => (
    <div className="mx-3 flex flex-col">
      {Array.from({ length: 7 }).map((_, index) => (
        <div
          key={index}
          className="mb-0.5"
          style={{
            width: '2px',
            height: '2px',
            backgroundColor: '#ec4899'
          }}
        />
      ))}
    </div>
  );

  const bannerMessages = [
    "FROM PIXEL",
    "SIGNAL WHERE ALL INSIGHTS",
    "IN THE AEC ARE BROUGHT", 
    "TOGETHER"
  ];

  return (
    <div 
      className="fixed top-44 left-0 right-0 bg-black overflow-hidden z-40 relative" 
      style={{ height: '19px' }}
    >
      <div className="w-full relative overflow-hidden h-full">
        <div 
          className="absolute whitespace-nowrap flex items-start h-full pt-0.5"
          style={{ animation: 'dotMatrixScroll 15.6s linear infinite' }}
        >
          {bannerMessages.map((message, index) => (
            <span key={index} className="inline-flex items-start">
              <DotMatrixText text={message} />
              {index < bannerMessages.length - 1 && (
                <div className="mx-4" />
              )}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}