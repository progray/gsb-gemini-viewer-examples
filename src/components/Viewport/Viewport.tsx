import React, { useEffect, useRef } from 'react';
import { useViewportInteraction } from '../../hooks/useSelectionHook';
import './Viewport.css';

interface ViewportProps {
  className?: string;
}

export const Viewport: React.FC<ViewportProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { handleCanvasClick } = useViewportInteraction();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Simulate canvas interaction setup
    const handleClick = (event: MouseEvent) => {
      // In a real implementation, this would perform raycasting
      // and find the intersected model
      const simulatedEvent = {
        ...event,
        intersectedModelId: 'test-model-123',
      };
      handleCanvasClick(simulatedEvent);
    };

    canvas.addEventListener('click', handleClick);

    return () => {
      canvas.removeEventListener('click', handleClick);
    };
  }, [handleCanvasClick]);

  return (
    <div className={`viewport-container ${className || ''}`} data-testid="viewport-container">
      <canvas 
        ref={canvasRef} 
        className="viewport-canvas" 
        data-testid="viewport-canvas"
      />
    </div>
  );
};

export default Viewport;