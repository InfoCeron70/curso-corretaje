import React, { useState, useEffect } from 'react';
import { TrendingUp, RefreshCw, CheckCircle2, ShieldCheck } from 'lucide-react';
import { EconomicIndicators, fetchLiveEconomicIndicators } from '../services/economicIndicators';

interface EconomicTickerProps {
  indicators: EconomicIndicators;
  onRefresh: () => void;
  isLoading: boolean;
}

export const EconomicTicker: React.FC<EconomicTickerProps> = ({ indicators, onRefresh, isLoading }) => {
  const formatCLP = (val?: number) => {
    const num = typeof val === 'number' && !isNaN(val) ? val : 0;
    return new Intl.NumberFormat('es-CL', { style: 'currency', currency: 'CLP', maximumFractionDigits: 0 }).format(num);
  };

  return (
    <div className="w-full bg-slate-950/95 dark:bg-slate-950/95 light:bg-slate-100/95 border-b border-slate-800/80 px-3 sm:px-6 py-1.5 text-xs text-slate-300">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2">
        
        {/* Left: Indicator Chips */}
        <div className="flex items-center gap-2 sm:gap-4 overflow-x-auto scrollbar-none py-0.5">
          <div className="flex items-center gap-1.5 bg-slate-900 dark:bg-slate-900 light:bg-white px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-slate-400 font-semibold">UF Oficial:</span>
            <span className="font-mono font-bold text-amber-400 text-xs">
              {formatCLP(indicators.uf)}
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-slate-900 dark:bg-slate-900 light:bg-white px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
            <span className="text-[11px] text-slate-400 font-semibold">UTM:</span>
            <span className="font-mono font-bold text-teal-300 text-xs">
              {formatCLP(indicators.utm)}
            </span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 bg-slate-900 dark:bg-slate-900 light:bg-white px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
            <span className="text-[11px] text-slate-400 font-semibold">Dólar Obs:</span>
            <span className="font-mono font-bold text-indigo-300 text-xs">
              {formatCLP(indicators.dolar)}
            </span>
          </div>

          <div className="hidden md:flex items-center gap-1.5 bg-slate-900 dark:bg-slate-900 light:bg-white px-2.5 py-1 rounded-lg border border-slate-800 shrink-0">
            <span className="text-[11px] text-slate-400 font-semibold">IPC:</span>
            <span className="font-mono font-bold text-purple-300 text-xs">
              {indicators.ipc}%
            </span>
          </div>
        </div>

        {/* Right: Status & Refresh */}
        <div className="flex items-center gap-2 shrink-0">
          <div className="flex items-center gap-1 text-[10px] text-slate-400">
            <ShieldCheck className="w-3 h-3 text-emerald-400" />
            <span className="hidden sm:inline">Conectado en vivo (Banco Central / CMF) ·</span>
            <span>{indicators.lastUpdated}</span>
          </div>

          <button
            onClick={onRefresh}
            disabled={isLoading}
            title="Actualizar indicadores económicos online"
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin text-amber-400' : ''}`} />
          </button>
        </div>

      </div>
    </div>
  );
};
