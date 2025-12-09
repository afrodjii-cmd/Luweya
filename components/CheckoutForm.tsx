
import React, { useState } from 'react';

interface CheckoutFormProps {
    planTitle: string;
    planPrice: string;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ planTitle, planPrice }) => {
    const [iban, setIban] = useState('');
    const [reference, setReference] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            console.log({ iban, reference, plan: planTitle });
        }, 1500);
    };

    if (isSubmitted) {
        return (
            <div className="text-center p-8 bg-green-50 rounded-lg">
                <h3 className="text-2xl font-bold text-luweya-green mb-2">Pagamento Submetido!</h3>
                <p>O seu plano <span className="font-bold">{planTitle}</span> será ativado assim que confirmarmos a transação. Obrigado por se juntar ao Luweya!</p>
            </div>
        );
    }

    return (
        <div className="p-6 bg-luweya-gray-100 rounded-lg shadow-inner">
            <h3 className="text-xl font-bold mb-4">Pagamento para {planTitle} - {planPrice} Kz</h3>
            <p className="text-sm text-luweya-gray-600 mb-4">
                Por favor, faça a transferência para o IBAN abaixo e insira a referência de 6 dígitos do seu comprovativo para confirmar a subscrição.
            </p>
            <div className="mb-4 p-3 bg-white rounded border">
                <p className="text-sm font-semibold">IBAN para transferência:</p>
                <p className="font-mono text-luweya-red">AO06.XXXX.XXXX.XXXX.XXXX.XXXX.X</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label htmlFor="iban" className="block text-sm font-medium text-luweya-gray-700 mb-1">Seu IBAN (Opcional)</label>
                    <input
                        type="text"
                        id="iban"
                        value={iban}
                        onChange={(e) => setIban(e.target.value)}
                        placeholder="AO06..."
                        className="w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:ring-luweya-yellow focus:border-luweya-yellow"
                    />
                </div>
                <div className="mb-6">
                    <label htmlFor="reference" className="block text-sm font-medium text-luweya-gray-700 mb-1">Referência de 6 dígitos</label>
                    <input
                        type="text"
                        id="reference"
                        value={reference}
                        onChange={(e) => setReference(e.target.value)}
                        maxLength={6}
                        placeholder="123456"
                        required
                        className="w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:ring-luweya-yellow focus:border-luweya-yellow"
                    />
                </div>
                <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-luweya-yellow text-luweya-black font-bold py-3 px-4 rounded-md shadow-lg hover:bg-luweya-yellow/90 disabled:bg-luweya-gray-400 transition-colors"
                >
                    {isSubmitting ? 'A confirmar...' : 'Confirmar Pagamento'}
                </button>
            </form>
        </div>
    );
};

export default CheckoutForm;
