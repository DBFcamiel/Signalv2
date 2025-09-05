import { useState, useRef, useEffect } from 'react';
import { Article } from '../../../shared/schema';
import ArticleCard from './ArticleCard';

interface NewspaperGridProps {
  articles: Article[];
  zoomLevel: number;
  onZoomChange: (zoom: number) => void;
  onScroll?: (scrollX: number, scrollY: number) => void;
}

export default function NewspaperGrid({ 
  articles, 
  zoomLevel, 
  onZoomChange,
  onScroll 
}: NewspaperGridProps) {
  // Removed dragging state - using native scroll
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  // Calculate dynamic grid properties based on zoom level
  const calculateGridProperties = (zoom: number) => {
    // Base configuration
    const baseColumns = 25;
    const baseGap = 16;
    
    // Dynamic scaling: more columns when zoomed out, fewer when zoomed in
    const effectiveColumns = Math.max(15, Math.min(50, Math.round(baseColumns / Math.sqrt(zoom))));
    const effectiveGap = Math.max(4, baseGap * zoom);
    
    return {
      columns: effectiveColumns,
      gap: effectiveGap,
      scale: Math.max(0.5, Math.min(1.5, zoom))
    };
  };

  // Mouse handling removed - using native scroll instead

  const handleWheel = (e: React.WheelEvent) => {
    // If holding Ctrl/Cmd, zoom instead of pan
    if (e.ctrlKey || e.metaKey) {
      e.preventDefault();
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      const newZoom = Math.max(0.1, Math.min(3, zoomLevel * delta));
      onZoomChange(newZoom);
    } else {
      // Let native scrolling handle the panning - don't prevent default
      // This allows natural scroll behavior without transform issues
    }
  };

  // Touch support for mobile
  const [touchStartPos, setTouchStartPos] = useState<{ x: number; y: number } | null>(null);
  const [touchStartDistance, setTouchStartDistance] = useState(0);

  // Touch handling simplified for zoom only
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDistance(distance);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      e.preventDefault();
      const currentDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      
      const scale = currentDistance / touchStartDistance;
      const newZoom = Math.max(0.1, Math.min(3, zoomLevel * scale));
      setTouchStartDistance(currentDistance);
      onZoomChange(newZoom);
    }
  };

  const handleTouchEnd = () => {
    setTouchStartPos(null);
  };

  // Track scroll position for auto-hide navigation
  useEffect(() => {
    const container = containerRef.current;
    if (!container || !onScroll) return;

    const handleScrollEvent = () => {
      const scrollX = container.scrollLeft;
      const scrollY = container.scrollTop;
      onScroll(scrollX, scrollY);
    };

    container.addEventListener('scroll', handleScrollEvent, { passive: true });
    return () => container.removeEventListener('scroll', handleScrollEvent);
  }, [onScroll]);

  // Removed mouse event listeners - using native scroll

  // Get current grid properties
  const gridProps = calculateGridProperties(zoomLevel);
  const totalCells = gridProps.columns * gridProps.columns;

  return (
    <div 
      ref={containerRef}
      className="zoomable-container"
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      data-testid="container-newspaper-grid"
    >
      <div 
        ref={gridRef}
        className="newspaper-grid"
        style={{
          '--grid-columns': gridProps.columns,
          '--grid-gap': `${gridProps.gap}px`,
          transform: `scale(${gridProps.scale})`,
        } as React.CSSProperties}
        data-testid="grid-articles"
      >
        {Array.from({ length: totalCells }, (_, index) => {
          const article = articles[index];
          return (
            <ArticleCard
              key={index}
              article={article}
              index={index}
              zoomLevel={zoomLevel}
            />
          );
        })}
      </div>
    </div>
  );
}
