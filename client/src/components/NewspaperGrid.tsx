import { useState, useRef, useEffect } from 'react';
import { Article } from '../../../shared/schema';
import ArticleCard from './ArticleCard';

interface NewspaperGridProps {
  articles: Article[];
  zoomLevel: number;
  panX: number;
  panY: number;
  onPanChange: (x: number, y: number) => void;
  onZoomChange: (zoom: number) => void;
}

export default function NewspaperGrid({ 
  articles, 
  zoomLevel, 
  panX, 
  panY, 
  onPanChange,
  onZoomChange 
}: NewspaperGridProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;
    
    onPanChange(
      panX + deltaX / zoomLevel,
      panY + deltaY / zoomLevel
    );
    
    setLastMousePos({ x: e.clientX, y: e.clientY });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleWheel = (e: React.WheelEvent) => {
    e.preventDefault();
    
    // If holding Ctrl/Cmd, zoom instead of pan
    if (e.ctrlKey || e.metaKey) {
      const delta = e.deltaY > 0 ? 0.9 : 1.1;
      const newZoom = Math.max(0.1, Math.min(3, zoomLevel * delta));
      onZoomChange(newZoom);
    } else {
      // Normal scroll behavior - pan the grid
      const sensitivity = 1;
      const deltaX = e.deltaX * sensitivity;
      const deltaY = e.deltaY * sensitivity;
      
      onPanChange(
        panX - deltaX / zoomLevel,
        panY - deltaY / zoomLevel
      );
    }
  };

  // Touch support for mobile
  const [touchStartPos, setTouchStartPos] = useState<{ x: number; y: number } | null>(null);
  const [touchStartDistance, setTouchStartDistance] = useState(0);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      setTouchStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
      setIsDragging(true);
    } else if (e.touches.length === 2) {
      const distance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      setTouchStartDistance(distance);
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    e.preventDefault();
    
    if (e.touches.length === 1 && isDragging && touchStartPos) {
      const deltaX = e.touches[0].clientX - touchStartPos.x;
      const deltaY = e.touches[0].clientY - touchStartPos.y;
      
      onPanChange(
        panX + deltaX / zoomLevel,
        panY + deltaY / zoomLevel
      );
      
      setTouchStartPos({ x: e.touches[0].clientX, y: e.touches[0].clientY });
    } else if (e.touches.length === 2) {
      const currentDistance = Math.hypot(
        e.touches[0].clientX - e.touches[1].clientX,
        e.touches[0].clientY - e.touches[1].clientY
      );
      
      const scale = currentDistance / touchStartDistance;
      const newZoom = Math.max(0.1, Math.min(3, zoomLevel * scale));
      setTouchStartDistance(currentDistance);
      
      // Update zoom through parent component
      onPanChange(panX, panY);
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
    setTouchStartPos(null);
  };

  useEffect(() => {
    document.addEventListener('mouseup', handleMouseUp);
    return () => document.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div 
      ref={containerRef}
      className="zoomable-container"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      data-testid="container-newspaper-grid"
      style={{
        transform: `translate(${panX}px, ${panY}px)`,
      }}
    >
      <div 
        ref={gridRef}
        className="newspaper-grid"
        style={{
          transform: `scale(${zoomLevel})`,
        }}
        data-testid="grid-articles"
      >
        {Array.from({ length: 625 }, (_, index) => {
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
