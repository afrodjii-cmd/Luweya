import React from 'react';
import { InvestmentRecommendation } from '../types';

interface InvestmentCardProps {
    recommendation: InvestmentRecommendation;
}

const InvestmentCard: React.FC<InvestmentCardProps> = ({ recommendation }) => {
    const scoreColor = recommendation.score >= 80 ? 'text-green-500' : recommendation.score >= 60 ? 'text-yellow-500' : 'text-red-500';
    const changeColor = recommendation.marketData.changePercent24h >= 0 ? 'text-green-500' : 'text-red-500';

    return (
        <div className="bg-white rounded-xl shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition-shadow duration-300">
            <div>
                <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="text-xl font-bold text-luweya-black">{recommendation.name}</h3>
                        <p className="text-sm text-luweya-gray-500 font-mono">{recommendation.symbol} - {recommendation.sector}</p>
                    </div>
                    <div className={`text-3xl font-extrabold ${scoreColor}`}>
                        {recommendation.score}
                        <span className="text-sm">/100</span>
                    </div>
                </div>
                <div className="mb-4">
                    <p className="font-semibold text-sm mb-1">Porquê esta recomendação?</p>
                    <p className="text-luweya-gray-700 text-sm leading-relaxed">{recommendation.justification}</p>
                </div>
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 mb-4">
                    <p className="font-semibold text-sm text-yellow-800">Alerta de Risco</p>
                    <p className="text-yellow-700 text-sm">{recommendation.riskAlert}</p>
                </div>
            </div>
            <div className="border-t pt-4 flex justify-between items-center">
                <div>
                    <p className="text-sm text-luweya-gray-500">Preço Atual</p>
                    <p className="text-xl font-bold">{recommendation.marketData.price.toFixed(2)} <span className="text-sm font-normal">{recommendation.marketData.currency}</span></p>
                </div>
                <div className="text-right">
                    <p className="text-sm text-luweya-gray-500">Variação (24h)</p>
                    <p className={`text-lg font-bold ${changeColor}`}>{recommendation.marketData.changePercent24h.toFixed(2)}%</p>
                </div>
            </div>
        </div>
    );
};

export default InvestmentCard;
