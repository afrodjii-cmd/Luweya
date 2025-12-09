
import React, { useState } from 'react';
import { PRICING_PLANS } from '../constants';
import { CheckCircleIcon } from '../constants';
import CheckoutForm from '../components/CheckoutForm';
import { PricingPlan } from '../types';

interface PricingCardProps {
    plan: PricingPlan;
    onSelectPlan: () => void;
}

const PricingCard: React.FC<PricingCardProps> = ({ plan, onSelectPlan }) => {
    return (
        <div className={`border rounded-xl p-8 flex flex-col ${plan.isFeatured ? 'border-luweya-yellow bg-white shadow-2xl relative' : 'border-luweya-gray-200 bg-white'}`}>
            {plan.isFeatured && <div className="absolute top-0 -translate-y-1/2 left-1/2 -translate-x-1/2 bg-luweya-yellow text-luweya-black text-xs font-bold px-3 py-1 rounded-full">POPULAR</div>}
            <h3 className="text-2xl font-bold text-center">{plan.title}</h3>
            <div className="text-center my-6">
                <span className="text-5xl font-extrabold">{plan.price}</span>
                <span className="text-luweya-gray-500">{plan.period}</span>
            </div>
            <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map(feature => (
                    <li key={feature} className="flex items-start">
                        <CheckCircleIcon className="h-6 w-6 text-luweya-green mr-3 flex-shrink-0" />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
            <button 
                onClick={onSelectPlan}
                className={`w-full py-3 font-bold rounded-lg ${plan.isFeatured ? 'bg-luweya-yellow text-luweya-black hover:bg-luweya-yellow/90' : 'bg-luweya-black text-white hover:bg-luweya-black/80'}`}
            >
                {plan.title === 'Teste Grátis' ? 'Começar Teste' : 'Escolher Plano'}
            </button>
        </div>
    );
};

const PricingPage: React.FC = () => {
    const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);

    const handleSelectPlan = (plan: PricingPlan) => {
        if(plan.title === 'Teste Grátis') {
            alert('A sua conta de teste de 7 dias foi ativada!');
            // Here you would redirect or update user state
        } else {
            setSelectedPlan(plan);
        }
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Planos e Preços</h1>
                <p className="text-lg text-luweya-gray-600 max-w-2xl mx-auto">Escolha o plano que melhor se adapta a si. Cancele a qualquer momento.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                {PRICING_PLANS.map(plan => (
                    <PricingCard key={plan.title} plan={plan} onSelectPlan={() => handleSelectPlan(plan)} />
                ))}
            </div>

            {selectedPlan && (
                <div className="mt-16 max-w-2xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-8">Finalizar Subscrição</h2>
                    <CheckoutForm planTitle={selectedPlan.title} planPrice={selectedPlan.price} />
                </div>
            )}
        </div>
    );
};

export default PricingPage;
