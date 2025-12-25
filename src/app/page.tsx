import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent } from '@/components/ui/card';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const winners = [
  { name: 'Pedro R.', amount: 'R$800', location: 'São Paulo' },
  { name: 'Marcos V.', amount: 'R$400', location: 'Rio de Janeiro' },
  { name: 'Juliana A.', amount: 'R$1200', location: 'Belo Horizonte' },
  { name: 'Fernanda S.', amount: 'R$600', location: 'Salvador' },
  { name: 'Ricardo L.', amount: 'R$150', location: 'Fortaleza' },
];

export default function Home() {
  const cocaColaLogo = PlaceHolderImages.find((img) => img.id === 'top-banner');
  const scratchCardImage = {
      id: 'scratch-card',
      description: 'Imagem de raspadinha',
      imageUrl: 'https://i.imgur.com/8M732gg.png',
      imageHint: 'raspadinha',
    };
  
  return (
    <div className="flex flex-col items-center bg-background text-foreground min-h-screen">
      <header className="w-full max-w-md mx-auto py-4 space-y-4">
        {cocaColaLogo && (
          <div className="relative h-20 w-full px-4">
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

        <div className="space-y-1">
          <Card className="bg-green-700 border-none rounded-none">
            <CardContent className="p-1 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-white font-bold text-sm">
                Online agora: <span className="text-yellow-300">789019</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-green-700 border-none rounded-none">
            <CardContent className="p-1 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full"></span>
              <p className="text-white font-bold text-sm">
                Pagos hoje: <span className="text-yellow-300">R$ 1.589.162,25</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </header>
      
      {scratchCardImage && (
          <div className="w-full my-4">
               <Image
                  src={scratchCardImage.imageUrl}
                  alt={scratchCardImage.description}
                  width={350}
                  height={351}
                  layout="responsive"
                  className="w-full"
                  data-ai-hint={scratchCardImage.imageHint}
              />
          </div>
      )}

      <main className="flex-grow flex flex-col items-center p-4 w-full max-w-md mx-auto">
        <Card className="w-full bg-white text-gray-800 p-6 rounded-lg border-4 border-red-600">
          <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-0">
            <h2 className="text-3xl font-bold text-green-800">Raspou, Achou Ganhou!</h2>
            <p className="text-gray-600">Você ganhou (1) chance de Raspa e ganhar prêmios incríveis!</p>
            <p className="text-gray-600">Os prêmios variam de R$1,00 a R$30.000,00 Reais!</p>
            <p className="text-gray-600">Receba seu Prêmio Via PIX e receba imediatamente!</p>
            <p className="text-gray-600">Para participar e só aberta o Botão "QUERO PARTICIPAR" abaixo!</p>
            <div className="flex items-center gap-2">
              <span className="h-6 w-6 rounded-full bg-green-500 border-2 border-green-800"></span>
              <p className="font-bold text-lg">Liberado até: <span className="text-green-600">25/12/2025</span></p>
            </div>
            <Button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-xl rounded-full">
              QUERO PARTICIPAR
            </Button>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}