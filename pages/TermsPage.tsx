
import React from 'react';

const TermsPage: React.FC = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
                <h1 className="text-3xl font-bold text-luweya-black mb-6">Termos de Serviço e Política de Privacidade</h1>
                
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-luweya-red mb-3">1. Aceitação dos Termos</h2>
                    <p className="text-luweya-gray-700 leading-relaxed">
                        Ao aceder e utilizar a aplicação Luweya ("Serviço"), você concorda em cumprir e estar vinculado a estes Termos de Serviço. Se não concordar com alguma parte dos termos, não poderá aceder ao Serviço.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-luweya-red mb-3">2. Descrição do Serviço</h2>
                    <p className="text-luweya-gray-700 leading-relaxed">
                        O Luweya fornece informações sobre a localização e o estado de disponibilidade de dinheiro em caixas automáticos (ATMs) em Angola. A informação é baseada em dados fornecidos por utilizadores e parceiros, e não garantimos a sua precisão em tempo real.
                    </p>
                </section>

                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-luweya-red mb-3">3. Subscrições e Pagamentos</h2>
                    <p className="text-luweya-gray-700 leading-relaxed">
                        O Serviço pode exigir pagamento para acesso a funcionalidades premium. Oferecemos um período de teste gratuito, após o qual será necessária uma subscrição paga. Os pagamentos não são reembolsáveis.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-luweya-red mb-3">Política de Privacidade</h2>
                    <p className="text-luweya-gray-700 leading-relaxed mb-4">
                        A sua privacidade é importante para nós. Esta política explica como recolhemos, usamos e protegemos as suas informações pessoais.
                    </p>
                    <ul className="list-disc list-inside space-y-2 text-luweya-gray-700">
                        <li><strong>Recolha de Informação:</strong> Recolhemos informações que você nos fornece no registo, como nome, email e telefone. Também recolhemos dados de uso anónimos para melhorar o serviço.</li>
                        <li><strong>Uso da Informação:</strong> Usamos as suas informações para fornecer e melhorar o Serviço, processar pagamentos e comunicar consigo.</li>
                        <li><strong>Partilha de Informação:</strong> Não partilhamos as suas informações pessoais com terceiros, exceto quando necessário para fornecer o serviço (ex: processadores de pagamento) ou quando exigido por lei.</li>
                    </ul>
                </section>
                
                <div className="mt-8 border-t pt-4 text-sm text-luweya-gray-500">
                    <p>Última atualização: 28 de Julho de 2024</p>
                </div>
            </div>
        </div>
    );
};

export default TermsPage;
