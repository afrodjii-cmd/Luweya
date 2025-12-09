import React, { useState, useRef, useEffect } from 'react';
import { User, ChatMessage } from '../types';

interface ChatboxProps {
    user: User;
}

// FIX: Added 'user' parameter to the function signature to provide access to user data.
const getAIResponse = (message: string, user: User): string => {
    const lowerCaseMessage = message.toLowerCase();

    // Keywords for location types
    const isHotelQuery = lowerCaseMessage.includes('hotel') || lowerCaseMessage.includes('pousada') || lowerCaseMessage.includes('dormir') || lowerCaseMessage.includes('hostel');
    const isTouristQuery = lowerCaseMessage.includes('turístico') || lowerCaseMessage.includes('visitar') || lowerCaseMessage.includes('passear') || lowerCaseMessage.includes('conhecer');
    const isRestaurantQuery = lowerCaseMessage.includes('restaurante') || lowerCaseMessage.includes('comer') || lowerCaseMessage.includes('almoçar') || lowerCaseMessage.includes('jantar');

    // Keywords for preferences
    const isCheap = lowerCaseMessage.includes('barato') || lowerCaseMessage.includes('económico') || lowerCaseMessage.includes('preço baixo');
    const isLuxury = lowerCaseMessage.includes('luxo') || lowerCaseMessage.includes('premium') || lowerCaseMessage.includes('melhor');
    const isBeach = lowerCaseMessage.includes('praia') || lowerCaseMessage.includes('mar');
    const isFamily = lowerCaseMessage.includes('família') || lowerCaseMessage.includes('crianças');

    // Keywords for locations
    const inLuanda = lowerCaseMessage.includes('luanda');
    const inBenguela = lowerCaseMessage.includes('benguela');
    const inLubango = lowerCaseMessage.includes('lubango');
    const inHuambo = lowerCaseMessage.includes('huambo');

    if (isHotelQuery) {
        if (inLuanda) {
            if (isCheap) return "Em Luanda, para hotéis mais em conta, pode procurar por pousadas na zona da Mutamba ou em Viana. Uma opção conhecida e acessível é o Hotel Alvalade. Os preços geralmente variam, mas costumam ser mais económicos.";
            if (isLuxury) return "Para uma experiência de luxo em Luanda, recomendo o Hotel Intercontinental ou o Epic Sana. Ambos têm excelentes serviços, piscinas e ficam em zonas seguras como Talatona ou o centro da cidade.";
            if (isBeach) return "Perto da praia em Luanda, na Ilha do Cabo, existem várias opções como o Hotel Marinha. É um lugar excelente para quem quer estar perto do mar e de bons restaurantes.";
            return "Em que zona de Luanda gostaria de encontrar um hotel? E que tipo de hotel procura (económico, médio, premium)?";
        }
        if (inLubango) {
            return "No Lubango, uma excelente opção é o Pululukwa Resort, que oferece uma experiência única. Para algo mais central e económico, pode procurar por hospedarias perto do centro da cidade. A Serra da Leba também tem opções de alojamento com vistas incríveis.";
        }
        return "Claro, posso ajudar com isso. Em que província e município está a procurar por um hotel ou pousada?";
    }

    if (isTouristQuery) {
        if (inBenguela) return "Benguela tem lugares fantásticos! Recomendo visitar a Praia Morena, a Baía Farta e o Morro do Capão. A Praia Morena é ótima para relaxar e tem bons restaurantes por perto. É um lugar seguro e muito popular.";
        if (inLuanda) return "Em Luanda, não pode perder a Fortaleza de São Miguel, o Mausoléu de Agostinho Neto e um passeio pela Marginal. A Ilha do Cabo é perfeita para lazer e restaurantes. Para uma experiência cultural, visite o Museu da Escravatura.";
        return "Ótima escolha! Diga-me qual é a província que quer visitar e eu listo os melhores pontos turísticos para si.";
    }
    
    if (lowerCaseMessage.includes('como chegar')) {
        return "Para chegar ao seu destino, as opções mais comuns são táxi (azul e branco), mototáxi (kupapata) ou os candongueiros (táxis coletivos). Em Luanda, também pode usar aplicativos de transporte. A rota mais segura depende da sua localização atual e do destino."
    }
    
    if (lowerCaseMessage.includes('olá') || lowerCaseMessage.includes('oi') || lowerCaseMessage.includes('bom dia')) {
        return `Olá, ${user.nome.split(' ')[0]}! Como posso ajudar a explorar Angola hoje?`;
    }
    
    // Fallback for app-related questions
    if (lowerCaseMessage.includes('atm') || lowerCaseMessage.includes('multicaixa')) {
        return "Para encontrar um ATM, use a busca na página inicial. Pode filtrar por província e município para ver os ATMs mais próximos com dinheiro.";
    }
     if (lowerCaseMessage.includes('pagar') || lowerCaseMessage.includes('preço') || lowerCaseMessage.includes('subscrição')) {
        return "Pode consultar os nossos planos e preços na página 'Preços'. A subscrição pode ser paga por transferência ou referência.";
    }

    return "Não tenho a certeza de como ajudar com isso. Sou especialista em encontrar hotéis, pontos turísticos e restaurantes em Angola. Diga-me o que procura e em que cidade, e farei o meu melhor para ajudar!";
};


const Chatbox: React.FC<ChatboxProps> = ({ user }) => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        {
            id: 'welcome-1',
            text: `Olá, ${user.nome.split(' ')[0]}! Sou o assistente oficial do Luweya, especializado em localização inteligente em Angola. Posso ajudar a encontrar Hotéis, Pontos Turísticos e Restaurantes. O que vamos descobrir hoje?`,
            sender: 'ai',
            timestamp: new Date().toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' }),
        }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(scrollToBottom, [messages, isTyping]);

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (inputValue.trim() === '') return;

        const userMessage: ChatMessage = {
            id: `user-${Date.now()}`,
            text: inputValue,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' }),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        // Simulate AI response
        setTimeout(() => {
            // FIX: Pass the 'user' object to the getAIResponse function.
            const aiResponseText = getAIResponse(inputValue, user);
            const aiMessage: ChatMessage = {
                id: `ai-${Date.now()}`,
                text: aiResponseText,
                sender: 'ai',
                timestamp: new Date().toLocaleTimeString('pt-AO', { hour: '2-digit', minute: '2-digit' }),
            };
            setIsTyping(false);
            setMessages(prev => [...prev, aiMessage]);
        }, 1500 + Math.random() * 500);
    };

    return (
        <div className="flex flex-col flex-grow bg-white rounded-xl shadow-2xl overflow-hidden">
            {/* Message Area */}
            <div className="flex-grow p-4 md:p-6 space-y-4 overflow-y-auto">
                {messages.map((msg) => (
                    <div key={msg.id} className={`flex items-end gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                       {msg.sender === 'ai' && <div className="w-8 h-8 rounded-full bg-luweya-red text-white flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>}
                        <div className={`max-w-xs md:max-w-md lg:max-w-2xl rounded-2xl p-3 shadow ${msg.sender === 'user' ? 'bg-luweya-red text-white rounded-br-none' : 'bg-luweya-gray-200 text-luweya-gray-800 rounded-bl-none'}`}>
                            <p className="text-sm">{msg.text}</p>
                            <p className={`text-xs mt-1 ${msg.sender === 'user' ? 'text-luweya-yellow/70 text-right' : 'text-luweya-gray-500'}`}>{msg.timestamp}</p>
                        </div>
                    </div>
                ))}
                {isTyping && (
                    <div className="flex items-end gap-3 justify-start">
                        <div className="w-8 h-8 rounded-full bg-luweya-red text-white flex items-center justify-center font-bold text-sm flex-shrink-0">AI</div>
                        <div className="max-w-xs md:max-w-md lg:max-w-2xl rounded-2xl p-3 shadow bg-luweya-gray-200 text-luweya-gray-800 rounded-bl-none">
                           <div className="flex items-center space-x-1">
                                <span className="w-2 h-2 bg-luweya-gray-500 rounded-full animate-pulse delay-0"></span>
                                <span className="w-2 h-2 bg-luweya-gray-500 rounded-full animate-pulse delay-150"></span>
                                <span className="w-2 h-2 bg-luweya-gray-500 rounded-full animate-pulse delay-300"></span>
                           </div>
                        </div>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-luweya-gray-100 border-t">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                    <input
                        type="text"
                        value={inputValue}
                        onChange={(e) => setInputValue(e.target.value)}
                        placeholder="Escreva a sua mensagem..."
                        className="flex-grow p-3 border border-luweya-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-luweya-yellow"
                        autoComplete="off"
                    />
                    <button type="submit" className="bg-luweya-yellow text-luweya-black rounded-full p-3 shadow-lg hover:bg-luweya-yellow/90 disabled:bg-luweya-gray-400" disabled={!inputValue.trim() || isTyping}>
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                        </svg>
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Chatbox;