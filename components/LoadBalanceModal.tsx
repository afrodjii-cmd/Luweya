
import React, { useState } from 'react';
import { PaymentMethod, DepositConfirmation } from '../types';

interface LoadBalanceModalProps {
    onClose: () => void;
    onConfirm: (data: Omit<DepositConfirmation, 'id' | 'status' | 'date'>) => void;
}

const LoadBalanceModal: React.FC<LoadBalanceModalProps> = ({ onClose, onConfirm }) => {
    const [amount, setAmount] = useState('');
    const [reference, setReference] = useState('');
    const [method, setMethod] = useState<PaymentMethod>('Transferência Bancária');
    
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate network delay
        setTimeout(() => {
            onConfirm({
                amount: parseFloat(amount),
                reference: reference,
                method: method
            });
            setIsSubmitting(false);
            setIsSubmitted(true);
        }, 1500);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-lg shadow-2xl p-6 sm:p-8 w-full max-w-lg relative">
                <button onClick={onClose} className="absolute top-4 right-4 text-luweya-gray-500 hover:text-luweya-black">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
                
                {isSubmitted ? (
                    <div className="text-center py-8">
                         <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-6">
                            <svg className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                            </svg>
                        </div>
                         <h3 className="text-2xl font-bold text-luweya-green mb-2">Comprovativo Enviado!</h3>
                        <p className="text-luweya-gray-600 mb-6">O seu comprovativo foi enviado para análise. O saldo será atualizado assim que o administrador confirmar a transação.</p>
                        <button onClick={onClose} className="bg-luweya-yellow text-luweya-black font-bold py-2 px-6 rounded-md shadow-lg hover:bg-luweya-yellow/90">Fechar</button>
                    </div>
                ) : (
                    <>
                        <h2 className="text-2xl font-bold text-luweya-black mb-4">Carregar Saldo</h2>
                        <p className="text-sm text-luweya-gray-600 mb-6">
                            Faça o depósito e envie o comprovativo para creditarmos a sua carteira Luweya.
                        </p>

                        <div className="mb-6 p-4 bg-luweya-gray-100 rounded border space-y-2">
                            <div><p className="text-sm font-semibold">IBAN:</p><p className="font-mono text-luweya-red">AO06.0000.0000.0000.0000.0</p></div>
                            <div><p className="text-sm font-semibold">Conta:</p><p className="font-mono text-luweya-red">Luweya Tech Lda.</p></div>
                        </div>
                        
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label htmlFor="method" className="block text-sm font-medium text-luweya-gray-700">Método de Pagamento</label>
                                <select 
                                    id="method" 
                                    value={method} 
                                    onChange={(e) => setMethod(e.target.value as PaymentMethod)}
                                    className="mt-1 w-full px-3 py-2 border border-luweya-gray-300 rounded-md focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow"
                                >
                                    <option value="Transferência Bancária">Transferência Bancária</option>
                                    <option value="Multicaixa Express">Multicaixa Express</option>
                                    <option value="Depósito Direto">Depósito Direto (Balcão/ATM)</option>
                                    <option value="Outro">Outro</option>
                                </select>
                            </div>

                            <div>
                                <label htmlFor="amount" className="block text-sm font-medium text-luweya-gray-700">Valor Depositado (Kz)</label>
                                <input 
                                    type="number" 
                                    id="amount" 
                                    value={amount} 
                                    onChange={e => setAmount(e.target.value)} 
                                    required 
                                    min="1"
                                    placeholder="Ex: 5000"
                                    className="mt-1 w-full px-3 py-2 border border-luweya-gray-300 rounded-md focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" 
                                />
                            </div>

                            <div>
                                <label htmlFor="reference" className="block text-sm font-medium text-luweya-gray-700">Referência do Comprovativo</label>
                                <input 
                                    type="text" 
                                    id="reference" 
                                    value={reference} 
                                    onChange={e => setReference(e.target.value)} 
                                    required 
                                    placeholder="Ex: REF123456789"
                                    className="mt-1 w-full px-3 py-2 border border-luweya-gray-300 rounded-md focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" 
                                />
                                <p className="text-xs text-luweya-gray-500 mt-1">Insira o número de transação ou ID do talão.</p>
                            </div>

                             <button type="submit" disabled={isSubmitting} className="w-full bg-luweya-yellow text-luweya-black font-bold py-3 rounded-md shadow-lg disabled:bg-gray-400 hover:bg-luweya-yellow/90 transition-colors">
                                {isSubmitting ? 'A Enviar...' : 'Enviar Comprovativo'}
                            </button>
                        </form>
                    </>
                )}
            </div>
        </div>
    );
};

export default LoadBalanceModal;
