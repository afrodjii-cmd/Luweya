
import React, { useState } from 'react';
import { FAQ_DATA } from '../constants';
import { FaqItem } from '../types';

interface FaqItemProps {
    item: FaqItem;
    isOpen: boolean;
    toggle: () => void;
}

const FaqItemComponent: React.FC<FaqItemProps> = ({ item, isOpen, toggle }) => {
    return (
        <div className="border-b">
            <button
                onClick={toggle}
                className="w-full flex justify-between items-center text-left py-4 px-2"
            >
                <span className="font-semibold text-lg text-luweya-gray-800">{item.question}</span>
                <span className="text-luweya-red transform transition-transform duration-300" style={{ transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                </span>
            </button>
            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}>
                <p className="p-4 text-luweya-gray-600 bg-luweya-gray-50">
                    {item.answer}
                </p>
            </div>
        </div>
    );
};

const FaqPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const handleToggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="max-w-3xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-extrabold text-luweya-black mb-2">Perguntas Frequentes</h1>
                    <p className="text-lg text-luweya-gray-600">Encontre respostas para as suas dúvidas mais comuns.</p>
                </div>
                <div className="bg-white rounded-lg shadow-lg">
                    {FAQ_DATA.map((item, index) => (
                        <FaqItemComponent 
                            key={index} 
                            item={item} 
                            isOpen={openIndex === index}
                            toggle={() => handleToggle(index)}
                        />
                    ))}
                </div>
            </div>
        </div>
    );
};

export default FaqPage;
