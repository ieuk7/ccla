'use client';

import { Suspense, useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useActionState } from 'react';
import QRCode from 'qrcode';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Wallet, CheckCircle2, Lock, Loader2, Clock } from 'lucide-react';
import { generatePixAction, type State } from './actions';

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
                <CheckCircle2 className="h-16 w-16 text-green-500 mx-auto mb-4" />
                <h2 className="text-2xl font-bold text-gray-800">Pagamento Recebido!</h2>
                <p className="text-gray-500 mt-2 mb-6">
                    Sua conta está em processo de verificação. Seu prêmio será enviado em até 24 horas. Agradecemos a sua paciência.
                </p>
                <Button onClick={onContinue} className="w-full bg-red-600 hover:bg-red-700">
                    Entendi, Voltar ao Início
                </Button>
            </div>
        </div>
    )
}

function ConfirmationContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [state, formAction] = useActionState(generatePixAction, { success: false });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [paymentStatus, setPaymentStatus] = useState<'pending' | 'paid'>('pending');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const balance = parseFloat(searchParams.get('balance') || '500');

  useEffect(() => {
    if (state.success) {
      setIsModalOpen(true);
      setIsSubmitting(false);
    }
    if (!state.success && state.message) {
      alert(`Erro: ${state.message}`);
      setIsSubmitting(false);
    }
  }, [state]);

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
                    setIsModalOpen(false);
                }
            }
        } catch (error) {
            console.error('Falha ao verificar status do pagamento:', error);
        }
    }, 3000);

    return () => clearInterval(interval);
  }

  const benefits = [
      "Saques ilimitados sem taxas adicionais",
      "Conta verificada e segura",
      "Processamento rápido de pagamentos",
      "Taxa única - pague apenas uma vez"
  ];
  
  const handleFormSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const formData = new FormData(event.currentTarget);
    formAction(formData);
  };

  const handlePaymentApprovedContinue = () => {
    router.push('/');
  }

  if (paymentStatus === 'paid') {
    return <PaymentApprovedModal onContinue={handlePaymentApprovedContinue} />;
  }

  return (
    <>
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center py-12 px-4">
      <div className="w-full max-w-md space-y-6">
        
        <Card>
            <CardContent className="p-6 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 mb-4">
                    <Shield className="h-6 w-6 text-white" />
                </div>
                <h1 className="text-xl font-bold">Confirmação de Identidade</h1>
                <p className="text-gray-500 text-sm">Para garantir segurança nos pagamentos, precisamos verificar sua identidade bancária.</p>
            </CardContent>
        </Card>

        <Card>
            <CardContent className="p-6 text-center">
                 <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-100 mb-4">
                    <Wallet className="h-6 w-6 text-red-600" />
                </div>
                <h2 className="text-lg font-semibold">Taxa única de Verificação</h2>
                <p className="text-4xl font-bold text-red-600 my-2">R$ 30,00</p>
                <p className="text-sm font-medium text-gray-500 mb-4">Essa taxa será integralmente reembolsada após a verificação.</p>
                <p className="text-xs text-gray-500 text-left p-4 bg-gray-50 rounded-lg border">
                    Para garantir que os pagamentos sejam enviados a pessoas reais e preservar a segurança bancária da sua conta, solicitamos uma taxa única de verificação. Após a confirmação do pagamento, seus ganhos serão liberados para saque imediato via Pix. Importante: a conta bancária utilizada para realizar o pagamento será a mesma destinada ao recebimento dos valores. OBS: a taxa será reembolsada inteiramente ao fim da verificação.
                </p>
            </CardContent>
        </Card>

        <form onSubmit={handleFormSubmit}>
             <Card>
                <CardHeader>
                    <CardTitle className="text-base">Resumo do Saque</CardTitle>
                </CardHeader>
                <CardContent className="text-sm">
                    <div className="flex justify-between items-center py-2">
                        <span className="text-gray-500">Saldo Atual:</span>
                        <span className="font-bold text-green-600">R$ {balance.toFixed(2).replace('.', ',')}</span>
                    </div>
                </CardContent>
            </Card>
            
            <Card className="mt-6">
                 <CardHeader>
                    <CardTitle className="text-base">Benefícios da Verificação</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {benefits.map((benefit, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                            <CheckCircle2 className="h-4 w-4 text-green-500" />
                            <span>{benefit}</span>
                        </div>
                    ))}
                </CardContent>
            </Card>

            <Button size="lg" type="submit" className="w-full bg-gray-800 text-white hover:bg-gray-900 h-12 text-base mt-6" disabled={isSubmitting}>
                 {isSubmitting ? (
                    <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                 ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mr-2"><path d="M12 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M6 4h2"/><path d="M14 2v4h4"/><path d="M6 14h2"/><path d="M6 18h2"/><path d="m14 14-4 4"/><path d="m10 14 4 4"/></svg>
                 )}
                {isSubmitting ? 'Gerando...' : 'Gerar PIX - R$ 30,00'}
            </Button>
        </form>
        
        <div className="flex items-start gap-2 text-xs text-gray-500 pt-6">
            <Lock className="h-4 w-4 flex-shrink-0 mt-0.5" />
            <p>Seus dados são protegidos e o pagamento é processado de forma segura. Esta taxa é cobrada apenas uma vez e garante a autenticidade da sua conta.</p>
        </div>

      </div>
    </div>
    {isModalOpen && state.success && <PixModal state={state} close={() => setIsModalOpen(false)} checkStatus={checkStatus} />}
    </>
  );
}

export default function WithdrawConfirmationPage() {
    return (
        <Suspense fallback={<div className="flex h-screen items-center justify-center">Carregando...</div>}>
            <ConfirmationContent />
        </Suspense>
    )
}