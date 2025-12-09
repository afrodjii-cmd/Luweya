import React, { useState, useCallback } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import PricingPage from './pages/PricingPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import FaqPage from './pages/FaqPage';
import TermsPage from './pages/TermsPage';
import { User } from './types';
import WalletPage from './pages/WalletPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import InvestmentsPage from './pages/InvestmentsPage';
import ChatPage from './pages/ChatPage';

const App: React.FC = () => {
    const [user, setUser] = useState<User | null>(null);

    const handleLogin = useCallback((loggedInUser: User) => {
        setUser(loggedInUser);
    }, []);

    const handleLogout = useCallback(() => {
        setUser(null);
    }, []);

    const handleUpdateUser = useCallback((updatedUser: User) => {
        setUser(updatedUser);
    }, []);

    return (
        <HashRouter>
            <div className="flex flex-col min-h-screen font-sans bg-luweya-gray-100 text-luweya-gray-800">
                <Header user={user} onLogout={handleLogout} />
                <main className="flex-grow flex flex-col">
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/pricing" element={<PricingPage />} />
                        <Route path="/about" element={<AboutPage />} />
                        <Route path="/contact" element={<ContactPage />} />
                        <Route path="/faq" element={<FaqPage />} />
                        <Route path="/terms" element={<TermsPage />} />

                        {/* Auth Route */}
                        <Route path="/auth" element={user ? <Navigate to="/profile" /> : <AuthPage onLogin={handleLogin} />} />
                        
                        {/* Protected Routes */}
                        <Route path="/profile" element={user ? <ProfilePage user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/auth" />} />

                        {/* User-specific Routes */}
                        <Route path="/wallet" element={user && user.role === 'user' ? <WalletPage user={user} /> : <Navigate to="/auth" />} />
                        <Route path="/investments" element={user && user.role === 'user' ? <InvestmentsPage user={user} onUpdateUser={handleUpdateUser} /> : <Navigate to="/auth" />} />
                        <Route path="/chat" element={user ? <ChatPage user={user} /> : <Navigate to="/auth" />} />


                        {/* Admin-specific Routes */}
                        <Route path="/admin" element={user && user.role === 'admin' ? <AdminDashboardPage /> : <Navigate to="/" />} />
                        
                        {/* Fallback Route */}
                        <Route path="*" element={<Navigate to="/" />} />
                    </Routes>
                </main>
                <Footer />
            </div>
        </HashRouter>
    );
};

export default App;