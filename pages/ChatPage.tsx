import React from 'react';
import Chatbox from '../components/Chatbox';
import { User } from '../types';

interface ChatPageProps {
    user: User;
}

const ChatPage: React.FC<ChatPageProps> = ({ user }) => {
    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col flex-grow">
            <div className="text-center mb-6">
                <h1 className="text-4xl font-extrabold text-luweya-black">Chatbox IA Luweya</h1>
                <p className="text-lg text-luweya-gray-600">O seu guia inteligente para explorar Angola.</p>
            </div>
            <Chatbox user={user} />
        </div>
    );
};

export default ChatPage;