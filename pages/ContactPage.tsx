
import React from 'react';

const ContactPage: React.FC = () => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Contacte-nos</h1>
                    <p className="text-lg text-luweya-gray-600">Tem alguma dúvida ou sugestão? Adoraríamos ouvir de si!</p>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-center mb-12">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-bold text-lg mb-2">Email</h3>
                        <p>Para suporte geral e questões.</p>
                        <a href="mailto:milermondlaine@gmail.com" className="text-luweya-red font-semibold hover:underline">milermondlaine@gmail.com</a>
                    </div>
                     <div className="bg-white p-6 rounded-lg shadow-md">
                        <h3 className="font-bold text-lg mb-2">Telefone</h3>
                        <p>Disponível de Seg. a Sex. (9h-17h)</p>
                        <a href="tel:+244926372601" className="text-luweya-red font-semibold hover:underline">+244 926 372 601</a>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ContactPage;
