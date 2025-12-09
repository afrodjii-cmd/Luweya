import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { User } from '../types';
import AngolanRibbon from './AngolanRibbon';

interface HeaderProps {
    user: User | null;
    onLogout: () => void;
}

const Header: React.FC<HeaderProps> = ({ user, onLogout }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const baseLinkClasses = "px-3 py-2 rounded-md text-sm font-medium";
    const inactiveLinkClasses = "text-white hover:bg-luweya-red/80";
    const activeLinkClasses = "bg-luweya-yellow text-luweya-black";

    const getNavLinkClass = ({ isActive }: { isActive: boolean }) =>
        `${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`;

    const navLinks = [
        { path: "/", label: "Home" },
        { path: "/pricing", label: "Preços" },
        { path: "/about", label: "Sobre" },
        { path: "/contact", label: "Contactos" },
    ];

    return (
        <header className="bg-luweya-black shadow-lg sticky top-0 z-50">
            <AngolanRibbon />
            <nav className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-luweya-yellow text-2xl font-bold">
                            Luweya
                        </Link>
                    </div>
                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-4">
                            {navLinks.map(link => (
                                <NavLink key={link.path} to={link.path} className={getNavLinkClass}>
                                    {link.label}
                                </NavLink>
                            ))}
                             {user && (
                                <>
                                    <NavLink to="/investments" className={getNavLinkClass}>
                                        Investimentos
                                    </NavLink>
                                    <NavLink to="/chat" className={getNavLinkClass}>
                                        Assistente AI
                                    </NavLink>
                                </>
                            )}
                        </div>
                    </div>
                    <div className="hidden md:block">
                        {user ? (
                            <div className="flex items-center space-x-4">
                                {user.role === 'admin' ? (
                                    <Link to="/admin" className={`${baseLinkClasses} ${inactiveLinkClasses}`}>Dashboard</Link>
                                ) : (
                                    <Link to="/wallet" className={`${baseLinkClasses} ${inactiveLinkClasses}`}>Carteira</Link>
                                )}
                                <Link to="/profile" className="flex items-center space-x-2 text-white">
                                    <img src={user.fotoUrl} alt="Perfil" className="w-8 h-8 rounded-full" />
                                    <span>{user.nome.split(' ')[0]}</span>
                                </Link>
                                <button onClick={onLogout} className={`${baseLinkClasses} ${inactiveLinkClasses}`}>Sair</button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <Link to="/auth" className={`${baseLinkClasses} ${inactiveLinkClasses}`}>
                                    Entrar
                                </Link>
                                <Link to="/pricing" className="px-4 py-2 rounded-md text-sm font-bold bg-luweya-yellow text-luweya-black hover:bg-luweya-yellow/90 shadow">
                                    Experimentar grátis
                                </Link>
                            </div>
                        )}
                    </div>
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-luweya-yellow hover:text-white hover:bg-luweya-red focus:outline-none"
                        >
                            <svg className="h-6 w-6" stroke="currentColor" fill="none" viewBox="0 0 24 24">
                                {isMenuOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </nav>
            {isMenuOpen && (
                <div className="md:hidden">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map(link => (
                            <NavLink key={link.path} to={link.path} className={({ isActive }) => `block ${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>
                                {link.label}
                            </NavLink>
                        ))}
                        <div className="border-t border-luweya-gray-700 my-2"></div>
                        {user ? (
                            <>
                                {user.role === 'admin' ? (
                                    <Link to="/admin" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Dashboard</Link>
                                ) : (
                                    <>
                                     <Link to="/wallet" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Carteira</Link>
                                     <Link to="/investments" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Investimentos</Link>
                                     <Link to="/chat" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Assistente AI</Link>
                                    </>
                                )}
                                <Link to="/profile" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Perfil</Link>
                                <button onClick={() => { onLogout(); setIsMenuOpen(false); }} className={`block w-full text-left ${baseLinkClasses} ${inactiveLinkClasses}`}>Sair</button>
                            </>
                        ) : (
                            <>
                                <Link to="/auth" className={`block ${baseLinkClasses} ${inactiveLinkClasses}`} onClick={() => setIsMenuOpen(false)}>Entrar</Link>
                                <Link to="/pricing" className="block mt-2 text-center w-full px-4 py-2 rounded-md text-sm font-bold bg-luweya-yellow text-luweya-black hover:bg-luweya-yellow/90 shadow">
                                    Experimentar grátis
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            )}
        </header>
    );
};

export default Header;