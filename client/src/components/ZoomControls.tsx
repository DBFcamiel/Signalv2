import { ZoomIn, ZoomOut } from 'lucide-react';

interface ZoomControlsProps {
  zoomLevel: number;
  onZoomChange: (level: number) => void;
}

export default function ZoomControls({ zoomLevel, onZoomChange }: ZoomControlsProps) {
  const handleZoomIn = () => {
    onZoomChange(Math.min(zoomLevel * 1.2, 3));
  };

  const handleZoomOut = () => {
    onZoomChange(Math.max(zoomLevel / 1.2, 0.1));
  };

  return (
    <div className="fixed top-40 right-4 z-40 flex items-center bg-white shadow-lg rounded border border-border">
      <button
        onClick={handleZoomOut}
        className="p-2 hover:bg-gray-100 rounded-l border-r border-border"
        data-testid="button-zoom-out"
      >
        <ZoomOut size={16} />
      </button>
      <span className="px-3 py-2 text-sm font-body" data-testid="text-zoom-level">
        {Math.round(zoomLevel * 100)}%
      </span>
      <button
        onClick={handleZoomIn}
        className="p-2 hover:bg-gray-100 rounded-r border-l border-border"
        data-testid="button-zoom-in"
      >
        <ZoomIn size={16} />
      </button>
    </div>
  );
}
