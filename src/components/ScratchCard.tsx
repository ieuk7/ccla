"use client"

import React, { useRef, useEffect, useState, useLayoutEffect } from 'react';

type ScratchCardProps = {
  finishPercent: number;
  brushSize: number;
  image: string;
  children: React.ReactNode;
  onComplete?: () => void;
};

export const ScratchCard: React.FC<ScratchCardProps> = ({ finishPercent, brushSize, image, children, onComplete }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isScratching, setIsScratching] = useState(false);
  const [isFinished, setIsFinished] = useState(false);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useLayoutEffect(() => {
    const updateSize = () => {
      if (containerRef.current) {
        const { width, height } = containerRef.current.getBoundingClientRect();
        setDimensions({ width, height });
      }
    };
    window.addEventListener('resize', updateSize);
    updateSize();
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || dimensions.width === 0 || dimensions.height === 0 || isFinished) return;
    
    const context = canvas.getContext('2d');
    if (!context) return;
    
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;

    if (image.startsWith('data:image')) {
        context.fillStyle = '#16a34a'; // green-600
        context.fillRect(0, 0, dimensions.width, dimensions.height);
    } else {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.src = image;
        img.onload = () => {
          context.drawImage(img, 0, 0, dimensions.width, dimensions.height);
        };
    }
  }, [image, dimensions, isFinished]);

  const getBrushPos = (xRef: number, yRef: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: Math.floor(xRef - rect.left),
      y: Math.floor(yRef - rect.top),
    };
  };

  const onScratch = () => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { willReadFrequently: true });
    if (!context || !canvas) return;

    const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
    const pixels = imageData.data;
    const pixelCount = pixels.length;
    let transparentPixelCount = 0;

    for (let i = 0; i < pixelCount; i += 4) {
      if (pixels[i + 3] === 0) {
        transparentPixelCount++;
      }
    }
    const percent = (transparentPixelCount / (canvas.width * canvas.height)) * 100;
    if (percent >= finishPercent) {
      setIsFinished(true);
      onComplete?.();
    }
  }

  const draw = (e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>) => {
    if (!isScratching || isFinished) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!context) return;

    context.globalCompositeOperation = 'destination-out';
    context.lineWidth = brushSize;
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
    onScratch();
  };
  
  return (
    <div ref={containerRef} style={{ position: 'relative', width: '100%', height: '100%', margin: '0 auto' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', visibility: isFinished ? 'visible' : 'hidden' }}>
        {children}
      </div>
      {!isFinished && (
        <canvas
            ref={canvasRef}
            style={{ position: 'absolute', top: 0, left: 0, cursor: 'crosshair', touchAction: 'none' }}
            onMouseDown={handleStart}
            onMouseMove={draw}
            onMouseUp={handleEnd}
            onMouseLeave={handleEnd}
            onTouchStart={handleStart}
            onTouchMove={draw}
            onTouchEnd={handleEnd}
        />
      )}
    </div>
  );
};
