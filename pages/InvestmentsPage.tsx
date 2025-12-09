import React, { useState, useEffect } from 'react';
import { User, InvestmentProfile, RiskProfile, InvestmentGoal } from '../types';
import { MOCK_RECOMMENDATIONS, MOCK_PORTFOLIOS } from '../constants';
import MarketDataTicker from '../components/MarketDataTicker';
import InvestmentCard from '../components/InvestmentCard';
import PortfolioCard from '../components/PortfolioCard';

interface InvestmentsPageProps {
    user: User;
    onUpdateUser: (updatedUser: User) => void;
}

const InvestmentsPage: React.FC<InvestmentsPageProps> = ({ user, onUpdateUser }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [profileData, setProfileData] = useState<Partial<InvestmentProfile>>({
        riskProfile: 'Moderado',
        goals: [],
        monthlyIncomeKz: 500000,
    });
    
    // Sync profile data when user changes or when entering edit mode
    useEffect(() => {
        if (user.investmentProfile) {
            setProfileData(user.investmentProfile);
        }
    }, [user.investmentProfile, isEditing]);

    const handleProfileSave = (e: React.FormEvent) => {
        e.preventDefault();
        const updatedProfile: InvestmentProfile = {
            riskProfile: profileData.riskProfile || 'Moderado',
            goals: profileData.goals || [],
            monthlyIncomeKz: profileData.monthlyIncomeKz || 0,
        };
        onUpdateUser({ ...user, investmentProfile: updatedProfile });
        setIsEditing(false);
    };

    const handleGoalChange = (goal: InvestmentGoal) => {
        const currentGoals = profileData.goals || [];
        const newGoals = currentGoals.includes(goal)
            ? currentGoals.filter(g => g !== goal)
            : [...currentGoals, goal];
        setProfileData({ ...profileData, goals: newGoals });
    };

    const hasProfile = !!user.investmentProfile;
    const showForm = !hasProfile || isEditing;

    if (showForm) {
        return (
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow-lg">
                    <h1 className="text-3xl font-bold text-center mb-2">
                        {hasProfile ? 'Editar Perfil de Investidor' : 'Bem-vindo à área de Investimentos'}
                    </h1>
                    <p className="text-center text-luweya-gray-600 mb-8">
                        {hasProfile ? 'Atualize as suas preferências para receber novas recomendações.' : 'Para começar, precisamos de conhecer o seu perfil de investidor.'}
                    </p>
                    
                    <form onSubmit={handleProfileSave} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-luweya-gray-700 mb-2">Qual é o seu perfil de risco?</label>
                            <select 
                                value={profileData.riskProfile}
                                onChange={e => setProfileData({...profileData, riskProfile: e.target.value as RiskProfile})}
                                className="w-full p-2 border border-gray-300 rounded-md focus:ring-luweya-yellow focus:border-luweya-yellow outline-none"
                            >
                                <option>Conservador</option>
                                <option>Moderado</option>
                                <option>Agressivo</option>
                            </select>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-luweya-gray-700 mb-2">Quais são os seus principais objetivos?</label>
                             <div className="space-y-2">
                                {(['Crescimento de Capital', 'Renda Passiva', 'Preservação de Capital'] as InvestmentGoal[]).map(goal => (
                                    <label key={goal} className="flex items-center cursor-pointer">
                                        <input 
                                            type="checkbox" 
                                            checked={(profileData.goals || []).includes(goal)} 
                                            onChange={() => handleGoalChange(goal)} 
                                            className="h-4 w-4 text-luweya-black focus:ring-luweya-yellow border-gray-300 rounded"
                                        />
                                        <span className="ml-2 text-luweya-gray-800">{goal}</span>
                                    </label>
                                ))}
                            </div>
                        </div>
                        <div>
                            <label htmlFor="income" className="block text-sm font-medium text-luweya-gray-700">Renda Mensal (Kz)</label>
                            <input
                                type="number"
                                id="income"
                                value={profileData.monthlyIncomeKz}
                                onChange={e => setProfileData({...profileData, monthlyIncomeKz: parseInt(e.target.value)})}
                                className="mt-1 w-full p-2 border border-gray-300 rounded-md focus:ring-luweya-yellow focus:border-luweya-yellow outline-none"
                                placeholder="Ex: 500000"
                            />
                        </div>
                        
                        <div className="flex flex-col sm:flex-row gap-4 pt-4">
                            {hasProfile && (
                                <button 
                                    type="button" 
                                    onClick={() => setIsEditing(false)}
                                    className="w-full sm:w-1/3 bg-gray-200 text-gray-800 font-bold py-3 rounded-md hover:bg-gray-300 transition-colors"
                                >
                                    Cancelar
                                </button>
                            )}
                            <button 
                                type="submit" 
                                className={`w-full ${hasProfile ? 'sm:w-2/3' : ''} bg-luweya-yellow text-luweya-black font-bold py-3 rounded-md shadow-lg hover:bg-luweya-yellow/90 transition-colors`}
                            >
                                {hasProfile ? 'Atualizar Perfil' : 'Guardar Perfil e Ver Recomendações'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        );
    }

    return (
        <div>
            <MarketDataTicker />
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                 <div className="text-left mb-8">
                    <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Motor de Investimentos</h1>
                    <p className="text-lg text-luweya-gray-600">Recomendações e carteiras personalizadas.</p>
                </div>

                {/* Profile Summary Card */}
                {user.investmentProfile && (
                    <div className="bg-white rounded-xl shadow-lg p-6 mb-12 border-l-4 border-luweya-yellow relative overflow-hidden">
                        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
                            <div>
                                <h2 className="text-2xl font-bold text-luweya-black">Seu Perfil de Investidor</h2>
                                <p className="text-sm text-luweya-gray-600">Configurações atuais usadas para gerar as suas recomendações.</p>
                            </div>
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="mt-4 md:mt-0 text-sm font-bold text-luweya-gray-700 hover:text-luweya-black border border-gray-300 hover:border-luweya-yellow hover:bg-yellow-50 px-4 py-2 rounded-md transition-all flex items-center"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Editar Perfil
                            </button>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-luweya-gray-100 p-4 rounded-lg">
                                <p className="text-xs text-luweya-gray-500 uppercase tracking-wide font-semibold mb-1">Perfil de Risco</p>
                                <p className="text-xl font-bold text-luweya-black">{user.investmentProfile.riskProfile}</p>
                            </div>
                            <div className="bg-luweya-gray-100 p-4 rounded-lg">
                                <p className="text-xs text-luweya-gray-500 uppercase tracking-wide font-semibold mb-1">Renda Mensal</p>
                                <p className="text-xl font-bold text-luweya-black">{user.investmentProfile.monthlyIncomeKz.toLocaleString('pt-AO')} Kz</p>
                            </div>
                            <div className="bg-luweya-gray-100 p-4 rounded-lg">
                                <p className="text-xs text-luweya-gray-500 uppercase tracking-wide font-semibold mb-1">Objetivos</p>
                                <div className="flex flex-wrap gap-2">
                                    {user.investmentProfile.goals.map(goal => (
                                        <span key={goal} className="px-2 py-1 bg-white border border-gray-200 text-luweya-gray-800 text-xs rounded-full font-medium shadow-sm">
                                            {goal}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                <section className="mb-16">
                    <h2 className="text-3xl font-bold mb-6 flex items-center">
                        <span className="bg-luweya-red w-2 h-8 mr-3 rounded-full"></span>
                        Recomendações para Si
                    </h2>
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {MOCK_RECOMMENDATIONS.map(rec => (
                            <InvestmentCard key={rec.id} recommendation={rec} />
                        ))}
                    </div>
                </section>

                <section>
                    <h2 className="text-3xl font-bold text-center mb-8">Carteiras Sugeridas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-5xl mx-auto">
                        {MOCK_PORTFOLIOS.map(portfolio => (
                            <PortfolioCard 
                                key={portfolio.name} 
                                portfolio={portfolio}
                                isHighlighted={user.investmentProfile?.riskProfile === portfolio.name}
                            />
                        ))}
                    </div>
                </section>

            </div>
        </div>
    );
};

export default InvestmentsPage;