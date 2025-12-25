import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import ScratchCardWrapper from '@/components/scratch-card-wrapper';

const winners = [
  { name: 'Pedro R.', amount: 'R$800', location: 'São Paulo' },
  { name: 'Marcos V.', amount: 'R$400', location: 'Rio de Janeiro' },
  { name: 'Juliana A.', amount: 'R$1200', location: 'Belo Horizonte' },
  { name: 'Fernanda S.', amount: 'R$600', location: 'Salvador' },
  { name: 'Ricardo L.', amount: 'R$150', location: 'Fortaleza' },
];

export default function Home() {
  const cocaColaLogo = PlaceHolderImages.find((img) => img.id === 'top-banner');
  const christmasBanner = {
      id: 'christmas-banner',
      description: 'Banner de Natal da Coca-Cola',
      imageUrl: 'https://i.imgur.com/e53sSgH.png', // URL da imagem do banner de Natal
      imageHint: 'presente natal',
    };
  
  return (
    <div className="flex flex-col items-center bg-background text-foreground min-h-screen">
      <header className="w-full max-w-md mx-auto p-4 space-y-4">
        {cocaColaLogo && (
          <div className="relative h-20 w-full">
            <Image
              src={cocaColaLogo.imageUrl}
              alt={cocaColaLogo.description}
              fill
              style={{ objectFit: 'contain' }}
              priority
              data-ai-hint={cocaColaLogo.imageHint}
            />
          </div>
        )}

        <h2 className="text-center text-lg font-semibold text-white">
          Últimos ganhadores ao vivo
        </h2>

        <div className="relative w-full overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap">
            {winners.concat(winners).map((winner, index) => (
              <Card key={index} className="mx-2 inline-flex flex-shrink-0 items-center bg-white/10 border-none">
                <CardContent className="p-2 flex items-center gap-2">
                   <div className="p-2 bg-white/20 rounded-full">
                     <MapPin className="h-5 w-5 text-white"/>
                   </div>
                   <p className="text-white text-sm">
                     <span className="font-bold">{winner.name}</span> ganhou{' '}
                     <span className="font-bold text-yellow-300">{winner.amount}</span>
                   </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="space-y-2">
          <Card className="bg-green-700 border-none">
            <CardContent className="p-3 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-white font-bold">
                Online agora: <span className="text-yellow-300">789019</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-green-700 border-none">
            <CardContent className="p-3 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full"></span>
              <p className="text-white font-bold">
                Pagos hoje: <span className="text-yellow-300">R$ 1.589.162,25</span>
              </p>
            </CardContent>
          </Card>
        </div>

        {christmasBanner && (
            <div className="relative aspect-[16/9] w-full mt-4">
                 <Image
                    src={christmasBanner.imageUrl}
                    alt={christmasBanner.description}
                    fill
                    className="rounded-lg"
                    style={{ objectFit: 'cover' }}
                    data-ai-hint={christmasBanner.imageHint}
                />
            </div>
        )}

      </header>
      <main className="flex-grow flex flex-col items-center justify-center p-4">
        <ScratchCardWrapper />
      </main>
    </div>
  );
}
