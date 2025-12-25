"use client";

import React, { useRef, useEffect, useState } from 'react';

interface ScratchCardProps {
  foregroundSrc: string;
  width: number;
  height: number;
  brushSize?: number;
  children: React.ReactNode;
}

const ScratchCard: React.FC<ScratchCardProps> = ({
  foregroundSrc,
  width,
  height,
  brushSize = 40,
  children,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const getCoordinates = (event: React.MouseEvent | React.TouchEvent) => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();

    if ('touches' in event.nativeEvent) {
      const touch = event.nativeEvent.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    } else {
      return {
        x: event.nativeEvent.offsetX,
        y: event.nativeEvent.offsetY,
      };
    }
  };

  const startDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    event.preventDefault();
    setIsDrawing(true);
    const coords = getCoordinates(event);
    if (coords) {
      scratch(coords.x, coords.y);
    }
  };

  const draw = (event: React.MouseEvent | React.TouchEvent) => {
    event.preventDefault();
    if (!isDrawing) return;
    const coords = getCoordinates(event);
    if (coords) {
      scratch(coords.x, coords.y);
    }
  };

  const stopDrawing = (event: React.MouseEvent | React.TouchEvent) => {
    event.preventDefault();
    setIsDrawing(false);
  };
  
  const scratch = (x: number, y: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    context.globalCompositeOperation = 'destination-out';
    context.beginPath();
    context.arc(x, y, brushSize, 0, 2 * Math.PI, true);
    context.fill();
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    const image = new window.Image();
    image.crossOrigin = 'anonymous'; // For images from other domains
    image.src = foregroundSrc;
    image.onload = () => {
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      setIsLoaded(true);
    };
  }, [foregroundSrc, width, height]);

  return (
    <div
      className="relative inline-block rounded-2xl overflow-hidden shadow-2xl"
      style={{ width: `${width}px`, height: `${height}px` }}
    >
      <div className="absolute inset-0 flex items-center justify-center text-center">
        {children}
      </div>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        className="absolute inset-0 cursor-crosshair transition-opacity duration-500"
        style={{ opacity: isLoaded ? 1 : 0, touchAction: 'none' }}
        onMouseDown={startDrawing}
        onMouseMove={draw}
        onMouseUp={stopDrawing}
        onMouseLeave={stopDrawing}
        onTouchStart={startDrawing}
        onTouchMove={draw}
        onTouchEnd={stopDrawing}
      />
    </div>
  );
};

export default ScratchCard;
