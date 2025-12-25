import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import ScratchCardWrapper from '@/components/scratch-card-wrapper';

export default function Home() {
  const topBanner = PlaceHolderImages.find(img => img.id === 'top-banner');
  const bottomLogo = PlaceHolderImages.find(img => img.id === 'bottom-logo');

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="w-full bg-primary flex justify-center items-center">
        {topBanner ? (
          <div className="relative w-full max-w-sm h-24">
            <Image
              src={topBanner.imageUrl}
              alt={topBanner.description}
              fill
              style={{ objectFit: 'contain' }}
              priority
              data-ai-hint={topBanner.imageHint}
            />
          </div>
        ) : <div className="h-24 w-full bg-primary" />}
      </header>

      <main className="flex-grow flex flex-col items-center justify-center p-4 sm:p-6">
        <ScratchCardWrapper />
      </main>

      <footer className="w-full flex flex-col items-center gap-6 py-8 px-4 text-center">
        {bottomLogo && (
            <div className="relative w-48 h-16">
                 <Image
                    src={bottomLogo.imageUrl}
                    alt={bottomLogo.description}
                    fill
                    style={{ objectFit: 'contain' }}
                    data-ai-hint={bottomLogo.imageHint}
                />
            </div>
        )}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-8 text-sm text-muted-foreground">
          <Link href="#" className="hover:text-primary hover:underline">
            Termos e Condições
          </Link>
          <Link href="#" className="hover:text-primary hover:underline">
            Política de privacidade
          </Link>
        </div>
      </footer>
    </div>
  );
}
