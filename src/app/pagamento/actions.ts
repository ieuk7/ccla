"use server";

// Define the shape of the data returned from the ParadisePag API
interface PixData {
    hash: string;
    pix: {
        pix_qr_code: string;
        expiration_date: string;
    };
    amount_paid: number;
}

export type State = {
    success: boolean;
    message?: string | null;
    pixData?: PixData | null;
};

// Gerador de dados aleatórios
const cpfs = ['42879052882', '07435993492', '93509642791', '73269352468', '35583648805', '59535423720', '77949412453', '13478710634', '09669560950', '03270618638'];
const firstNames = ['João', 'Marcos', 'Pedro', 'Lucas', 'Mateus', 'Gabriel', 'Daniel', 'Bruno', 'Maria', 'Ana', 'Juliana', 'Camila', 'Beatriz', 'Larissa', 'Sofia', 'Laura'];
const lastNames = ['Silva', 'Santos', 'Oliveira', 'Souza', 'Rodrigues', 'Ferreira', 'Alves', 'Pereira', 'Lima', 'Gomes', 'Costa', 'Ribeiro', 'Martins', 'Carvalho'];
const emailProviders = ['gmail.com', 'hotmail.com', 'outlook.com', 'yahoo.com.br', 'uol.com.br', 'terra.com.br'];

function generateRandomUserData() {
    const randomFirstName = firstNames[Math.floor(Math.random() * firstNames.length)];
    const randomLastName = lastNames[Math.floor(Math.random() * lastNames.length)];
    const name = `${randomFirstName} ${randomLastName}`;

    const emailUser = `${randomFirstName.toLowerCase()}.${randomLastName.toLowerCase()}${Math.floor(Math.random() * 999)}`;
    const email = `${emailUser}@${emailProviders[Math.floor(Math.random() * emailProviders.length)]}`;
    
    const cpf = cpfs[Math.floor(Math.random() * cpfs.length)];

    return { name, email, cpf };
}


export async function generatePixAction(prevState: State, formData: FormData): Promise<State> {
  
  const { name, email, cpf } = generateRandomUserData();
  
  const payload = {
      amount: 3000, // R$ 30,00 in cents
      description: "Taxa de Verificação Beta Reader",
      productHash: "prod_d91a61115c52766b",
      customer: {
        name,
        email,
        document: cpf,
        phone: '11999999999' // Placeholder phone
      },
      address: {
        "street": "Rua do Produto Digital",
        "number": "0",
        "neighborhood": "Internet",
        "city": "Brasil",
        "state": "BR",
        "zipcode": "00000000"
      },
  };

  try {
    const response = await fetch('https://multi.paradisepags.com/api/v1/transaction.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'X-API-Key': 'sk_a689a20c480aee9372486cfc6ed7c349ecd7951ce3129f0236adff9a31ee42c7'
        },
        body: JSON.stringify(payload)
    });

    const result = await response.json();

    if (!response.ok) {
        console.error('API Error Response:', result);
        const errorMessage = result?.message || result?.error || 'Ocorreu um erro desconhecido na API.';
        return { success: false, message: `Falha ao gerar PIX: ${errorMessage}` };
    }

    const transaction = result.transaction || result;

    const pixData: PixData = {
        hash: transaction.id,
        pix: {
            pix_qr_code: transaction.qr_code,
            expiration_date: transaction.expires_at,
        },
        amount_paid: transaction.amount,
    };
    
    return { success: true, pixData: pixData };

  } catch (error) {
    console.error("Network or parsing error", error);
    return { success: false, message: 'Não foi possível conectar ao serviço de pagamento. Verifique sua conexão e tente novamente.' };
  }
}