import React, { useState } from 'react';
import { User } from '../types';
import { MOCK_USER, MOCK_ADMIN_USER } from '../constants';

interface AuthPageProps {
    onLogin: (user: User) => void;
}

type AuthState = 'LOGIN' | 'REGISTER' | 'VERIFY';

const AuthPage: React.FC<AuthPageProps> = ({ onLogin }) => {
    const [authState, setAuthState] = useState<AuthState>('LOGIN');
    
    // Common fields
    const [identifier, setIdentifier] = useState(''); // Email or Phone
    const [password, setPassword] = useState('');
    
    // Registration specific fields
    const [name, setName] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    // Verification field
    const [verificationCode, setVerificationCode] = useState('');

    // UI state
    const [error, setError] = useState('');

    const clearFormState = () => {
        setIdentifier('');
        setPassword('');
        setName('');
        setConfirmPassword('');
        setVerificationCode('');
        setError('');
    };

    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(''); // Clear previous errors

        if (authState === 'LOGIN') {
            // Hardcoded admin login for demonstration
            if (identifier === MOCK_ADMIN_USER.email && password === 'admin123') {
                onLogin(MOCK_ADMIN_USER);
                return;
            }
            
            // Logic for demo login (Simulating a real user based on input, or default mock)
            // If user types a specific email, we assume they are that user for demo purposes.
            // In a real app, this would validate against a backend.
            const loggedUser: User = {
                ...MOCK_USER,
                email: identifier.includes('@') ? identifier : MOCK_USER.email,
                telefone: !identifier.includes('@') ? identifier : MOCK_USER.telefone,
                // If it's the default mock email, keep the mock name, otherwise use the identifier as placeholder name
                nome: identifier === 'm.daniel@email.com' ? MOCK_USER.nome : 'Usuário Luweya' 
            };
            
            console.log('Logging in with:', identifier, password);
            onLogin(loggedUser); 

        } else if (authState === 'REGISTER') {
            if (password !== confirmPassword) {
                setError('As palavras-passe não coincidem.');
                return;
            }
            if (password.length < 6) {
                setError('A palavra-passe deve ter pelo menos 6 caracteres.');
                return;
            }
            // Simulate register API call, then move to verification
            console.log('Registering with:', name, identifier, password);
            setAuthState('VERIFY');
        } else { // VERIFY
            // Simulate verification API call
            if (verificationCode !== '1234') { // Mock verification code
               // Just a demo check, usually we'd allow any code or specific one
               // For better UX in demo, let's accept anything length > 3
               if(verificationCode.length < 4) {
                   setError("Código inválido (tente 1234)");
                   return;
               }
            }

            console.log('Verifying with code:', verificationCode);
            
            // Create a new user session based on the Registration Data
            const newUser: User = {
                ...MOCK_USER,
                id: `new-${Date.now()}`,
                nome: name,
                email: identifier.includes('@') ? identifier : '',
                telefone: !identifier.includes('@') ? identifier : '',
                fotoUrl: 'https://via.placeholder.com/150', // Default placeholder
                wallet: {
                    balance: 0,
                    personalReference: `LUW-${Math.floor(Math.random() * 10000)}`,
                    appId: `APP-${Date.now()}`
                }
            };
            
            onLogin(newUser);
        }
    };

    const handleSwitchAuthMode = (mode: AuthState) => {
        clearFormState();
        setAuthState(mode);
    };

    const renderFormFields = () => {
        if (authState === 'LOGIN') {
            return (
                <>
                    <div>
                        <label htmlFor="identifier" className="block text-sm font-medium text-luweya-gray-700">Email ou Telefone</label>
                        <input type="text" id="identifier" value={identifier} onChange={e => setIdentifier(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                    <div>
                        <label htmlFor="password" className="block text-sm font-medium text-luweya-gray-700">Palavra-passe</label>
                        <input type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                </>
            );
        } else if (authState === 'REGISTER') {
            return (
                <>
                    <div>
                        <label htmlFor="name-reg" className="block text-sm font-medium text-luweya-gray-700">Nome Completo</label>
                        <input type="text" id="name-reg" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                     <div>
                        <label htmlFor="identifier-reg" className="block text-sm font-medium text-luweya-gray-700">Email ou Telefone</label>
                        <input type="text" id="identifier-reg" value={identifier} onChange={e => setIdentifier(e.target.value)} required placeholder="Para receber o código de validação" className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                    <div>
                        <label htmlFor="password-reg" className="block text-sm font-medium text-luweya-gray-700">Palavra-passe</label>
                        <input type="password" id="password-reg" value={password} onChange={e => setPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                    <div>
                        <label htmlFor="confirm-password-reg" className="block text-sm font-medium text-luweya-gray-700">Confirmar Palavra-passe</label>
                        <input type="password" id="confirm-password-reg" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                    </div>
                </>
            );
        } else { // VERIFY
            return (
                <div>
                    <p className="text-center text-sm text-luweya-gray-600 mb-4">Enviámos um código de verificação para <span className="font-bold">{identifier}</span>. (Tente 1234)</p>
                    <label htmlFor="code" className="block text-sm font-medium text-luweya-gray-700">Código de Verificação</label>
                    <input type="text" id="code" value={verificationCode} onChange={e => setVerificationCode(e.target.value)} required className="mt-1 block w-full px-3 py-2 border border-luweya-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow" />
                </div>
            );
        }
    };
    
    const getTitle = () => {
        if(authState === 'LOGIN') return 'Bem-vindo de volta!';
        if(authState === 'REGISTER') return 'Crie a sua conta';
        return 'Verifique a sua conta';
    };

    const getButtonText = () => {
        if(authState === 'LOGIN') return 'Entrar';
        if(authState === 'REGISTER') return 'Continuar';
        return 'Verificar e Entrar';
    };

    return (
        <div className="min-h-[60vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-md w-full space-y-8 bg-white p-10 rounded-xl shadow-lg">
                <div>
                    <h2 className="mt-6 text-center text-3xl font-extrabold text-luweya-black">
                        {getTitle()}
                    </h2>
                </div>
                <form className="mt-8 space-y-6" onSubmit={handleFormSubmit}>
                    <div className="rounded-md shadow-sm -space-y-px space-y-4">
                        {renderFormFields()}
                    </div>

                    {error && <p className="text-sm text-red-600 text-center pt-4">{error}</p>}

                    <div>
                        <button type="submit" className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-md text-luweya-black bg-luweya-yellow hover:bg-luweya-yellow/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-luweya-yellow">
                            {getButtonText()}
                        </button>
                    </div>
                </form>
                <div className="text-sm text-center">
                    {authState === 'LOGIN' ? (
                        <p>Não tem uma conta? <button onClick={() => handleSwitchAuthMode('REGISTER')} className="font-medium text-luweya-red hover:text-luweya-red/80">Registe-se</button></p>
                    ) : (
                        <p>Já tem uma conta? <button onClick={() => handleSwitchAuthMode('LOGIN')} className="font-medium text-luweya-red hover:text-luweya-red/80">Faça login</button></p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthPage;