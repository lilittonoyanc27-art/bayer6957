/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Award, Clock, HelpCircle, Star, ThumbsUp, Users } from 'lucide-react';

interface RulesTabProps {
  onClose: () => void;
}

export const RulesTab: React.FC<RulesTabProps> = ({ onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="bg-slate-900 border border-violet-500/30 rounded-2xl p-6 text-slate-100 max-w-2xl mx-auto shadow-2xl space-y-6"
    >
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <h2 className="text-2xl font-bold font-sans tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-violet-400">
          🎮 Խաղի Կանոնները
        </h2>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white bg-slate-800/60 hover:bg-slate-800 p-2 rounded-lg text-sm transition-all"
        >
          Փակել
        </button>
      </div>

      <div className="space-y-4 text-sm leading-relaxed overflow-y-auto max-h-[460px] pr-2">
        <div className="bg-slate-800/40 p-4 rounded-xl border border-teal-500/10 space-y-2">
          <div className="flex items-center gap-2 text-teal-400 font-semibold mb-1">
            <Users size={18} />
            <span>Երկու Խաղացողների Ռեժիմ</span>
          </div>
          <p className="text-slate-300">
            Խաղը նախատեսված է երկու խաղացողների համար։ Խաղացողները պատասխանում են հարցերին հերթով։ Յուրաքանչյուր հարցից հետո հերթը փոխանցվում է մյուս խաղացողին։
          </p>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-violet-500/10 space-y-3">
          <div className="flex items-center gap-2 text-violet-400 font-semibold mb-1">
            <Star size={18} />
            <span>Միավորների Համակարգ</span>
          </div>
          <ul className="list-disc list-inside text-slate-300 space-y-2 pl-1">
            <li>
              <strong className="text-teal-300">Ճիշտ պատասխան՝</strong> +10 միավոր:
            </li>
            <li>
              <strong className="text-yellow-300">Առաջին փորձից ճիշտ պատասխան՝</strong> +5 բոնուսային միավոր:
            </li>
            <li>
              <strong className="text-amber-400">Արագ պատասխան (մինչև 7 վայրկյանում)՝</strong> +5 բոնուսային միավոր:
            </li>
            <li>
              <strong className="text-rose-400">Սխալ պատասխան՝</strong> 0 միավոր։ Սխալի դեպքում ցուցադրվում է իսպաներեն հարցի հայերեն թարգմանությունը և քերականական բացատրությունը՝ սովորելու համար։
            </li>
          </ul>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-orange-500/10 space-y-2">
          <div className="flex items-center gap-2 text-orange-400 font-semibold mb-1">
            <Clock size={18} />
            <span>Արագ Պատասխան և Ժամանակ</span>
          </div>
          <p className="text-slate-300">
            Հարցերին պատասխանելու համար տրվում է ժամանակ։ <strong className="text-orange-300">«Արագ պատասխան»</strong> ռեժիմում յուրաքանչյուր հարցի համար ունեք խիստ սահմանափակ <strong className="text-orange-300">15 վայրկյան</strong>:
          </p>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-emerald-500/10 space-y-2">
          <div className="flex items-center gap-2 text-emerald-400 font-semibold mb-1">
            <Award size={18} />
            <span>🚪 Գաղտնի Դուռ (Streak Challenge)</span>
          </div>
          <p className="text-slate-300">
            Այս ռեժիմում դուռը բացելու համար անհրաժեշտ է անընդմեջ ճիշտ պատասխանել <strong className="text-emerald-300">5 հարցի</strong>։ Եթե թույլ եք տալիս սխալ, բոլոր փականները զրոյանում են, և ստիպված եք սկսել նորից։ Դուռը բացելու դեպքում ստանում եք <strong className="text-emerald-300">+50 բոնուսային միավոր</strong>:
          </p>
        </div>

        <div className="bg-slate-800/40 p-4 rounded-xl border border-pink-500/10 space-y-2">
          <div className="flex items-center gap-2 text-pink-400 font-semibold mb-1">
            <HelpCircle size={18} />
            <span>💡 Օգնություն («50/50»)</span>
          </div>
          <p className="text-slate-300">
            Յուրաքանչյուր հարցի ժամանակ խաղացողը կարող է մեկ անգամ օգտագործել <strong className="text-pink-300">«Օգնություն»</strong> կոճակը։ Այն ավտոմատ կերպով հեռացնում է երկու ակնհայտ սխալ պատասխանները՝ հեշտացնելով ընտրությունը։
          </p>
        </div>
      </div>

      <div className="pt-2 text-center">
        <button
          onClick={onClose}
          className="w-full bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-400 hover:to-violet-500 text-white font-semibold py-3 px-6 rounded-xl shadow-lg transition-all active:scale-98"
        >
          Հասկանալի է, սկսենք խաղը:
        </button>
      </div>
    </motion.div>
  );
};
