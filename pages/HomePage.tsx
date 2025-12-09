
import React, { useState, useMemo, useEffect } from 'react';
import { PROVINCES, MUNICIPALITIES, ATMS } from '../constants';
import AtmCard from '../components/AtmCard';
import NoteFilter from '../components/NoteFilter';
import InteractiveMap from '../components/InteractiveMap';
import { ATM } from '../types';

const HomePage: React.FC = () => {
    const [selectedProvince, setSelectedProvince] = useState<string>('Luanda');
    const [selectedMunicipality, setSelectedMunicipality] = useState<string>('');
    const [selectedBank, setSelectedBank] = useState<string>('');
    const [searchTerm, setSearchTerm] = useState<string>('');
    const [requireReceipt, setRequireReceipt] = useState<boolean>(false);
    
    // State for banknote filtering
    const [selectedNotes, setSelectedNotes] = useState({
        kz5000: false,
        kz2000: false,
        kz1000: false,
        kz500: false
    });

    // Network status state
    const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);

    useEffect(() => {
        const handleOnline = () => setIsOnline(true);
        const handleOffline = () => setIsOnline(false);

        window.addEventListener('online', handleOnline);
        window.addEventListener('offline', handleOffline);

        return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
        };
    }, []);

    const availableMunicipalities = MUNICIPALITIES[selectedProvince] || [];
    
    const uniqueBanks = useMemo(() => {
        return Array.from(new Set(ATMS.map(atm => atm.banco))).sort();
    }, []);

    const toggleNote = (note: keyof typeof selectedNotes) => {
        setSelectedNotes(prev => ({ ...prev, [note]: !prev[note] }));
    };

    const filteredAtms = useMemo<ATM[]>(() => {
        return ATMS.filter(atm => {
            const provinceMatch = selectedProvince ? atm.provincia === selectedProvince : true;
            const municipalityMatch = selectedMunicipality ? atm.municipio === selectedMunicipality : true;
            const bankMatch = selectedBank ? atm.banco === selectedBank : true;
            const searchTermMatch = searchTerm ?
                atm.banco.toLowerCase().includes(searchTerm.toLowerCase()) ||
                atm.endereco.toLowerCase().includes(searchTerm.toLowerCase())
                : true;
            
            // Filter by selected notes (Logical AND: If selected, ATM must have it)
            const notesMatch = 
                (!selectedNotes.kz5000 || atm.notas.kz5000) &&
                (!selectedNotes.kz2000 || atm.notas.kz2000) &&
                (!selectedNotes.kz1000 || atm.notas.kz1000) &&
                (!selectedNotes.kz500 || atm.notas.kz500);

            // Filter by receipt availability
            const receiptMatch = !requireReceipt || atm.hasReceipt;

            return provinceMatch && municipalityMatch && bankMatch && searchTermMatch && notesMatch && receiptMatch;
        });
    }, [selectedProvince, selectedMunicipality, selectedBank, searchTerm, selectedNotes, requireReceipt]);

    return (
        <div className="container mx-auto p-4 sm:p-6 lg:p-8">
            <div className="text-center mb-12">
                <h1 className="text-4xl md:text-5xl font-extrabold text-luweya-black mb-2">Encontre dinheiro, sem stress.</h1>
                <p className="text-lg text-luweya-gray-600 max-w-2xl mx-auto">Use o Luweya para localizar o Multicaixa mais próximo com dinheiro e as notas que precisa.</p>
            </div>

            {/* Offline Warning Banner */}
            {!isOnline && (
                <div className="bg-red-50 border-l-4 border-red-500 p-4 mb-8 rounded-r shadow-md animate-pulse">
                    <div className="flex items-start">
                        <div className="flex-shrink-0">
                            <svg className="h-6 w-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728m0 0l-2.829-2.829m2.829 2.829L21 21M15.536 8.464a5 5 0 010 7.072m0 0l-2.829-2.829m-4.243 2.829a4.978 4.978 0 01-1.414-2.83m-1.414 5.658a9 9 0 01-2.167-9.238m7.824 2.167a1 1 0 111.414 1.414m-1.414-1.414L3 3m8.293 8.293l1.414 1.414" />
                            </svg>
                        </div>
                        <div className="ml-3">
                            <h3 className="text-lg font-medium text-red-800">Sem conexão à internet</h3>
                            <div className="mt-1 text-sm text-red-700">
                                <p>Não é possível atualizar a lista de ATMs em tempo real. Por favor, verifique a sua conexão.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Advanced Search Filters */}
            <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg mb-8 border border-luweya-gray-200">
                <h2 className="text-lg font-bold text-luweya-black mb-4 flex items-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-luweya-red" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    Busca Avançada
                </h2>
                
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
                    <div>
                        <label htmlFor="province" className="block text-sm font-medium text-luweya-gray-700">Província</label>
                        <select
                            id="province"
                            value={selectedProvince}
                            onChange={(e) => {
                                setSelectedProvince(e.target.value);
                                setSelectedMunicipality('');
                            }}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-luweya-gray-300 focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow sm:text-sm rounded-md"
                        >
                            {PROVINCES.map(p => <option key={p.id} value={p.nome}>{p.nome}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="municipality" className="block text-sm font-medium text-luweya-gray-700">Município</label>
                        <select
                            id="municipality"
                            value={selectedMunicipality}
                            onChange={(e) => setSelectedMunicipality(e.target.value)}
                            disabled={!selectedProvince || availableMunicipalities.length === 0}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-luweya-gray-300 focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow sm:text-sm rounded-md disabled:bg-luweya-gray-200"
                        >
                            <option value="">Todos</option>
                            {availableMunicipalities.map(m => <option key={m.id} value={m.nome}>{m.nome}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="bank" className="block text-sm font-medium text-luweya-gray-700">Banco</label>
                        <select
                            id="bank"
                            value={selectedBank}
                            onChange={(e) => setSelectedBank(e.target.value)}
                            className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-luweya-gray-300 focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow sm:text-sm rounded-md"
                        >
                            <option value="">Todos</option>
                            {uniqueBanks.map(b => <option key={b} value={b}>{b}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="search" className="block text-sm font-medium text-luweya-gray-700">Busca Livre</label>
                        <input
                            type="text"
                            id="search"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder="Ex: Rua da Missão..."
                            className="mt-1 block w-full pl-3 py-2 text-base border-luweya-gray-300 focus:outline-none focus:ring-luweya-yellow focus:border-luweya-yellow sm:text-sm rounded-md"
                        />
                    </div>
                </div>

                <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                     {/* Banknote Filter Component */}
                    <div className="flex-grow">
                        <NoteFilter selectedNotes={selectedNotes} onToggleNote={toggleNote} />
                    </div>

                    {/* Receipt Filter Toggle */}
                    <div className="flex items-center pb-2">
                        <label htmlFor="receipt-toggle" className="flex items-center cursor-pointer">
                            <div className="relative">
                                <input 
                                    type="checkbox" 
                                    id="receipt-toggle" 
                                    className="sr-only" 
                                    checked={requireReceipt} 
                                    onChange={() => setRequireReceipt(!requireReceipt)}
                                />
                                <div className={`block w-10 h-6 rounded-full transition-colors ${requireReceipt ? 'bg-luweya-green' : 'bg-gray-300'}`}></div>
                                <div className={`dot absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${requireReceipt ? 'transform translate-x-4' : ''}`}></div>
                            </div>
                            <div className="ml-3 text-sm font-medium text-luweya-gray-700">
                                Apenas com Recibo
                            </div>
                        </label>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Map Component */}
                <div className="lg:col-span-1 h-96 lg:h-auto min-h-[400px]">
                     <InteractiveMap atms={filteredAtms} />
                </div>

                {/* ATM List */}
                <div className="lg:col-span-2">
                    <h2 className="text-2xl font-bold mb-4">ATMs Encontrados ({filteredAtms.length})</h2>
                    {filteredAtms.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {filteredAtms.map(atm => <AtmCard key={atm.id} atm={atm} />)}
                        </div>
                    ) : (
                        <div className="text-center py-12 bg-white rounded-lg shadow-md border border-luweya-gray-100">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mx-auto text-luweya-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <p className="text-luweya-gray-600 font-medium">Nenhum ATM encontrado.</p>
                            <p className="text-sm text-luweya-gray-500 mt-1">Tente remover alguns filtros ou selecionar outra localização.</p>
                            {(selectedNotes.kz5000 || selectedNotes.kz2000 || selectedNotes.kz1000 || selectedNotes.kz500 || requireReceipt) && (
                                <button 
                                    onClick={() => {
                                        setSelectedNotes({kz5000: false, kz2000: false, kz1000: false, kz500: false});
                                        setRequireReceipt(false);
                                    }}
                                    className="mt-4 text-luweya-red hover:text-luweya-red/80 font-semibold text-sm underline"
                                >
                                    Limpar filtros
                                </button>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default HomePage;