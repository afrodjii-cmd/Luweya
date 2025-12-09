import React from 'react';
import { MOCK_PAYMENTS, MockPayment } from '../constants';

const AdminDashboardPage: React.FC = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-luweya-black mb-8">Dashboard do Administrador</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500 font-semibold">Receita Total (Mês)</h3>
                    <p className="text-3xl font-bold text-luweya-green mt-2">1.250.000,00 Kz</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500 font-semibold">Novos Usuários (Mês)</h3>
                    <p className="text-3xl font-bold mt-2">1,234</p>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-lg">
                    <h3 className="text-gray-500 font-semibold">Depósitos Pendentes</h3>
                    <p className="text-3xl font-bold text-luweya-yellow mt-2">12</p>
                </div>
            </div>
            
            <div className="bg-white p-6 sm:p-8 rounded-xl shadow-lg">
                 <h2 className="text-2xl font-bold mb-4">Pagamentos de Subscrição Recentes</h2>
                 <div className="overflow-x-auto">
                     <table className="w-full text-left">
                        <thead className="bg-luweya-gray-100">
                            <tr>
                                <th className="p-3">Usuário</th>
                                <th className="p-3">Plano</th>
                                <th className="p-3">Valor</th>
                                <th className="p-3">Data</th>
                                <th className="p-3">Referência</th>
                            </tr>
                        </thead>
                        <tbody>
                            {MOCK_PAYMENTS.map((payment: MockPayment) => (
                                <tr key={payment.id} className="border-b hover:bg-luweya-gray-50">
                                    <td className="p-3">{payment.userName}</td>
                                    <td className="p-3">{payment.plan}</td>
                                    <td className="p-3 font-semibold">{payment.amount.toFixed(2).replace('.', ',')} Kz</td>
                                    <td className="p-3">{payment.date}</td>
                                    <td className="p-3 font-mono">{payment.reference}</td>
                                </tr>
                            ))}
                        </tbody>
                     </table>
                 </div>
            </div>

        </div>
    );
};

export default AdminDashboardPage;
