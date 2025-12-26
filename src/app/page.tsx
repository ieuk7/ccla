'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { MapPin, CheckCircle2, Wallet, Clipboard, Shield, Lock, Loader2, Clock, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useState, useEffect, useActionState, Suspense } from 'react';
import { Progress } from '@/components/ui/progress';
import { ScratchCard } from '@/components/ScratchCard';
import Confetti from 'react-confetti';
import { Comments } from '@/components/Comments';
import QRCode from 'qrcode';
import { useRouter } from 'next/navigation';

import { 
  Dialog, 
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter
} from '@/components/ui/dialog';

import { generatePixAction, type State } from './actions';

const winners = [
  { name: 'Pedro R.', amount: 'R$800', location: 'São Paulo' },
  { name: 'Marcos V.', amount: 'R$400', location: 'Rio de Janeiro' },
  { name: 'Juliana A.', amount: 'R$1200', location: 'Belo Horizonte' },
  { name: 'Fernanda S.', amount: 'R$600', location: 'Salvador' },
  { name: 'Ricardo L.', amount: 'R$150', location: 'Fortaleza' },
];

const surveyQuestions = [
    {
      questionNumber: 1,
      questionText: 'Como você avalia sua experiência geral com a Coca-Cola?',
      options: [
        { id: 'a', label: 'Excelente' },
        { id: 'b', label: 'Boa' },
        { id: 'c', label: 'Regular' },
        { id: 'd', label: 'Ruim' },
      ],
      progress: 33,
    },
    {
      questionNumber: 2,
      questionText: 'Quantos anos você tem?',
      options: [
        { id: 'a', label: '14-18' },
        { id: 'b', label: '19-40' },
        { id: 'c', label: '40-50' },
        { id: 'd', 'label': '+51' },
      ],
      progress: 66,
    },
    {
      questionNumber: 3,
      questionText: 'Como você ficou sabendo da nossa promoção?',
      options: [
        { id: 'a', label: 'Instagram' },
        { id: 'b', label: 'Whatsapp' },
        { id: 'c', label: 'Facebook' },
        { id: 'd', 'label': 'Outro' },
      ],
      progress: 100,
    },
  ];

const SurveyComponent = ({ onComplete }: { onComplete: () => void }) => {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selected, setSelected] = useState<string | null>(null);

    const handleNextQuestion = () => {
        if (!selected) return;
        if (currentQuestionIndex < surveyQuestions.length - 1) {
            setCurrentQuestionIndex(currentQuestionIndex + 1);
            setSelected(null);
        } else {
            onComplete();
        }
    };
    
    const currentQuestion = surveyQuestions[currentQuestionIndex];

  return (
    <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
      <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-0">
        <h2 className="text-2xl font-bold text-gray-800">Conte-nos sua opinião</h2>
        <p className="text-gray-500">Responda 3 perguntas rápidas para avançar.</p>
        <Progress value={currentQuestion.progress} className="w-full h-2" />
        
        <div className="text-left w-full space-y-4 pt-4">
            <p className="font-semibold">{currentQuestion.questionNumber}. {currentQuestion.questionText}</p>
            <div className="flex flex-col space-y-2">
            {currentQuestion.options.map((option) => (
              <Button
                key={option.id}
                variant={'outline'}
                className={`w-full justify-start text-left h-auto py-3 px-4 rounded-lg border-none ${
                    selected === option.id
                      ? 'bg-red-500 hover:bg-red-600 text-white'
                      : 'bg-teal-800 hover:bg-teal-700 text-white'
                  }`}
                onClick={() => setSelected(option.id)}
              >
                <span className="font-bold mr-2">{option.id})</span> {option.label}
              </Button>
            ))}
          </div>
        </div>

        <Button 
          className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 text-lg rounded-full mt-4 disabled:bg-gray-400"
          onClick={handleNextQuestion}
          disabled={!selected}
        >
          {currentQuestionIndex < surveyQuestions.length - 1 ? 'Próxima Pergunta' : 'Revelar Prêmio'}
        </Button>
      </CardContent>
    </Card>
  );
};

const PrizeComponent = () => {
    const prizes = [
        'R$500', 'R$500', 'R$500',
        'R$1', 'R$1', 'R$800',
        'R$500', 'R$800', 'R$500'
      ];

    return (
        <div className="bg-white w-full h-full rounded-md flex flex-col items-center justify-center text-center p-4">
            <div className="grid grid-cols-3 gap-4 my-4">
                {prizes.map((prize, index) => (
                    <div key={index} className="bg-teal-800 rounded-lg p-4 flex items-center justify-center aspect-square w-24 h-24">
                        <p className="text-white font-bold text-3xl md:text-4xl">{prize}</p>
                    </div>
                ))}
            </div>
        </div>
    )
};


const ScratchCardReward = ({ onScratchComplete }: { onScratchComplete: () => void }) => {
    return (
      <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
        <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-0">
          <h2 className="text-3xl font-bold text-teal-800">Raspadinha Liberada!</h2>
          <p className="text-gray-600">Raspe a área abaixo para revelar seu Prêmio.</p>
          <div className="w-full max-w-[350px] aspect-[350/351] relative">
            <ScratchCard
                finishPercent={60}
                brushSize={40}
                onComplete={onScratchComplete}
            >
                <PrizeComponent />
            </ScratchCard>
          </div>
        </CardContent>
      </Card>
    );
  };

const PrizeModal = ({ open, onOpenChange, onRedeem }: { open: boolean, onOpenChange: (open: boolean) => void, onRedeem: () => void }) => {
    const [showConfetti, setShowConfetti] = useState(false);
    const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  
    useEffect(() => {
      if (open) {
        setShowConfetti(true);
      }
    }, [open]);

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({ width: window.innerWidth, height: window.innerHeight });
        };
        window.addEventListener('resize', handleResize);
        handleResize();
        return () => window.removeEventListener('resize', handleResize);
    }, []);
  
    return (
      <Dialog open={open} onOpenChange={onOpenChange}>
        {showConfetti && <Confetti width={windowSize.width} height={windowSize.height} recycle={false} onConfettiComplete={() => setShowConfetti(false)} />}
        <DialogContent className="bg-white text-gray-800 rounded-lg max-w-sm w-[calc(100%-2rem)] p-6">
          <DialogHeader className="items-center text-center">
          <Image
              src="https://s3.typebot.io/public/workspaces/cmj62bxvv000fju04wwudfwgk/typebots/cmjm03b980001ju04osldvx0v/blocks/workow2fzkq3hru5ljnuva2o?v=1766723418634"
              alt="Party Popper"
              width={64}
              height={64}
            />
            <DialogTitle className="text-2xl font-bold text-gray-800">Parabéns!</DialogTitle>
            <DialogDescription className="text-gray-600">
              Você ganhou um PIX de:
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col items-center justify-center my-4">
              <p className="text-5xl font-bold text-green-600">R$500</p>
          </div>
          <DialogFooter>
            <Button 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 text-lg rounded-full"
                onClick={onRedeem}
            >
              Resgatar Prêmio
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    )
  }

  const RedeemForm = ({ onRedeemSubmit }: { onRedeemSubmit: (data: { fullName: string; pixKey: string }) => void }) => {
    const [fullName, setFullName] = useState('');
    const [pixKey, setPixKey] = useState('');

    const handleSubmit = () => {
        if(fullName && pixKey) {
            onRedeemSubmit({ fullName, pixKey });
        }
    }
    return (
      <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
        <CardHeader className="items-center text-center p-0 pb-4">
          <CardTitle className="text-3xl font-bold text-green-700">Último passo!</CardTitle>
          <CardDescription>Preencha os dados abaixo para receber seu prêmio.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 p-0">
          <div className="bg-green-100 text-green-800 font-bold text-center p-3 rounded-lg">
            Prêmio a ser resgatado: R$500
          </div>
          <div className="space-y-2">
            <Label htmlFor="fullName" className="font-semibold">Nome Completo</Label>
            <Input id="fullName" placeholder="Digite seu nome completo" className="bg-white" value={fullName} onChange={(e) => setFullName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="pixKey" className="font-semibold">Chave PIX (CPF, Celular ou E-mail)</Label>
            <Input id="pixKey" placeholder="Digite sua chave PIX" className="bg-white" value={pixKey} onChange={(e) => setPixKey(e.target.value)} />
          </div>
          <Button 
            className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 text-lg rounded-full mt-4"
            onClick={handleSubmit}
            disabled={!fullName || !pixKey}
          >
            Receber R$500,00
          </Button>
        </CardContent>
      </Card>
    );
  };

  const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path>
    </svg>
  );
  
  const ShareComponent = ({ onShare }: { onShare: () => void }) => {
    const [timeLeft, setTimeLeft] = useState(500);

    useEffect(() => {
        if (timeLeft === 0) return;

        const timer = setInterval(() => {
            setTimeLeft((prevTime) => prevTime - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const handleShare = () => {
      const message = encodeURIComponent("Olha o que eu ganhei da Coca-Cola! Participe você também! " + window.location.href);
      const whatsappUrl = `https://api.whatsapp.com/send?text=${message}`;
      window.open(whatsappUrl, '_blank');
      onShare();
    };

    return (
        <Card className="w-full max-w-md mx-auto bg-white text-gray-800 rounded-lg shadow-md">
            <CardHeader className="text-center bg-gray-100 p-4 rounded-t-lg">
                <p className="text-red-600 font-bold">Para liberar seu PIX, complete a etapa abaixo, obrigatório para todos os participantes</p>
                <p className="text-xl font-bold text-black mt-2">Valor a Receber R$500,00</p>
            </CardHeader>
            <CardContent className="p-6 space-y-4">
                <ol className="list-decimal list-inside space-y-2 text-gray-700">
                    <li>Compartilhe com 1 GRUPO (clique no ícone 'WhatsApp' abaixo)</li>
                    <li>Selecione 1 GRUPOS e envie está informação para validar.</li>
                    <li>Assim que você envia e seu PIX será enviado imediatamente</li>
                </ol>
                <Button 
                    className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-4 text-xl rounded-lg"
                    onClick={handleShare}
                >
                    <WhatsAppIcon className="mr-2 h-6 w-6" />
                    WhatsApp
                </Button>
            </CardContent>
            <div className="bg-gray-100 text-center p-3 rounded-b-lg">
                <p className="text-sm text-gray-600">Seu Saldo estará ativo <span className="font-bold">{timeLeft}</span> segundos.</p>
            </div>
        </Card>
    );
};

const VerificationComponent = ({ redemptionData, onConfirm, onCorrect }: { redemptionData: { fullName: string; pixKey: string } | null, onConfirm: () => void, onCorrect: () => void }) => {
    if (!redemptionData) return null;

    return (
        <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
            <CardHeader className="text-center p-0 pb-4">
                <CardTitle className="text-2xl font-bold text-gray-800">Verifique seus dados</CardTitle>
                <CardDescription>Confirme se as informações estão corretas para o envio do PIX.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 p-0">
                <div className="bg-gray-100 p-4 rounded-lg space-y-2">
                    <div>
                        <p className="text-sm font-semibold text-gray-500">Nome Completo</p>
                        <p className="font-bold text-lg text-gray-900">{redemptionData.fullName}</p>
                    </div>
                    <div>
                        <p className="text-sm font-semibold text-gray-500">Chave PIX</p>
                        <p className="font-bold text-lg text-gray-900">{redemptionData.pixKey}</p>
                    </div>
                </div>
                 <div className="bg-green-100 text-green-800 font-bold text-center p-3 rounded-lg">
                    Prêmio a ser resgatado: R$500
                </div>
                <Button 
                    className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 text-lg rounded-full mt-4"
                    onClick={onConfirm}
                >
                    Confirmar e Receber
                </Button>
                 <Button 
                    variant="outline"
                    className="w-full text-gray-600 font-bold py-3 text-lg rounded-full mt-2"
                    onClick={onCorrect}
                >
                    Corrigir Dados
                </Button>
            </CardContent>
        </Card>
    );
};

const VerificationFeeComponent = ({ onGeneratePix, onSkipPayment }: { onGeneratePix: (formData: FormData) => void, onSkipPayment: () => void }) => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    
    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setIsSubmitting(true);
        const formData = new FormData(event.currentTarget);
        onGeneratePix(formData);
        // We don't want to reset isSubmitting here, because it will be unmounted.
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
                <CardContent className="flex flex-col items-center justify-center text-center space-y-2 p-0">
                    <div className="bg-red-100 p-3 rounded-full">
                        <Wallet className="h-8 w-8 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold">Taxa única de Verificação</h2>
                    <p className="text-4xl font-bold text-red-600">R$ 30,00</p>
                    <p className="text-sm text-gray-500">Essa taxa será integralmente reembolsada após a verificação.</p>
                    <div className="bg-gray-50 text-left text-sm text-gray-600 p-4 rounded-lg border border-gray-200 mt-4">
                        <p>
                            Para garantir que os pagamentos sejam enviados a pessoas reais e preservar a segurança bancária da sua conta, solicitamos uma taxa única de verificação. Após a confirmação do pagamento, seus ganhos serão liberados para saque imediato via Pix. Importante: a conta bancária utilizada para realizar o pagamento será a mesma destinada ao recebimento dos valores. OBS: a taxa será reembolsada inteiramente ao fim da verificação.
                        </p>
                    </div>
                </CardContent>
            </Card>
            <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-4 rounded-lg shadow-md">
                <CardHeader className="p-2">
                    <CardTitle className="text-lg">Resumo do Saque</CardTitle>
                </CardHeader>
                <CardContent className="flex justify-between items-center p-2">
                    <span className="text-gray-600">Saldo Atual:</span>
                    <span className="font-bold text-green-600">R$ 500,00</span>
                </CardContent>
            </Card>
            <Button type="submit" className="w-full bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 text-lg rounded-lg flex items-center justify-center" disabled={isSubmitting}>
                  {isSubmitting ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                 ) : (
                  <Clipboard className="mr-2 h-5 w-5" />
                 )}
                  {isSubmitting ? 'Gerando...' : 'Gerar PIX - R$ 30,00'}
            </Button>
            <Button type="button" onClick={onSkipPayment} className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 text-lg rounded-lg mt-2">
                Pular Pagamento (Dev)
            </Button>
        </form>
    );
}

const FinalScreen = () => {
    return (
        <Card className="w-full max-w-md mx-auto bg-white text-gray-800 p-6 rounded-lg shadow-md">
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-0">
                <CheckCircle2 className="h-20 w-20 text-green-500" />
                <h2 className="text-3xl font-bold text-green-700">Pagamento Enviado!</h2>
                <p className="text-gray-600">Seu prêmio de R$500 foi enviado para a chave PIX informada.</p>
                <p className="text-gray-600">O valor deve estar na sua conta em alguns minutos.</p>
            </CardContent>
        </Card>
    );
};

function PixModal({ state, close, checkStatus }: { state: State, close: () => void, checkStatus: (hash: string) => void }) {
  const [copied, setCopied] = useState(false);
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    if (state.success && state.pixData?.pix.pix_qr_code) {
      QRCode.toDataURL(state.pixData.pix.pix_qr_code, { width: 184 })
        .then(url => setQrCodeUrl(url))
        .catch(err => console.error(err));
      
      setIsChecking(true);
      if(state.pixData.hash) {
        checkStatus(state.pixData.hash);
      }
    }
  }, [state.success, state.pixData, checkStatus]);

  if (!state.success || !state.pixData) return null;

  const handleCopy = () => {
    if(state.pixData?.pix.pix_qr_code) {
      navigator.clipboard.writeText(state.pixData.pix.pix_qr_code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
     <div className="fixed top-0 left-0 w-full h-full bg-black/70 z-[9999] flex items-center justify-center animate-in fade-in-0">
      <div className="bg-white p-8 rounded-2xl max-w-sm w-[90%] shadow-lg relative animate-in slide-in-from-bottom-5 text-center">
        <button onClick={close} className="absolute top-2 right-4 text-2xl text-gray-400 hover:text-gray-600">&times;</button>
        
        <h2 className="m-0 mb-4 text-xl font-bold leading-tight text-gray-800">Taxa única de Verificação</h2>
        <p className="my-2 text-4xl font-bold text-red-600">R$ 30,00</p>
        <p className="mb-4 text-sm font-medium text-gray-500">Essa taxa será integralmente reembolsada após a verificação.</p>

        {isChecking && !qrCodeUrl && <Loader2 className="h-10 w-10 animate-spin text-red-600 mx-auto my-12" />}

        {qrCodeUrl ? (
          <div className="flex justify-center mb-4 p-1 bg-white rounded-md inline-block border">
             <img src={qrCodeUrl} alt="QR Code" width="184" height="184" />
          </div>
        ) : null}

        {isChecking && (
            <div className="flex items-center justify-center gap-2 text-gray-500 mb-4">
                <Loader2 className="h-4 w-4 animate-spin"/>
                Aguardando pagamento...
            </div>
        )}
        
        <Button onClick={handleCopy} className="bg-gray-800 hover:bg-gray-900 text-white w-full h-12 text-base font-semibold mb-4">
          {copied ? 'Copiado!' : 'Copiar código PIX'}
        </Button>
        <input 
            type="text" 
            readOnly 
            value={state.pixData.pix.pix_qr_code}
            className="w-full box-border p-3 text-sm mb-3 border border-gray-300 rounded-lg text-gray-700 bg-gray-50 text-center font-mono"
        />
        
        <div className="text-sm leading-normal text-center text-slate-900">
            <p className="p-4 mt-3 text-xs text-left rounded-lg text-gray-500 bg-gray-100 border">
                Para garantir que os pagamentos sejam enviados a pessoas reais e preservar a segurança bancária da sua conta, solicitamos uma taxa única de verificação. Após a confirmação do pagamento, seus ganhos serão liberados para saque imediato via Pix. Importante: a conta bancária utilizada para realizar o pagamento será a mesma destinada ao recebimento dos valores. OBS: a taxa será reembolsada inteiramente ao fim da verificação.
            </p>
            <p className="mt-3 font-bold text-green-600">Pagamento seguro via PIX</p>
        </div>
      </div>
    </div>
  )
}

function PaymentApprovedModal({ onContinue }: { onContinue: () => void}) {
    return (
        <div className="fixed top-0 left-0 w-full h-full bg-black/70 z-[9999] flex items-center justify-center animate-in fade-in-0">
            <div className="bg-white p-8 rounded-2xl max-w-sm w-[90%] shadow-lg relative animate-in slide-in-from-bottom-5 text-center">
                <AlertCircle className="h-16 w-16 text-red-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">Erro em confirmar verificação de conta</h2>
                <p className="text-gray-500 mt-2 mb-6">
                    Houve um problema ao processar a verificação da sua conta. Isso pode acontecer por instabilidade no sistema ou dados incorretos. Por favor, tente novamente mais tarde. Se o problema persistir, entre em contato com nosso suporte.
                </p>
                <Button onClick={onContinue} className="w-full bg-red-600 hover:bg-red-700">
                    Entendi, Tentar Novamente
                </Button>
            </div>
        </div>
    )
}


export default function Home() {
  const router = useRouter();
  const [showSurvey, setShowSurvey] = useState(false);
  const [surveyCompleted, setSurveyCompleted] = useState(false);
  const [prizeRevealed, setPrizeRevealed] = useState(false);
  const [showRedeemForm, setShowRedeemForm] = useState(false);
  const [showShareScreen, setShowShareScreen] = useState(false);
  const [showVerificationScreen, setShowVerificationScreen] = useState(false);
  const [showVerificationFee, setShowVerificationFee] = useState(false);
  const [showFinalScreen, setShowFinalScreen] = useState(false);
  const [redemptionData, setRedemptionData] = useState<{fullName: string, pixKey: string} | null>(null);
  
  const [paymentState, formAction] = useActionState(generatePixAction, { success: false });
  const [isPixModalOpen, setIsPixModalOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending');

  const cocaColaLogo = PlaceHolderImages.find((img) => img.id === 'top-banner');
  const scratchCardImage = PlaceHolderImages.find((img) => img.id === 'scratch-card-fg');
  const bottomLogo = PlaceHolderImages.find((img) => img.id === 'bottom-logo');
  
  useEffect(() => {
    if (paymentState.success) {
      setIsPixModalOpen(true);
    }
    if (!paymentState.success && paymentState.message) {
      alert(`Erro: ${paymentState.message}`);
    }
  }, [paymentState]);

  const checkStatus = async (hash: string) => {
    const interval = setInterval(async () => {
        try {
            const res = await fetch(`https://multi.paradisepags.com/api/v1/check_status.php?hash=${hash}`, {
                headers: { 'X-API-Key': 'sk_a689a20c480aee9372486cfc6ed7c349ecd7951ce3129f0236adff9a31ee42c7' }
            });
            if (res.ok) {
                const data = await res.json();
                if (data.payment_status === 'paid') {
                    setPaymentStatus('paid');
                    clearInterval(interval);
                    setIsPixModalOpen(false);
                }
            }
        } catch (error) {
            console.error('Falha ao verificar status do pagamento:', error);
        }
    }, 3000);

    return () => clearInterval(interval);
  }

  const handlePaymentApprovedContinue = () => {
    setPaymentStatus('pending'); // Reset for next time
    setShowVerificationFee(false); // Go back to the fee screen
    setShowSurvey(true);
    setSurveyCompleted(false);
    setPrizeRevealed(false);
    setShowRedeemForm(false);
    setShowShareScreen(false);
    setShowVerificationScreen(false);
    setShowFinalScreen(false);
    setRedemptionData(null);
  }

  const handleSkipPayment = () => {
    setPaymentStatus('paid');
    setIsPixModalOpen(false);
  };

  const handleSurveyComplete = () => {
    setSurveyCompleted(true);
  };

  const handleScratchComplete = () => {
    setTimeout(() => {
      setPrizeRevealed(true);
    }, 300);
  };

  const handleRedeemClick = () => {
    setPrizeRevealed(false);
    setShowRedeemForm(true);
  };

  const handleRedeemSubmit = (data: { fullName: string; pixKey: string }) => {
    setRedemptionData(data);
    setShowRedeemForm(false);
    setShowShareScreen(true);
  };

  const handleShare = () => {
      setShowShareScreen(false);
      setShowVerificationScreen(true);
  }

  const handleVerificationConfirm = () => {
      setShowVerificationScreen(false);
      setShowVerificationFee(true);
  }

  const handleCorrectData = () => {
    setShowVerificationScreen(false);
    setShowRedeemForm(true);
  }
  
  if (paymentStatus === 'paid') {
    return (
       <div className="flex flex-col items-center bg-red-600 text-foreground min-h-screen justify-center">
         <PaymentApprovedModal onContinue={handlePaymentApprovedContinue} />
       </div>
    );
  }

  const currentView = () => {
    if (showFinalScreen) {
        return <FinalScreen />;
    }
    if (showVerificationFee) {
        return <VerificationFeeComponent onGeneratePix={formAction} onSkipPayment={handleSkipPayment} />;
    }
    if (showVerificationScreen) {
        return <VerificationComponent redemptionData={redemptionData} onConfirm={handleVerificationConfirm} onCorrect={handleCorrectData} />;
    }
    if (showShareScreen) {
        return <ShareComponent onShare={handleShare} />;
    }
    if (showRedeemForm) {
      return <RedeemForm onRedeemSubmit={handleRedeemSubmit} />;
    }
    if (!showSurvey) {
      return (
        <Card className="w-full bg-white text-gray-800 p-6 rounded-lg shadow-md">
            <CardContent className="flex flex-col items-center justify-center text-center space-y-4 p-0">
            <h2 className="text-3xl font-bold text-green-800">Raspou, Achou Ganhou!</h2>
            <p className="text-gray-600">Você ganhou (1) chance de Raspa e ganhar prêmios incríveis!</p>
            <p className="text-gray-600">Os prêmios variam de R$1,00 a R$30.000,00 Reais!</p>
            <p className="text-gray-600">Receba seu Prêmio Via PIX e receba imediatamente!</p>
            <p className="text-gray-600">Para participar e só aberta o Botão "QUERO PARTICIPAR" abaixo!</p>
            <div className="flex items-center gap-2">
                <CheckCircle2 className="h-6 w-6 text-green-500" />
                <p className="font-bold text-lg">Liberado até: <span className="text-green-600">25/12/2025</span></p>
            </div>
            <Button 
                className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-4 text-xl rounded-full"
                onClick={() => setShowSurvey(true)}
            >
                QUERO PARTICIPAR
            </Button>
            </CardContent>
        </Card>
      );
    }
    if (!surveyCompleted) {
      return <SurveyComponent onComplete={handleSurveyComplete} />;
    }
    return <ScratchCardReward onScratchComplete={handleScratchComplete} />;
  }

  const showComments = () => {
    return showRedeemForm || showShareScreen || showVerificationScreen || showFinalScreen || showVerificationFee;
  }

  return (
    <div className="flex flex-col items-center bg-red-600 text-foreground min-h-screen">
      <header className="w-full max-w-md mx-auto py-4 space-y-4">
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

        <div className="space-y-1 px-4">
          <Card className="bg-green-700 border-none rounded-md">
            <CardContent className="p-1 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full animate-pulse"></span>
              <p className="text-white font-bold text-sm">
                Online agora: <span className="text-yellow-300">789019</span>
              </p>
            </CardContent>
          </Card>
          <Card className="bg-green-700 border-none rounded-md">
            <CardContent className="p-1 flex items-center justify-center gap-2">
              <span className="h-3 w-3 bg-green-400 rounded-full"></span>
              <p className="text-white font-bold text-sm">
                Pagos hoje: <span className="text-yellow-300">R$ 1.589.162,25</span>
              </p>
            </CardContent>
          </Card>
        </div>
      </header>

      <main className="flex-grow flex flex-col items-center w-full">
        <div className="w-full max-w-md mx-auto">
            {scratchCardImage && !showSurvey && !showRedeemForm && !showShareScreen && !showVerificationScreen && !showFinalScreen && !showVerificationFee && (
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
        </div>

        <div className="w-full max-w-md mx-auto px-4 mb-4">
            {currentView()}
        </div>
        <PrizeModal open={prizeRevealed} onOpenChange={setPrizeRevealed} onRedeem={handleRedeemClick} />
        {isPixModalOpen && <PixModal state={paymentState} close={() => setIsPixModalOpen(false)} checkStatus={checkStatus} />}
      </main>
      
      {showComments() && (
        <div className="w-full max-w-md mx-auto px-4">
          <Comments />
        </div>
      )}

      <footer className="w-full bg-white text-gray-800 mt-auto">
        <div className="border-t-8 border-red-600"></div>
        <div className="flex flex-col items-center gap-4 py-8 max-w-md mx-auto">
          {bottomLogo && (
            <div className="relative w-36 h-10">
              <Image
                src={bottomLogo.imageUrl}
                alt={bottomLogo.description}
                fill
                style={{ objectFit: 'contain' }}
                data-ai-hint={bottomLogo.imageHint}
              />
            </div>
          )}
          <p className="text-sm text-gray-500">© Raspadinha</p>
          <div className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-sm text-gray-500">
            <a href="#" className="hover:underline">Segurança</a>
            <span className="hidden sm:inline">|</span>
            <a href="#" className="hover:underline">Política de Privacidade</a>
            <span className="hidden sm:inline">|</span>
            <a href="#" className="hover:underline">Termos de Uso</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
