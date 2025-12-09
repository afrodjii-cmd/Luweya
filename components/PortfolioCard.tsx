import React from 'react';
import { Portfolio } from '../types';

interface PortfolioCardProps {
    portfolio: Portfolio;
    isHighlighted: boolean;
}

const PortfolioCard: React.FC<PortfolioCardProps> = ({ portfolio, isHighlighted }) => {
    return (
        <div className={`rounded-xl p-6 flex flex-col border ${isHighlighted ? 'bg-white shadow-2xl border-luweya-yellow ring-4 ring-luweya-yellow/30' : 'bg-white shadow-lg border-transparent'}`}>
            <h3 className="text-2xl font-bold text-center text-luweya-black">{portfolio.name}</h3>
            <p className="text-center text-sm text-luweya-gray-600 mt-2 mb-6 flex-grow">{portfolio.description}</p>
            
            <div className="space-y-3">
                 <h4 className="font-semibold text-sm border-b pb-2">Composição da Carteira:</h4>
                {portfolio.assets.map(asset => (
                    <div key={asset.symbol} className="flex justify-between items-center text-sm">
                        <span className="text-luweya-gray-800">{asset.name} ({asset.symbol})</span>
                        <span className="font-bold text-luweya-black">{asset.allocation}%</span>
                    </div>
                ))}
            </div>
            
            {isHighlighted && (
                <div className="mt-6 text-center bg-luweya-yellow/20 text-luweya-yellow-800 font-bold text-sm py-2 px-3 rounded-lg">
                    Recomendado para o seu perfil
                </div>
            )}
        </div>
    );
};

export default PortfolioCard;
