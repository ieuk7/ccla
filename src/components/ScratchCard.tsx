"use client"

import React, { useRef, useEffect, useState } from 'react';

type ScratchCardProps = {
  width: number;
  height: number;
  image: string;
  children: React.ReactNode;
};

export const ScratchCard: React.FC<ScratchCardProps> = ({ width, height, image, children }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isScratching, setIsScratching] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.src = image;
    img.onload = () => {
      context.drawImage(img, 0, 0, width, height);
    };
  }, [image, width, height]);

  const getBrushPos = (xRef: number, yRef: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.floor(xRef - rect.left),
      y: Math.floor(yRef - rect.top),
    };
  };

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratching) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;

    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = 40;
    context.lineCap = 'round';
    context.lineJoin = 'round';

    let brushPos;
    if ('touches' in e.nativeEvent) {
      brushPos = getBrushPos(e.nativeEvent.touches[0].clientX, e.nativeEvent.touches[0].clientY);
    } else {
      brushPos = getBrushPos(e.nativeEvent.clientX, e.nativeEvent.clientY);
    }
    
    context.lineTo(brushPos.x, brushPos.y);
    context.stroke();
    context.beginPath();
    context.moveTo(brushPos.x, brushPos.y);
  };

  const handleStart = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    setIsScratching(true);
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;
    context.beginPath();
  };

  const handleEnd = () => {
    setIsScratching(false);
  };
  
  return (
    <div style={{ position: 'relative', width: `${width}px`, height: `${height}px`, margin: '0 auto' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}>
        {children}
      </div>
      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        style={{ position: 'absolute', top: 0, left: 0, cursor: 'crosshair', touchAction: 'none' }}
        onMouseDown={handleStart}
        onMouseMove={draw}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        onTouchStart={handleStart}
        onTouchMove={draw}
        onTouchEnd={handleEnd}
      />
    </div>
  );
};
