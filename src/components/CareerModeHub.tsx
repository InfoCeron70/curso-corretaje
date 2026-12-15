import React, { useState } from 'react';
import { 
  Award, 
  Crown, 
  Zap, 
  CheckCircle2, 
  Target, 
  Sparkles, 
  Flame, 
  TrendingUp, 
  Lock, 
  ArrowRight,
  ShieldCheck,
  Star,
  RefreshCw
} from 'lucide-react';
import { CAREER_RANKS, INITIAL_DAILY_MISSIONS, CAREER_ACHIEVEMENTS } from '../data/careerData';
import { CareerState, DailyMission, TabType, CareerRank } from '../types';

export const CareerModeHub: React.FC<{
  careerState: CareerState;
  onSelectTab: (tab: TabType) => void;
  onClaimMissionReward: (missionId: string, xpReward: number) => void;
}> = ({ careerState, onSelectTab, onClaimMissionReward }) => {
  const [activeSubTab, setActiveSubTab] = useState<'missions' | 'ranks' | 'achievements'>('missions');

  const currentRank = CAREER_RANKS.find(r => r.id === careerState.tier) || CAREER_RANKS[0];
  const nextRankIndex = CAREER_RANKS.findIndex(r => r.id === careerState.tier) + 1;
  const nextRank: CareerRank | undefined = CAREER_RANKS[nextRankIndex];

  const currentXP = careerState.currentXP;
  const targetXP = nextRank ? nextRank.minXP : 2500;
  const prevMinXP = currentRank.minXP;
  const progressPct = nextRank 
    ? Math.min(100, Math.round(((currentXP - prevMinXP) / (targetXP - prevMinXP)) * 100))
    : 100;

  return (
    <div className="max-w-[1600px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      
      {/* Header Profile Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-amber-950/70 via-amber-900/40 to-slate-900 border border-amber-500/40 p-6 sm:p-8 relative overflow-hidden shadow-2xl">
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold uppercase">
              <Crown className="w-3.5 h-3.5" />
              Modo Carrera Inmobiliaria & Misiones Diarias
            </div>
            <div className="flex items-center gap-3">
              <span className="text-3xl sm:text-4xl">{currentRank.badgeIcon}</span>
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
                  {currentRank.title}
                </h1>
                <span className="text-xs text-amber-300/80 font-bold">
                  {currentXP} Experiencia Total (XP)
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-3 w-full md:w-auto text-center text-xs">
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Misiones Listas</span>
              <span className="text-base font-black text-amber-400">{careerState.completedMissions.length}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Simulaciones</span>
              <span className="text-base font-black text-emerald-400">{careerState.totalSimulationsDone}</span>
            </div>
            <div className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 block">Insignias</span>
              <span className="text-base font-black text-purple-400">{careerState.achievements.length}</span>
            </div>
          </div>

        </div>

        {/* Level Progression Bar */}
        <div className="mt-6 pt-4 border-t border-amber-500/20 space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-300">
            <span>Rango Actual: {currentRank.title}</span>
            {nextRank ? (
              <span className="text-amber-400">Siguiente Rango: {nextRank.title} ({nextRank.minXP - currentXP} XP faltantes)</span>
            ) : (
              <span className="text-purple-400">¡Rango Máximo Alcanzado (Broker Master)!</span>
            )}
          </div>
          <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full bg-gradient-to-r from-amber-500 via-orange-500 to-amber-300 rounded-full transition-all duration-700"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sub-Navigation Tabs */}
      <div className="flex items-center gap-2 bg-slate-900/95 p-1.5 rounded-2xl border border-slate-800 w-fit">
        <button
          onClick={() => setActiveSubTab('missions')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'missions'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Target className="w-4 h-4" />
          <span>Misiones Diarias & XP</span>
        </button>
        <button
          onClick={() => setActiveSubTab('ranks')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'ranks'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Crown className="w-4 h-4" />
          <span>Escalafón & Rangos (5 Niveles)</span>
        </button>
        <button
          onClick={() => setActiveSubTab('achievements')}
          className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all cursor-pointer ${
            activeSubTab === 'achievements'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/30'
              : 'text-slate-400 hover:text-white hover:bg-slate-800'
          }`}
        >
          <Award className="w-4 h-4" />
          <span>Logros & Insignias</span>
        </button>
      </div>

      {/* MISSIONS TAB */}
      {activeSubTab === 'missions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <h3 className="text-xs font-bold uppercase text-slate-400 flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Misiones de Entrenamiento Práctico
            </h3>
            <span className="text-xs text-slate-500">Completa desafíos para subir de rango</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {INITIAL_DAILY_MISSIONS.map((mission) => {
              const isCompleted = careerState.completedMissions.includes(mission.id);
              return (
                <div
                  key={mission.id}
                  className={`p-5 rounded-3xl border transition-all space-y-4 ${
                    isCompleted
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-300 shadow-md'
                      : 'bg-slate-900 border-slate-800 text-white shadow-xl'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md ${
                          mission.category === 'prospeccion'
                            ? 'bg-amber-500/20 text-amber-300'
                            : mission.category === 'comercial'
                            ? 'bg-purple-500/20 text-purple-300'
                            : mission.category === 'financiero'
                            ? 'bg-teal-500/20 text-teal-300'
                            : 'bg-blue-500/20 text-blue-300'
                        }`}>
                          {mission.category}
                        </span>
                        <span className="text-xs font-bold text-amber-400">
                          +{mission.xpReward} XP
                        </span>
                      </div>
                      <h4 className="text-sm sm:text-base font-bold text-white">
                        {mission.title}
                      </h4>
                    </div>

                    {isCompleted ? (
                      <span className="w-8 h-8 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5 h-5" />
                      </span>
                    ) : (
                      <span className="w-8 h-8 rounded-full bg-slate-800 text-slate-400 flex items-center justify-center shrink-0">
                        <Target className="w-4 h-4" />
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-400 leading-relaxed">
                    {mission.description}
                  </p>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-slate-500 italic">
                      Requisito: {mission.actionRequirement}
                    </span>

                    {!isCompleted ? (
                      <button
                        onClick={() => onSelectTab(mission.targetTab)}
                        className="px-4 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20 cursor-pointer transition-all"
                      >
                        <span>Ir a la Misión</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    ) : (
                      <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                        <CheckCircle2 className="w-4 h-4" /> Recompensa Reclamada
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* RANKS ESCALAFON TAB */}
      {activeSubTab === 'ranks' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {CAREER_RANKS.map((rank) => {
              const isCurrent = rank.id === careerState.tier;
              const isUnlocked = currentXP >= rank.minXP;
              return (
                <div
                  key={rank.id}
                  className={`p-6 rounded-3xl border space-y-4 transition-all ${
                    isCurrent
                      ? 'bg-slate-900 border-amber-500 shadow-xl shadow-amber-500/20 ring-2 ring-amber-500/40'
                      : isUnlocked
                      ? 'bg-slate-900/80 border-slate-800 text-slate-300'
                      : 'bg-slate-950 border-slate-800/60 opacity-60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl">{rank.badgeIcon}</span>
                    <span className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                      isCurrent
                        ? 'bg-amber-500 text-slate-950'
                        : isUnlocked
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      {isCurrent ? 'Rango Actual' : isUnlocked ? 'Desbloqueado' : `${rank.minXP} XP Req.`}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-lg font-black text-white">{rank.title}</h4>
                    <span className="text-xs text-slate-400">Puntaje Mínimo: {rank.minXP} XP</span>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800 text-xs">
                    <span className="font-bold text-slate-300 block">Privilegios & Herramientas:</span>
                    <ul className="space-y-1 text-slate-400">
                      {rank.privileges.map((priv, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                          <span>{priv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACHIEVEMENTS TAB */}
      {activeSubTab === 'achievements' && (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {CAREER_ACHIEVEMENTS.map((ach) => {
            const isUnlocked = careerState.achievements.includes(ach.id) || ach.unlocked;
            return (
              <div
                key={ach.id}
                className={`p-5 rounded-3xl border space-y-3 transition-all ${
                  isUnlocked
                    ? 'bg-slate-900 border-amber-500/40 text-white shadow-lg'
                    : 'bg-slate-950 border-slate-800/80 text-slate-500'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-2xl flex items-center justify-center font-bold ${
                    isUnlocked ? 'bg-amber-500/20 text-amber-400 border border-amber-500/40' : 'bg-slate-800 text-slate-600'
                  }`}>
                    <Award className="w-5 h-5" />
                  </div>
                  <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    isUnlocked ? 'bg-amber-500/20 text-amber-300' : 'bg-slate-800 text-slate-600'
                  }`}>
                    {ach.category}
                  </span>
                </div>

                <div>
                  <h4 className="font-bold text-sm text-white">{ach.title}</h4>
                  <p className="text-xs text-slate-400 leading-relaxed mt-1">
                    {ach.description}
                  </p>
                </div>

                <div className="text-[10px] font-bold pt-2 border-t border-slate-800 flex items-center gap-1">
                  {isUnlocked ? (
                    <span className="text-emerald-400">✓ Logro Conseguido</span>
                  ) : (
                    <span className="text-slate-500 flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Bloqueado
                    </span>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

    </div>
  );
};
