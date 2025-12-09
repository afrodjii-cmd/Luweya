
import React from 'react';
import { Link } from 'react-router-dom';
import AngolanRibbon from './AngolanRibbon';

const Footer: React.FC = () => {
    return (
        <footer className="bg-luweya-black text-white mt-12">
            <AngolanRibbon />
            <div className="container mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                    <div className="text-center md:text-left">
                        <p className="font-bold text-lg text-luweya-yellow">Luweya</p>
                        <p className="text-sm text-luweya-gray-400">&copy; {new Date().getFullYear()} Todos os direitos reservados.</p>
                    </div>
                    <div className="flex flex-wrap justify-center space-x-4 md:space-x-6">
                        <Link to="/about" className="text-sm hover:text-luweya-yellow">Sobre</Link>
                        <Link to="/contact" className="text-sm hover:text-luweya-yellow">Contactos</Link>
                        <Link to="/faq" className="text-sm hover:text-luweya-yellow">FAQ</Link>
                        <Link to="/terms" className="text-sm hover:text-luweya-yellow">Termos e Privacidade</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
