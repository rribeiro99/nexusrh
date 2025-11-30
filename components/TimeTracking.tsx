
import React, { useState, useEffect } from 'react';
import { TimeEntry, TimeEntryType } from '../types';
import { MOCK_TIME_ENTRIES, Icons } from '../constants';

export const TimeTracking: React.FC = () => {
    const [currentTime, setCurrentTime] = useState(new Date());
    const [entries, setEntries] = useState<TimeEntry[]>(MOCK_TIME_ENTRIES);
    const [lastEntryType, setLastEntryType] = useState<TimeEntryType | null>(TimeEntryType.OUT);
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        const timer = setInterval(() => setCurrentTime(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    // Determina o estado atual baseado no último registro mockado
    useEffect(() => {
        if (entries.length > 0) {
            setLastEntryType(entries[entries.length - 1].type);
        }
    }, [entries]);

    const handlePunch = (type: TimeEntryType) => {
        setIsLoading(true);
        // Simular delay de GPS e API
        setTimeout(() => {
            const newEntry: TimeEntry = {
                id: Date.now().toString(),
                employeeId: 'current',
                type: type,
                timestamp: new Date().toISOString(),
                location: 'São Paulo, SP (GPS Preciso)'
            };
            setEntries([...entries, newEntry]);
            setIsLoading(false);
        }, 800);
    };

    const getButtonConfig = () => {
        switch (lastEntryType) {
            case TimeEntryType.IN:
                return { 
                    mainAction: { label: 'Iniciar Pausa', type: TimeEntryType.PAUSE_START, color: 'bg-yellow-500 hover:bg-yellow-600' },
                    secondaryAction: { label: 'Registrar Saída', type: TimeEntryType.OUT, color: 'bg-red-500 hover:bg-red-600' }
                };
            case TimeEntryType.PAUSE_START:
                return {
                    mainAction: { label: 'Voltar da Pausa', type: TimeEntryType.PAUSE_END, color: 'bg-green-500 hover:bg-green-600' },
                    secondaryAction: null
                };
            default: // OUT or PAUSE_END
                return {
                    mainAction: { label: 'Registrar Entrada', type: TimeEntryType.IN, color: 'bg-indigo-600 hover:bg-indigo-700' },
                    secondaryAction: null
                };
        }
    };

    const config = getButtonConfig();

    return (
        <div className="max-w-4xl mx-auto space-y-6 animate-fade-in">
            <h1 className="text-2xl font-bold text-gray-900">Meu Ponto Digital</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Cartão de Registro */}
                <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 flex flex-col items-center justify-center relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-2 bg-indigo-500"></div>
                    
                    <div className="text-gray-500 font-medium mb-2">
                        {currentTime.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}
                    </div>
                    <div className="text-5xl font-bold text-gray-900 tracking-tight font-mono mb-8">
                        {currentTime.toLocaleTimeString('pt-BR')}
                    </div>

                    <div className="space-y-4 w-full max-w-xs">
                        <button 
                            onClick={() => handlePunch(config.mainAction.type)}
                            disabled={isLoading}
                            className={`w-full py-4 rounded-xl text-white font-bold text-lg shadow-lg transform transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 ${config.mainAction.color}`}
                        >
                            {isLoading ? 'Registrando...' : config.mainAction.label}
                        </button>

                        {config.secondaryAction && (
                             <button 
                                onClick={() => handlePunch(config.secondaryAction!.type)}
                                disabled={isLoading}
                                className={`w-full py-3 rounded-xl text-white font-semibold shadow transform transition-all hover:scale-105 active:scale-95 ${config.secondaryAction.color}`}
                            >
                                {config.secondaryAction.label}
                            </button>
                        )}
                    </div>

                    <div className="mt-6 flex items-center gap-2 text-xs text-gray-400 bg-gray-50 px-3 py-1 rounded-full">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        GPS Ativo &bull; Sincronizado
                    </div>
                </div>

                {/* Histórico Recente */}
                <div className="bg-white rounded-xl shadow-sm border border-gray-100 flex flex-col">
                    <div className="p-4 border-b border-gray-100 flex justify-between items-center">
                        <h3 className="font-semibold text-gray-900">Histórico de Hoje</h3>
                        <button className="text-sm text-indigo-600 hover:text-indigo-800">Ver Espelho Completo</button>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {entries.slice().reverse().map((entry) => (
                            <div key={entry.id} className="flex items-start gap-3 pb-3 border-b border-gray-50 last:border-0">
                                <div className={`mt-1 p-2 rounded-lg ${
                                    entry.type === TimeEntryType.IN ? 'bg-indigo-100 text-indigo-600' :
                                    entry.type === TimeEntryType.OUT ? 'bg-red-100 text-red-600' :
                                    'bg-yellow-100 text-yellow-600'
                                }`}>
                                    <Icons.Clock className="w-4 h-4" />
                                </div>
                                <div>
                                    <p className="font-medium text-gray-900">{entry.type}</p>
                                    <p className="text-xs text-gray-500">
                                        {new Date(entry.timestamp).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} &bull; {entry.location}
                                    </p>
                                </div>
                            </div>
                        ))}
                        {entries.length === 0 && (
                            <div className="text-center py-10 text-gray-400">
                                Nenhum registro hoje.
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Banco de Horas Summary */}
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Banco de Horas</h3>
                <div className="grid grid-cols-3 gap-4 text-center">
                    <div className="p-4 bg-blue-50 rounded-lg">
                        <p className="text-xs text-blue-600 font-semibold uppercase">Saldo Anterior</p>
                        <p className="text-xl font-bold text-blue-900">+12:30</p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                        <p className="text-xs text-green-600 font-semibold uppercase">Crédito Mês</p>
                        <p className="text-xl font-bold text-green-900">+02:15</p>
                    </div>
                    <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-600 font-semibold uppercase">Saldo Atual</p>
                        <p className="text-xl font-bold text-gray-900">+14:45</p>
                    </div>
                </div>
            </div>
        </div>
    );
};
