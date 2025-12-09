
import React, { useState } from 'react';
import { User, Transaction, DepositConfirmation } from '../types';
import { MOCK_TRANSACTIONS } from '../constants';
import LoadBalanceModal from '../components/LoadBalanceModal';

interface WalletPageProps {
    user: User;
}

const TransactionRow: React.FC<{ transaction: Transaction }> = ({ transaction }) => {
    const isDeposit = transaction.amount > 0;
    const amountColor = isDeposit ? 'text-green-600' : 'text-red-600';
    const sign = isDeposit ? '+' : '';

    return (
        <li className="flex justify-between items-center py-4 border-b last:border-0">
            <div>
                <p className="font-semibold text-luweya-gray-800">{transaction.description}</p>
                <p className="text-sm text-luweya-gray-500">{transaction.date} - {transaction.type}</p>
            </div>
            <p className={`font-bold text-lg ${amountColor}`}>{sign}{transaction.amount.toFixed(2).replace('.', ',')} Kz</p>
        </li>
    );
};

const WalletPage: React.FC<WalletPageProps> = ({ user }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [pendingDeposits, setPendingDeposits] = useState<DepositConfirmation[]>([]);
    
    if (!user.wallet) {
        return <div className="text-center p-8">Carteira não encontrada.</div>;
    }

    const handleConfirmDeposit = (data: Omit<DepositConfirmation, 'id' | 'status' | 'date'>) => {
        const newConfirmation: DepositConfirmation = {
            id: `dep-${Date.now()}`,
            date: new Date().toLocaleDateString('pt-AO'),
            status: 'Pendente',
            ...data
        };
        setPendingDeposits(prev => [newConfirmation, ...prev]);
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-luweya-black mb-8">Minha Carteira Luweya</h1>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                {/* Balance Card */}
                <div className="lg:col-span-2 bg-gradient-to-br from-luweya-black to-luweya-gray-800 text-white p-8 rounded-xl shadow-2xl flex flex-col justify-between">
                    <div>
                        <p className="text-lg text-luweya-gray-300">Saldo Disponível</p>
                        <p className="text-5xl font-bold mt-2">{user.wallet.balance.toFixed(2).replace('.', ',')} Kz</p>
                    </div>
                    <button onClick={() => setIsModalOpen(true)} className="mt-8 w-full sm:w-auto self-start bg-luweya-yellow text-luweya-black font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-luweya-yellow/90 transition-colors">
                        Carregar Saldo
                    </button>
                </div>
                {/* Info Card */}
                <div className="bg-white p-6 rounded-xl shadow-lg space-y-4">
                    <h3 className="font-bold text-lg border-b pb-2 text-luweya-gray-800">Suas Referências</h3>
                    <div>
                        <p className="text-sm text-luweya-gray-500">Referência Pessoal</p>
                        <p className="font-mono font-semibold text-luweya-red text-lg">{user.wallet.personalReference}</p>
                    </div>
                     <div>
                        <p className="text-sm text-luweya-gray-500">ID do Aplicativo</p>
                        <p className="font-mono font-semibold text-luweya-gray-800">{user.wallet.appId}</p>
                    </div>
                </div>
            </div>

            {/* Pending Deposits Section */}
            {pendingDeposits.length > 0 && (
                <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-xl shadow-md mb-8">
                    <h2 className="text-xl font-bold mb-4 text-yellow-800 flex items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        Depósitos em Análise
                    </h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead>
                                <tr className="text-yellow-700 border-b border-yellow-200">
                                    <th className="pb-2">Data</th>
                                    <th className="pb-2">Método</th>
                                    <th className="pb-2">Referência</th>
                                    <th className="pb-2">Valor</th>
                                    <th className="pb-2">Estado</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pendingDeposits.map((dep) => (
                                    <tr key={dep.id} className="border-b border-yellow-100 last:border-0">
                                        <td className="py-2 text-luweya-gray-700">{dep.date}</td>
                                        <td className="py-2 text-luweya-gray-700">{dep.method}</td>
                                        <td className="py-2 font-mono text-luweya-gray-600">{dep.reference}</td>
                                        <td className="py-2 font-bold text-luweya-gray-800">{dep.amount.toFixed(2).replace('.', ',')} Kz</td>
                                        <td className="py-2">
                                            <span className="bg-yellow-200 text-yellow-800 py-1 px-2 rounded-full text-xs font-semibold">
                                                {dep.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    <p className="text-xs text-yellow-600 mt-4">* Os depósitos serão creditados após validação pelo administrador (aprox. 24h úteis).</p>
                </div>
            )}

            {/* Transaction History */}
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg border border-luweya-gray-100">
                <h2 className="text-2xl font-bold mb-4 text-luweya-gray-900">Movimentos (Extrato)</h2>
                {MOCK_TRANSACTIONS.length > 0 ? (
                    <ul>
                        {MOCK_TRANSACTIONS.map(tx => <TransactionRow key={tx.id} transaction={tx} />)}
                    </ul>
                ) : (
                    <p className="text-luweya-gray-500 italic">Sem movimentos registados.</p>
                )}
            </div>

            {isModalOpen && (
                <LoadBalanceModal 
                    onClose={() => setIsModalOpen(false)} 
                    onConfirm={handleConfirmDeposit}
                />
            )}
        </div>
    );
};

export default WalletPage;
