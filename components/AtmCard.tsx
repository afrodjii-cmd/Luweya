import React, { useState } from 'react';
import { ATM, ATMStatus } from '../types';
import { Kz5000Icon, Kz2000Icon, Kz1000Icon, Kz500Icon, ReceiptIcon } from '../constants';

interface AtmCardProps {
    atm: ATM;
}

const AtmCard: React.FC<AtmCardProps> = ({ atm }) => {
    const [isReporting, setIsReporting] = useState(false);
    const [reportReason, setReportReason] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const getStatusClasses = (status: ATMStatus) => {
        switch (status) {
            case ATMStatus.ComDinheiro:
                return 'bg-green-100 text-green-800';
            case ATMStatus.SemDinheiro:
                return 'bg-red-100 text-red-800';
            case ATMStatus.Manutencao:
                return 'bg-yellow-100 text-yellow-800';
            default:
                return 'bg-gray-100 text-gray-800';
        }
    };

    const handleReportSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate API call
        setTimeout(() => {
            console.log(`Report submitted for ATM ${atm.id}: ${reportReason}`);
            alert('Obrigado! A sua denúncia foi registada e será analisada.');
            setIsSubmitting(false);
            setIsReporting(false);
            setReportReason('');
        }, 1000);
    };

    return (
        <div className="bg-white rounded-lg shadow-md overflow-hidden transform hover:scale-105 transition-transform duration-300 relative h-full flex flex-col">
            <div className="p-4 flex-grow">
                <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center">
                        <img src={atm.logoUrl} alt={`${atm.banco} logo`} className="w-10 h-10 rounded-full mr-3" />
                        <div>
                            <h3 className="font-bold text-lg text-luweya-gray-800">{atm.banco}</h3>
                            <p className="text-xs text-luweya-gray-500">{atm.municipio}, {atm.provincia}</p>
                        </div>
                    </div>
                    <div className={`px-3 py-1 text-xs font-semibold rounded-full ${getStatusClasses(atm.status)}`}>
                        {atm.status}
                    </div>
                </div>

                <p className="text-sm text-luweya-gray-600 mb-2">{atm.endereco}</p>

                <div className="flex items-center space-x-4 mb-4">
                    <div className="flex items-center text-xs text-luweya-gray-500">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1 text-luweya-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{atm.openingHours}</span>
                    </div>
                    {atm.hasReceipt && (
                        <div className="flex items-center text-xs text-luweya-green font-medium" title="Este ATM tem papel para recibos">
                            <ReceiptIcon className="h-4 w-4 mr-1 text-luweya-green" />
                            <span>Com Recibo</span>
                        </div>
                    )}
                </div>

                <div className="mb-4">
                    <p className="text-sm font-semibold text-luweya-gray-700 mb-2">Notas disponíveis:</p>
                    <div className="flex space-x-2">
                        {atm.notas.kz5000 ? <Kz5000Icon /> : <div className="w-16 opacity-30"><Kz5000Icon /></div>}
                        {atm.notas.kz2000 ? <Kz2000Icon /> : <div className="w-16 opacity-30"><Kz2000Icon /></div>}
                        {atm.notas.kz1000 ? <Kz1000Icon /> : <div className="w-16 opacity-30"><Kz1000Icon /></div>}
                        {atm.notas.kz500 ? <Kz500Icon /> : <div className="w-16 opacity-30"><Kz500Icon /></div>}
                    </div>
                </div>
                
                <div className="flex justify-between items-center text-xs text-luweya-gray-500 border-t pt-3 mt-3">
                    <span>{atm.distancia} km de distância</span>
                    <span>Atualizado {atm.lastUpdate}</span>
                </div>

                <button 
                    onClick={() => setIsReporting(true)}
                    className="w-full mt-4 py-1 text-xs font-medium text-red-500 hover:text-white border border-red-200 hover:bg-red-500 rounded transition-colors duration-200"
                >
                    Denunciar ATM
                </button>
            </div>

            {/* Reporting Overlay */}
            {isReporting && (
                <div className="absolute inset-0 bg-white z-10 p-4 flex flex-col justify-center animate-fadeIn">
                    <h3 className="text-lg font-bold text-luweya-black mb-1">Denunciar Problema</h3>
                    <p className="text-xs text-gray-500 mb-3">O que está errado com este ATM?</p>
                    
                    <form onSubmit={handleReportSubmit} className="flex flex-col flex-grow">
                        <textarea
                            className="w-full flex-grow p-2 border border-gray-300 rounded text-sm focus:ring-luweya-red focus:border-luweya-red resize-none mb-3"
                            placeholder="Ex: Sem dinheiro, avariado, fila longa..."
                            value={reportReason}
                            onChange={(e) => setReportReason(e.target.value)}
                            required
                        />
                        <div className="flex space-x-2">
                            <button
                                type="button"
                                onClick={() => setIsReporting(false)}
                                className="flex-1 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 rounded"
                            >
                                Cancelar
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="flex-1 py-2 text-sm text-white bg-luweya-red hover:bg-red-700 rounded font-bold disabled:opacity-50"
                            >
                                {isSubmitting ? '...' : 'Enviar'}
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default AtmCard;