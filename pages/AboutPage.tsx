import React from 'react';

const AboutPage: React.FC = () => {
    return (
        <div className="bg-white">
            <div className="container mx-auto p-4 sm:p-6 lg:p-8">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Sobre o Luweya</h1>
                        <p className="text-lg text-luweya-gray-600">Uma solução angolana para um problema angolano.</p>
                    </div>

                    <div className="flex flex-col md:flex-row items-center bg-luweya-gray-100 rounded-xl p-8 shadow-md">
                        <img 
                            src="https://picsum.photos/seed/marcelino/200/200" 
                            alt="Marcelino Óscar José Daniel" 
                            className="w-48 h-48 rounded-full object-cover mb-6 md:mb-0 md:mr-8 flex-shrink-0 border-4 border-luweya-yellow"
                        />
                        <div>
                            <h2 className="text-3xl font-bold text-luweya-black">Marcelino Óscar José Daniel</h2>
                            <p className="text-luweya-red font-semibold mb-4">Criador do Luweya</p>
                            <p className="text-luweya-gray-700 leading-relaxed mb-2">
                                Apaixonado por tecnologia e inovação, Marcelino concebeu o Luweya para resolver uma frustração comum em Angola: a dificuldade em encontrar caixas automáticos com dinheiro.
                            </p>
                            <p className="text-luweya-gray-700 leading-relaxed">
                                Com formação em Engenharia de Software e um forte desejo de criar impacto positivo na sociedade, ele desenvolveu esta plataforma para poupar tempo e stress aos seus compatriotas. O seu objetivo é continuar a expandir o Luweya com mais funcionalidades úteis para o dia a dia dos angolanos.
                            </p>
                            <p className="mt-4 text-sm">
                                <span className="font-bold">Contacto:</span> <a href="mailto:milermondlaine@gmail.com" className="text-luweya-red hover:underline">milermondlaine@gmail.com</a>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AboutPage;