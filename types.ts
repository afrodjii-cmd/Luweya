
import React from 'react';

export interface Banknotes {
    kz5000: boolean;
    kz2000: boolean;
    kz1000: boolean;
    kz500: boolean;
}

export enum ATMStatus {
    ComDinheiro = "Com Dinheiro",
    SemDinheiro = "Sem Dinheiro",
    Manutencao = "Em Manutenção"
}

export interface ATM {
    id: number;
    banco: string;
    logoUrl: string;
    provincia: string;
    municipio: string;
    endereco: string;
    openingHours: string;
    hasReceipt: boolean; // New field
    distancia: number; // in km
    status: ATMStatus;
    notas: Banknotes;
    lastUpdate: string;
}

export interface Wallet {
    balance: number; // in Kz
    personalReference: string;
    appId: string;
}

export enum TransactionType {
    DEPOSIT = "Depósito",
    SUBSCRIPTION = "Subscrição",
    SERVICE_PAYMENT = "Pagamento de Serviço"
}

export interface Transaction {
    id: string;
    date: string;
    description: string;
    type: TransactionType;
    amount: number; // positive for deposit, negative for payment
}

// --- Deposit Confirmation Types ---
export type PaymentMethod = 'Transferência Bancária' | 'Multicaixa Express' | 'Depósito Direto' | 'Outro';

export interface DepositConfirmation {
    id: string;
    amount: number;
    reference: string;
    method: PaymentMethod;
    date: string;
    status: 'Pendente' | 'Aprovado' | 'Rejeitado';
}
// --- End Deposit Confirmation Types ---

// --- Investment Types ---
export type RiskProfile = 'Conservador' | 'Moderado' | 'Agressivo';
export type InvestmentGoal = 'Crescimento de Capital' | 'Renda Passiva' | 'Preservação de Capital';

export interface InvestmentProfile {
    riskProfile: RiskProfile;
    goals: InvestmentGoal[];
    monthlyIncomeKz: number;
}

export interface InvestmentRecommendation {
    id: string;
    name: string;
    symbol: string;
    type: 'Ação' | 'ETF';
    sector: string;
    score: number; // 0-100
    justification: string;
    riskAlert: string;
    marketData: {
        price: number;
        currency: 'USD';
        changePercent24h: number;
    };
}

export interface Portfolio {
    name: RiskProfile;
    description: string;
    assets: {
        symbol: string;
        name: string;
        allocation: number; // percentage
    }[];
}
// --- End Investment Types ---

// --- Chat Types ---
export interface ChatMessage {
    id: string;
    text: string;
    sender: 'user' | 'ai';
    timestamp: string;
}
// --- End Chat Types ---

export interface User {
    id: string;
    nome: string;
    email: string;
    telefone: string;
    fotoUrl: string;
    role: 'user' | 'admin';
    wallet?: Wallet; // Wallet is optional, might not exist for admin
    investmentProfile?: InvestmentProfile;
}

export interface PricingPlan {
    title: string;
    price: string;
    period: string;
    features: string[];
    isFeatured: boolean;
}

export interface FaqItem {
    question: string;
    answer: string;
}

export interface Province {
    id: number;
    nome: string;
}

export interface Municipality {
    id: number;
    nome: string;
}

export interface Service {
    name: string;
    category: 'Pagamentos' | 'Recargas' | 'Apostas';
    icon: React.ReactNode;
}