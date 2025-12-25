"use client";

import { useState, useEffect } from 'react';
import ScratchCard from '@/components/scratch-card';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Sparkles } from 'lucide-react';
import { Skeleton } from './ui/skeleton';

const prizes = [
  { message: "Você ganhou R$50!", details: "Use em sua próxima compra." },
  { message: "Tente novamente!", details: "Não foi dessa vez, mais sorte na próxima!" },
  { message: "Prêmio Especial!", details: "Você ganhou um engradado de Coca-Cola!" },
  { message: "10% de Desconto", details: "Válido em produtos selecionados." },
];

export default function ScratchCardWrapper() {
  const [prize, setPrize] = useState<{ message: string, details: string } | null>(null);
  
  const scratchCardImage = PlaceHolderImages.find(img => img.id === 'scratch-card-fg');

  useEffect(() => {
    setPrize(prizes[Math.floor(Math.random() * prizes.length)]);
  }, []);

  if (!scratchCardImage) {
    return <Skeleton className="h-[351px] w-[350px] rounded-2xl" />;
  }

  const cardWidth = 350;
  const cardHeight = 351;

  return (
    <ScratchCard
      foregroundSrc={scratchCardImage.imageUrl}
      width={cardWidth}
      height={cardHeight}
    >
      <div className="w-full h-full flex items-center justify-center bg-white rounded-2xl">
        <div className="text-center p-4">
          <Sparkles className="mx-auto h-16 w-16 text-primary mb-4" />
          {prize ? (
            <>
              <h2 className="text-3xl font-bold font-headline text-gray-800">
                {prize.message}
              </h2>
              <p className="text-muted-foreground mt-2">{prize.details}</p>
            </>
          ) : (
             <div className="space-y-2">
                <Skeleton className="h-8 w-48 mx-auto" />
                <Skeleton className="h-4 w-64 mx-auto" />
             </div>
          )}
        </div>
      </div>
    </ScratchCard>
  );
}
