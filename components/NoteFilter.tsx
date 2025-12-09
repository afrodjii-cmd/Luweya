import React from 'react';
import { Kz5000Icon, Kz2000Icon, Kz1000Icon, Kz500Icon } from '../constants';

interface NoteSelection {
    kz5000: boolean;
    kz2000: boolean;
    kz1000: boolean;
    kz500: boolean;
}

interface NoteFilterProps {
    selectedNotes: NoteSelection;
    onToggleNote: (note: keyof NoteSelection) => void;
}

const NoteFilter: React.FC<NoteFilterProps> = ({ selectedNotes, onToggleNote }) => {
    return (
        <div className="border-t pt-4">
            <p className="block text-sm font-medium text-luweya-gray-700 mb-3">Filtrar por disponibilidade de notas:</p>
            <div className="flex flex-wrap gap-4">
                <button 
                    onClick={() => onToggleNote('kz5000')}
                    className={`transition-all duration-200 transform ${selectedNotes.kz5000 ? 'scale-110 opacity-100 ring-2 ring-luweya-red rounded-md shadow-md' : 'opacity-50 hover:opacity-80 grayscale hover:grayscale-0'}`}
                    title="Mostrar apenas ATMs com notas de 5000 Kz"
                >
                    <Kz5000Icon />
                </button>
                <button 
                    onClick={() => onToggleNote('kz2000')}
                    className={`transition-all duration-200 transform ${selectedNotes.kz2000 ? 'scale-110 opacity-100 ring-2 ring-luweya-red rounded-md shadow-md' : 'opacity-50 hover:opacity-80 grayscale hover:grayscale-0'}`}
                    title="Mostrar apenas ATMs com notas de 2000 Kz"
                >
                    <Kz2000Icon />
                </button>
                <button 
                    onClick={() => onToggleNote('kz1000')}
                    className={`transition-all duration-200 transform ${selectedNotes.kz1000 ? 'scale-110 opacity-100 ring-2 ring-luweya-red rounded-md shadow-md' : 'opacity-50 hover:opacity-80 grayscale hover:grayscale-0'}`}
                    title="Mostrar apenas ATMs com notas de 1000 Kz"
                >
                    <Kz1000Icon />
                </button>
                <button 
                    onClick={() => onToggleNote('kz500')}
                    className={`transition-all duration-200 transform ${selectedNotes.kz500 ? 'scale-110 opacity-100 ring-2 ring-luweya-red rounded-md shadow-md' : 'opacity-50 hover:opacity-80 grayscale hover:grayscale-0'}`}
                    title="Mostrar apenas ATMs com notas de 500 Kz"
                >
                    <Kz500Icon />
                </button>
            </div>
            <p className="text-xs text-luweya-gray-500 mt-2">Clique nas notas para filtrar. Mostrando ATMs que contêm <span className="font-bold">todas</span> as notas selecionadas.</p>
        </div>
    );
};

export default NoteFilter;