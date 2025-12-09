
import React from 'react';
// FIX: Import the missing 'Service' type.
import { Province, Municipality, ATM, ATMStatus, PricingPlan, FaqItem, User, Transaction, TransactionType, Service, InvestmentRecommendation, Portfolio } from './types';

// Icons
export const Kz5000Icon: React.FC = () => (
    <div className="flex items-center justify-center w-16 h-8 text-sm font-bold text-white bg-red-800 border-2 border-red-900 rounded-md shadow-md">
        5000
    </div>
);
export const Kz2000Icon: React.FC = () => (
    <div className="flex items-center justify-center w-16 h-8 text-sm font-bold text-white bg-blue-800 border-2 border-blue-900 rounded-md shadow-md">
        2000
    </div>
);
export const Kz1000Icon: React.FC = () => (
    <div className="flex items-center justify-center w-16 h-8 text-sm font-bold text-white bg-orange-800 border-2 border-orange-900 rounded-md shadow-md">
        1000
    </div>
);
export const Kz500Icon: React.FC = () => (
    <div className="flex items-center justify-center w-16 h-8 text-sm font-bold text-white bg-yellow-700 border-2 border-yellow-800 rounded-md shadow-md">
        500
    </div>
);

export const CheckCircleIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-6 w-6 text-luweya-green"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
);

export const ReceiptIcon: React.FC<{className?: string}> = ({className}) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className || "h-4 w-4 text-luweya-gray-600"} fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
);

// FIX: Added icon components for the services.
const DstvIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
);

const EndeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
);

const UnitelIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const MovicelIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
    </svg>
);

const BettingIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 15.536c-1.171 1.952-3.07 1.952-4.242 0-1.172-1.953-1.172-5.119 0-7.072 1.171-1.952 3.07-1.952 4.242 0 1.172 1.953 1.172 5.119 0 7.072zM12 12l-2 2 2 2 2-2-2-2z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
    </svg>
);

// Mock Data
export const MOCK_USER: User = {
    id: '1',
    nome: 'Marcelino Daniel',
    email: 'm.daniel@email.com',
    telefone: '+244 9XX XXX XXX',
    fotoUrl: 'https://picsum.photos/id/237/200/200',
    role: 'user',
    wallet: {
        balance: 1500.00,
        personalReference: 'LUW-MD-1',
        appId: 'APP-12345-67890'
    },
    investmentProfile: {
        riskProfile: 'Moderado',
        goals: ['Crescimento de Capital', 'Renda Passiva'],
        monthlyIncomeKz: 500000,
    }
};

export const MOCK_ADMIN_USER: User = {
    id: 'admin-001',
    nome: 'Admin Luweya',
    email: 'admin@luweya.co.ao',
    telefone: '+244 900 000 000',
    fotoUrl: 'https://picsum.photos/seed/admin/200/200',
    role: 'admin',
};

export const MOCK_TRANSACTIONS: Transaction[] = [
    { id: 't1', date: '2024-07-28', description: 'Subscrição Plano Semestral', type: TransactionType.SUBSCRIPTION, amount: -2500.00 },
    { id: 't2', date: '2024-07-27', description: 'Depósito via Multicaixa Express', type: TransactionType.DEPOSIT, amount: 5000.00 },
    { id: 't3', date: '2024-07-25', description: 'Recarga DStv', type: TransactionType.SERVICE_PAYMENT, amount: -1000.00 },
    { id: 't4', date: '2024-07-24', description: 'Depósito via Referência', type: TransactionType.DEPOSIT, amount: 1000.00 },
];

export interface MockPayment {
    id: string;
    userName: string;
    plan: string;
    amount: number;
    date: string;
    reference: string;
}

export const MOCK_PAYMENTS: MockPayment[] = [
    { id: 'p1', userName: 'Ana Silva', plan: 'Anual', amount: 5000, date: '2024-07-28', reference: 'REF123' },
    { id: 'p2', userName: 'João Costa', plan: 'Semestral', amount: 2500, date: '2024-07-28', reference: 'REF456' },
    { id: 'p3', userName: 'Maria Santos', plan: 'Anual', amount: 5000, date: '2024-07-27', reference: 'REF789' },
];

// FIX: Added missing SERVICES constant for use in ServicesPage.
export const SERVICES: Service[] = [
    { name: 'DStv', category: 'Pagamentos', icon: <DstvIcon /> },
    { name: 'ENDE', category: 'Pagamentos', icon: <EndeIcon /> },
    { name: 'Unitel', category: 'Recargas', icon: <UnitelIcon /> },
    { name: 'Movicel', category: 'Recargas', icon: <MovicelIcon /> },
    { name: 'Apostas Online', category: 'Apostas', icon: <BettingIcon /> },
];

export const PROVINCES: Province[] = [
    { id: 1, nome: 'Bengo' },
    { id: 2, nome: 'Benguela' },
    { id: 3, nome: 'Bié' },
    { id: 4, nome: 'Cabinda' },
    { id: 5, nome: 'Cuando Cubango' },
    { id: 6, nome: 'Cuanza Norte' },
    { id: 7, nome: 'Cuanza Sul' },
    { id: 8, nome: 'Cunene' },
    { id: 9, nome: 'Huambo' },
    { id: 10, nome: 'Huíla' },
    { id: 11, nome: 'Luanda' },
    { id: 12, nome: 'Lunda Norte' },
    { id: 13, nome: 'Lunda Sul' },
    { id: 14, nome: 'Malanje' },
    { id: 15, nome: 'Moxico' },
    { id: 16, nome: 'Namibe' },
    { id: 17, nome: 'Uíge' },
    { id: 18, nome: 'Zaire' },
];

export const MUNICIPALITIES: Record<string, Municipality[]> = {
    Luanda: [
        { id: 1, nome: 'Belas' },
        { id: 2, nome: 'Cacuaco' },
        { id: 3, nome: 'Cazenga' },
        { id: 4, nome: 'Ícolo e Bengo' },
        { id: 5, nome: 'Luanda' },
        { id: 6, nome: 'Quiçama' },
        { id: 7, nome: 'Talatona' },
        { id: 8, nome: 'Viana' },
    ],
    Benguela: [
        {id: 9, nome: 'Benguela'},
        {id: 10, nome: 'Lobito'},
        {id: 11, nome: 'Baía Farta'},
    ]
};

export const ATMS: ATM[] = [
    { id: 1, banco: 'BAI', logoUrl: 'https://picsum.photos/seed/bai/40/40', provincia: 'Luanda', municipio: 'Talatona', endereco: 'Av. 21 de Janeiro, Shopping Talatona', openingHours: '08:00 - 22:00', hasReceipt: true, distancia: 0.5, status: ATMStatus.ComDinheiro, notas: { kz5000: true, kz2000: true, kz1000: false, kz500: true }, lastUpdate: 'Há 5 minutos' },
    { id: 2, banco: 'BFA', logoUrl: 'https://picsum.photos/seed/bfa/40/40', provincia: 'Luanda', municipio: 'Luanda', endereco: 'Rua da Missão, Edifício BFA', openingHours: '24h', hasReceipt: false, distancia: 1.2, status: ATMStatus.ComDinheiro, notas: { kz5000: false, kz2000: true, kz1000: true, kz500: false }, lastUpdate: 'Há 15 minutos' },
    { id: 3, banco: 'BIC', logoUrl: 'https://picsum.photos/seed/bic/40/40', provincia: 'Luanda', municipio: 'Talatona', endereco: 'Belas Shopping, Loja 34', openingHours: '09:00 - 21:00', hasReceipt: true, distancia: 2.1, status: ATMStatus.SemDinheiro, notas: { kz5000: false, kz2000: false, kz1000: false, kz500: false }, lastUpdate: 'Há 1 hora' },
    { id: 4, banco: 'Standard Bank', logoUrl: 'https://picsum.photos/seed/sb/40/40', provincia: 'Benguela', municipio: 'Lobito', endereco: 'Restinga, em frente ao Hotel', openingHours: '24h', hasReceipt: true, distancia: 3.5, status: ATMStatus.ComDinheiro, notas: { kz5000: true, kz2000: false, kz1000: true, kz500: true }, lastUpdate: 'Há 22 minutos' },
    { id: 5, banco: 'BAI', logoUrl: 'https://picsum.photos/seed/bai/40/40', provincia: 'Luanda', municipio: 'Viana', endereco: 'Ginga Shopping, Entrada Principal', openingHours: '08:00 - 20:00', hasReceipt: false, distancia: 5.0, status: ATMStatus.Manutencao, notas: { kz5000: false, kz2000: false, kz1000: false, kz500: false }, lastUpdate: 'Há 3 horas' },
];

export const PRICING_PLANS: PricingPlan[] = [
    { title: 'Teste Grátis', price: '0', period: '/ 7 dias', features: ['Acesso a todas funcionalidades', 'Localização de ATMs', 'Notificações limitadas'], isFeatured: false },
    { title: 'Semestral', price: '1500', period: 'Kz / 6 meses', features: ['Acesso a todas funcionalidades', 'Notificações ilimitadas', 'Suporte prioritário', 'Sem anúncios'], isFeatured: true },
    { title: 'Anual', price: '3000', period: 'Kz / ano', features: ['Tudo do plano Semestral', 'Acesso por um ano inteiro', 'Acesso antecipado a novidades'], isFeatured: false },
];

export const FAQ_DATA: FaqItem[] = [
    { question: "O que é o Luweya?", answer: "Luweya é uma aplicação que ajuda a encontrar caixas automáticos (ATMs) com dinheiro disponível em Angola, informando também quais notas estão disponíveis." },
    { question: "Como a informação dos ATMs é atualizada?", answer: "A informação é atualizada através de um sistema colaborativo, onde os próprios usuários reportam o estado dos ATMs que utilizam, combinado com dados de parceiros." },
    { question: "O aplicativo é gratuito?", answer: "Oferecemos um período de teste gratuito de 7 dias. Após isso, pode escolher um dos nossos planos de subscrição acessíveis para continuar a usar o serviço sem limitações." },
    { question: "Quais são os métodos de pagamento?", answer: "Aceitamos pagamentos por referência ou transferência bancária. A ativação é feita após a confirmação do pagamento." },
];

// --- Investment Mock Data ---
export const MOCK_RECOMMENDATIONS: InvestmentRecommendation[] = [
    {
        id: 'rec1',
        name: 'Apple Inc.',
        symbol: 'AAPL',
        type: 'Ação',
        sector: 'Tecnologia',
        score: 85,
        justification: 'Líder de mercado com forte ecossistema de produtos e serviços, fluxo de caixa robusto e inovação contínua. Ideal para crescimento de capital a longo prazo.',
        riskAlert: 'Exposição a riscos regulatórios e concorrência no setor de tecnologia. A avaliação pode ser considerada alta.',
        marketData: { price: 195.12, currency: 'USD', changePercent24h: 1.25 }
    },
    {
        id: 'rec2',
        name: 'Vanguard S&P 500 ETF',
        symbol: 'VOO',
        type: 'ETF',
        sector: 'Diversificado',
        score: 92,
        justification: 'Oferece exposição diversificada às 500 maiores empresas dos EUA com uma taxa de despesa muito baixa. Excelente para construir a base de uma carteira.',
        riskAlert: 'O desempenho está atrelado ao mercado de ações dos EUA. Sujeito a flutuações de mercado e risco sistémico.',
        marketData: { price: 412.75, currency: 'USD', changePercent24h: 0.88 }
    },
    {
        id: 'rec3',
        name: 'Microsoft Corp.',
        symbol: 'MSFT',
        type: 'Ação',
        sector: 'Tecnologia',
        score: 88,
        justification: 'Forte crescimento em computação em nuvem (Azure) e software empresarial. Sólidos dividendos e recompra de ações.',
        riskAlert: 'Alta concorrência no setor de nuvem. Mudanças na regulamentação de grandes empresas de tecnologia podem impactar o crescimento.',
        marketData: { price: 340.54, currency: 'USD', changePercent24h: -0.50 }
    }
];

export const MOCK_PORTFOLIOS: Portfolio[] = [
    {
        name: 'Conservador',
        description: 'Foco em preservação de capital com baixo risco. Ideal para quem prioriza segurança.',
        assets: [
            { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', allocation: 60 },
            { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', allocation: 30 },
            { symbol: 'GLD', name: 'SPDR Gold Shares', allocation: 10 }
        ]
    },
    {
        name: 'Moderado',
        description: 'Equilíbrio entre crescimento e segurança. Adequado para investidores com horizonte de médio a longo prazo.',
        assets: [
            { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', allocation: 50 },
            { symbol: 'VXUS', name: 'Vanguard Total International Stock ETF', allocation: 20 },
            { symbol: 'BND', name: 'Vanguard Total Bond Market ETF', allocation: 30 }
        ]
    },
    {
        name: 'Agressivo',
        description: 'Busca maximizar o crescimento do capital, aceitando maior volatilidade. Para investidores com longo horizonte de tempo.',
        assets: [
            { symbol: 'VOO', name: 'Vanguard S&P 500 ETF', allocation: 60 },
            { symbol: 'QQQ', name: 'Invesco QQQ Trust (Nasdaq-100)', allocation: 25 },
            { symbol: 'VXUS', name: 'Vanguard Total International Stock ETF', allocation: 15 }
        ]
    }
];
// --- End Investment Mock Data ---