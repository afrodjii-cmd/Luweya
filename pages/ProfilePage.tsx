import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { User } from '../types';

interface ProfilePageProps {
    user: User;
    onUpdateUser: (updatedUser: User) => void;
}

const ProfilePage: React.FC<ProfilePageProps> = ({ user, onUpdateUser }) => {
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        nome: user.nome,
        telefone: user.telefone,
    });
    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                // Update the user with the new base64 image immediately
                const newFotoUrl = reader.result as string;
                onUpdateUser({ ...user, fotoUrl: newFotoUrl });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        onUpdateUser({
            ...user,
            nome: formData.nome,
            telefone: formData.telefone
        });
        setIsEditing(false);
    };

    const triggerFileInput = () => {
        fileInputRef.current?.click();
    };

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <h1 className="text-3xl font-bold text-luweya-black mb-8">Meu Perfil</h1>
            <div className="bg-white rounded-xl shadow-lg p-8 max-w-2xl mx-auto">
                <div className="flex flex-col sm:flex-row items-center space-y-6 sm:space-y-0 sm:space-x-8">
                    <div className="relative group cursor-pointer" onClick={triggerFileInput}>
                        {user.fotoUrl ? (
                            <img
                                src={user.fotoUrl}
                                alt="Foto de perfil"
                                className="w-32 h-32 rounded-full object-cover ring-4 ring-luweya-yellow transition-opacity group-hover:opacity-75"
                            />
                        ) : (
                            <div className="w-32 h-32 rounded-full bg-luweya-gray-200 flex items-center justify-center ring-4 ring-luweya-yellow transition-opacity group-hover:opacity-75">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-luweya-gray-400" viewBox="0 0 20 20" fill="currentColor">
                                    <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 000 6zm-7 9a7 7 0 1114 0H3z" clipRule="evenodd" />
                                </svg>
                            </div>
                        )}
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                        </div>
                        <input 
                            type="file" 
                            ref={fileInputRef} 
                            onChange={handleImageUpload} 
                            accept="image/*" 
                            className="hidden" 
                        />
                        <button className="absolute bottom-0 right-0 bg-luweya-yellow text-luweya-black w-8 h-8 rounded-full flex items-center justify-center hover:bg-luweya-yellow/90 shadow-md">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                            </svg>
                        </button>
                    </div>
                    
                    <div className="text-center sm:text-left flex-grow w-full">
                        {isEditing ? (
                            <div className="space-y-3">
                                <div>
                                    <label className="block text-xs text-gray-500 text-left">Nome</label>
                                    <input 
                                        type="text" 
                                        name="nome"
                                        value={formData.nome} 
                                        onChange={handleInputChange}
                                        className="w-full border-b border-luweya-yellow focus:outline-none py-1 font-bold text-xl"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs text-gray-500 text-left">Telefone</label>
                                    <input 
                                        type="text" 
                                        name="telefone"
                                        value={formData.telefone} 
                                        onChange={handleInputChange}
                                        className="w-full border-b border-luweya-gray-300 focus:outline-none py-1 text-luweya-gray-600"
                                    />
                                </div>
                                <p className="text-luweya-gray-400 text-sm text-left">{user.email}</p>
                            </div>
                        ) : (
                            <>
                                <h2 className="text-2xl font-bold">{user.nome}</h2>
                                <p className="text-luweya-gray-600">{user.email}</p>
                                <p className="text-luweya-gray-600">{user.telefone}</p>
                            </>
                        )}
                    </div>
                </div>
                
                <div className="mt-8 border-t pt-6 space-y-4">
                     {user.role === 'user' && user.wallet && (
                        <div className="bg-luweya-gray-100 p-4 rounded-lg flex justify-between items-center">
                            <div>
                                <p className="text-sm text-luweya-gray-600">Saldo na Carteira</p>
                                <p className="text-2xl font-bold text-luweya-green">{user.wallet.balance.toFixed(2).replace('.', ',')} Kz</p>
                            </div>
                            <Link to="/wallet" className="px-5 py-2 rounded-md text-sm font-bold bg-luweya-black text-white hover:bg-luweya-black/80 shadow">
                                Ver Carteira
                            </Link>
                        </div>
                    )}
                    <div className="flex justify-end space-x-3">
                        {isEditing ? (
                            <>
                                <button 
                                    onClick={() => { setIsEditing(false); setFormData({ nome: user.nome, telefone: user.telefone }); }}
                                    className="px-6 py-2 rounded-md text-sm font-bold text-luweya-gray-600 hover:bg-luweya-gray-200"
                                >
                                    Cancelar
                                </button>
                                <button 
                                    onClick={handleSave}
                                    className="px-6 py-2 rounded-md text-sm font-bold bg-luweya-green text-white hover:bg-green-700 shadow"
                                >
                                    Guardar Alterações
                                </button>
                            </>
                        ) : (
                            <button 
                                onClick={() => setIsEditing(true)}
                                className="px-6 py-2 rounded-md text-sm font-bold bg-luweya-yellow text-luweya-black hover:bg-luweya-yellow/90 shadow"
                            >
                                Editar Perfil
                            </button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;