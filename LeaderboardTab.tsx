/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Trash2, Trophy, Users } from 'lucide-react';
import { playSound } from './sound';

interface MatchHistory {
  date: string;
  winnerName: string;
  winnerScore: number;
  loserName: string;
  loserScore: number;
  difficulty: string;
  modeName: string;
}

interface LeaderboardTabProps {
  onClose: () => void;
}

export const LeaderboardTab: React.FC<LeaderboardTabProps> = ({ onClose }) => {
  const [history, setHistory] = useState<MatchHistory[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('desafio_match_history');
    if (saved) {
      try {
        setHistory(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading history:', e);
      }
    }
  }, []);

  const clearHistory = () => {
    playSound('lock-reset');
    localStorage.removeItem('desafio_match_history');
    setHistory([]);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="bg-slate-900 border border-violet-500/30 rounded-2xl p-6 text-slate-100 max-w-2xl mx-auto shadow-2xl space-y-6"
    >
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold font-sans flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
            <Trophy size={24} className="text-yellow-400 animate-pulse" />
            Արդյունքների Աղյուսակ
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Նախորդ խաղերի լավագույն ցուցանիշները
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 p-2 rounded-lg text-sm transition-all"
        >
          Փակել
        </button>
      </div>

      {history.length === 0 ? (
        <div className="text-center py-12 space-y-4">
          <div className="text-6xl animate-bounce">🏆</div>
          <p className="text-slate-400 text-sm">
            Առայժմ խաղացված խաղեր չկան։ Եղի՛ր առաջին հաղթողը:
          </p>
        </div>
      ) : (
        <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
          {history.map((match, i) => (
            <div
              key={i}
              className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                i === 0
                  ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border-yellow-500/30'
                  : 'bg-slate-800/20 border-slate-700/50'
              }`}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs bg-slate-800 px-2.5 py-1 rounded-full text-slate-300 border border-slate-700">
                    {match.modeName}
                  </span>
                  <span className="text-xs bg-violet-950/40 border border-violet-500/20 px-2 py-0.5 rounded-full text-violet-300">
                    {match.difficulty === 'easy' ? 'Հեշտ' : match.difficulty === 'medium' ? 'Միջին' : 'Դժվար'}
                  </span>
                </div>

                <div className="flex items-center gap-3 text-sm mt-1">
                  <div className="flex items-center gap-1 font-semibold text-teal-400">
                    <span>👑 {match.winnerName}</span>
                    <span className="text-slate-400">({match.winnerScore} միավոր)</span>
                  </div>
                  <span className="text-slate-500 text-xs">vs</span>
                  <div className="text-slate-300 flex items-center gap-1">
                    <span>{match.loserName}</span>
                    <span className="text-slate-400">({match.loserScore} միավոր)</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2 text-xs font-mono text-slate-500 self-end sm:self-auto">
                <Calendar size={13} />
                <span>{new Date(match.date).toLocaleDateString('hy-AM')}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {history.length > 0 && (
        <div className="pt-2 flex gap-4">
          <button
            onClick={clearHistory}
            className="flex items-center justify-center gap-2 py-2 px-4 rounded-xl text-xs font-semibold text-rose-400 hover:text-white border border-rose-500/20 hover:bg-rose-600/20 transition-all ml-auto"
          >
            <Trash2 size={14} />
            Մաքրել Պատմությունը
          </button>
        </div>
      )}
    </motion.div>
  );
};
