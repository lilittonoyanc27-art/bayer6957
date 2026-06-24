/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { BookOpen, Plus, Trash2, Sparkles, PlusCircle, RefreshCw, FileText } from 'lucide-react';
import { DictionaryItem, Question, GameMode, Difficulty } from './types';
import { playSound } from './sound';
import { initialDictionary } from './initialDictionary';

interface TeacherCornerProps {
  onClose: () => void;
  onQuestionsUpdated: () => void;
}

export const TeacherCorner: React.FC<TeacherCornerProps> = ({ onClose, onQuestionsUpdated }) => {
  // --- Dictionary State ---
  const [dictItems, setDictItems] = useState<DictionaryItem[]>([]);
  const [newSpan, setNewSpan] = useState('');
  const [newArm, setNewArm] = useState('');
  const [newTheme, setNewTheme] = useState('Comida');
  const [newExample, setNewExample] = useState('');

  // --- Manual Question State ---
  const [qMode, setQMode] = useState<GameMode>('times_battle');
  const [qSpanish, setQSpanish] = useState('');
  const [qArmTranslation, setQArmTranslation] = useState('');
  const [qOptA, setQOptA] = useState('');
  const [qOptB, setQOptB] = useState('');
  const [qOptC, setQOptC] = useState('');
  const [qOptD, setQOptD] = useState('');
  const [qCorrect, setQCorrect] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [qDifficulty, setQDifficulty] = useState<Difficulty>('easy');
  const [qPoints, setQPoints] = useState(10);

  // --- Custom lists (Saved in LocalStorage) ---
  const [customQuestions, setCustomQuestions] = useState<Question[]>([]);
  const [activeTab, setActiveTab] = useState<'dictionary' | 'manual_question' | 'browse_custom'>('dictionary');
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    // 1. Load Dictionary
    const savedDict = localStorage.getItem('desafio_dictionary');
    if (savedDict) {
      try {
        setDictItems(JSON.parse(savedDict));
      } catch (e) {
        setDictItems(initialDictionary);
      }
    } else {
      setDictItems(initialDictionary);
      localStorage.setItem('desafio_dictionary', JSON.stringify(initialDictionary));
    }

    // 2. Load Custom Questions
    const savedCustomQ = localStorage.getItem('desafio_custom_questions');
    if (savedCustomQ) {
      try {
        setCustomQuestions(JSON.parse(savedCustomQ));
      } catch (e) {
        setCustomQuestions([]);
      }
    }
  }, []);

  const triggerNotice = (msg: string) => {
    setNotice(msg);
    setTimeout(() => {
      setNotice(null);
    }, 4500);
  };

  // --- Add Word ---
  const handleAddWord = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSpan.trim() || !newArm.trim()) {
      alert('Խնդրում ենք լրացնել իսպաներեն բառը և հայերեն թարգմանությունը:');
      return;
    }

    const newItem: DictionaryItem = {
      id: 'custom_dict_' + Date.now(),
      spanish: newSpan.trim().toLowerCase(),
      armenian: newArm.trim().toLowerCase(),
      theme: newTheme.trim() || 'Ընդհանուր',
      example: newExample.trim() || 'No hay ejemplo disponible.'
    };

    const updated = [newItem, ...dictItems];
    setDictItems(updated);
    localStorage.setItem('desafio_dictionary', JSON.stringify(updated));

    setNewSpan('');
    setNewArm('');
    setNewExample('');
    playSound('correct');
    triggerNotice('Բառը հաջողությամբ ավելացվել է բառարանին!');
  };

  // --- Delete Word ---
  const handleDeleteWord = (id: string) => {
    const updated = dictItems.filter(item => item.id !== id);
    setDictItems(updated);
    localStorage.setItem('desafio_dictionary', JSON.stringify(updated));
    playSound('lock-reset');
  };

  // --- Auto-Generate Questions from current Dictionary ---
  const handleAutoGenerateQuestions = () => {
    playSound('unlock');
    let generatedCount = 0;
    const newGenQuestions: Question[] = [];

    // Fallback options to shuffle in so there are always 4 choices
    const armFallbacks = [
      'աղցան', 'քաղաք', 'վայր', 'գնացք', 'ծառ', 'գիրք', 'հյուրանոց', 'դեղատուն', 
      'մեքենա', 'ճամպրուկ', 'նախաճաշ', 'կաթ', 'խնձոր', 'կատու', 'շուն', 'գրիչ'
    ];
    
    const spanFallbacks = [
      'libro', 'mesa', 'coche', 'playa', 'gato', 'perro', 'tren', 'comida', 
      'aeropuerto', 'maleta', 'reloj', 'carta', 'bolígrafo', 'manzana'
    ];

    dictItems.forEach((item) => {
      // Check if we already generated a translation question for this word in customs
      const exists = customQuestions.some(
        cq => cq.id === 'auto_tr_' + item.id || cq.id === 'auto_ex_' + item.id
      );
      if (exists) return;

      // 1. Generate Translation Question (What is translating spanish word...?)
      const armCorrect = item.armenian;
      // Get other random armenian translations
      const filteredArm = dictItems
        .filter(d => d.id !== item.id)
        .map(d => d.armenian)
        .concat(armFallbacks)
        .filter((val, idx, self) => self.indexOf(val) === idx && val !== armCorrect);
      
      const shuffledArm = [...filteredArm].sort(() => 0.5 - Math.random()).slice(0, 3);
      const armOptions = [armCorrect, ...shuffledArm].sort(() => 0.5 - Math.random());

      const qTranslation: Question = {
        id: 'auto_tr_' + item.id,
        mode: 'who_am_i',
        question: `¿Qué significa la palabra española "${item.spanish}" en armenio?`,
        translation: `Ի՞նչ է նշանակում իսպաներեն «${item.spanish}» բառը հայերենում։`,
        options: armOptions,
        correctAnswer: armCorrect,
        explanation: `«${item.spanish}» իսպաներեն բառը հայերենում նշանակում է «${item.armenian}»:`,
        points: 10,
        difficulty: 'easy'
      };

      newGenQuestions.push(qTranslation);
      generatedCount++;

      // 2. Generate Example Sentence Question if there is a real example and it has the word in it
      const hasWord = item.example.toLowerCase().includes(item.spanish.toLowerCase());
      if (hasWord && item.example.trim().length > 15) {
        // Substitute word with a blank ______
        const regex = new RegExp(item.spanish, 'gi');
        const blankedExample = item.example.replace(regex, '______');
        
        const spanCorrect = item.spanish;
        const filteredSpan = dictItems
          .filter(d => d.id !== item.id)
          .map(d => d.spanish)
          .concat(spanFallbacks)
          .filter((val, idx, self) => self.indexOf(val) === idx && val !== spanCorrect);

        const shuffledSpan = [...filteredSpan].sort(() => 0.5 - Math.random()).slice(0, 3);
        const spanOptions = [spanCorrect, ...shuffledSpan].sort(() => 0.5 - Math.random());

        const qExample: Question = {
          id: 'auto_ex_' + item.id,
          mode: 'times_battle',
          question: `Completa la frase: "${blankedExample}"`,
          translation: `Լրացրո՛ւ նախադասությունը՝ ընտրելով համապատասխան բառը.`,
          options: spanOptions,
          correctAnswer: spanCorrect,
          explanation: `Ճիշտ նախադասությունն է՝ «${item.example}» (բնօրինակ բառը՝ «${item.spanish}»):`,
          points: 10,
          difficulty: 'medium'
        };

        newGenQuestions.push(qExample);
        generatedCount++;
      }
    });

    if (generatedCount === 0) {
      playSound('wrong');
      triggerNotice('Նոր բառեր չկան, որոնցից հարցեր չի գեներացվել: Ավելացրե՛ք նոր բառեր!');
      return;
    }

    const updatedQuestions = [...newGenQuestions, ...customQuestions];
    setCustomQuestions(updatedQuestions);
    localStorage.setItem('desafio_custom_questions', JSON.stringify(updatedQuestions));
    onQuestionsUpdated();
    playSound('victory');
    triggerNotice(`Հաջողությամբ գեներացվեց ${generatedCount} նոր խաղային հարց բառարանի հիման վրա! 🎉`);
  };

  // --- Manual Question Add ---
  const handleAddManualQuestion = (e: React.FormEvent) => {
    e.preventDefault();
    if (!qSpanish.trim() || !qArmTranslation.trim() || !qOptA.trim() || !qOptB.trim() || !qCorrect.trim()) {
      alert('Խնդրում ենք լրացնել հարցը, թարգմանությունը, տարբերակները և ճիշտ պատասխանը:');
      return;
    }

    const options = [qOptA.trim(), qOptB.trim(), qOptC.trim() || 'ninguno', qOptD.trim() || 'otro'].filter(o => o.length > 0);

    const newQuestion: Question = {
      id: 'manual_q_' + Date.now(),
      mode: qMode,
      question: qSpanish,
      translation: qArmTranslation,
      options: options,
      correctAnswer: qCorrect.trim(),
      explanation: qExplanation.trim() || 'Ճիշտ պատասխանն է ' + qCorrect,
      points: qPoints || 10,
      difficulty: qDifficulty
    };

    const updated = [newQuestion, ...customQuestions];
    setCustomQuestions(updated);
    localStorage.setItem('desafio_custom_questions', JSON.stringify(updated));
    onQuestionsUpdated();

    // Reset Form
    setQSpanish('');
    setQArmTranslation('');
    setQOptA('');
    setQOptB('');
    setQOptC('');
    setQOptD('');
    setQCorrect('');
    setQExplanation('');
    playSound('correct');
    triggerNotice('Ձեր սեփական հարցը հաջողությամբ ավելացվել է խաղի հարցաշարին!');
  };

  // --- Delete Custom Question ---
  const handleDeleteCustomQ = (id: string) => {
    const updated = customQuestions.filter(q => q.id !== id);
    setCustomQuestions(updated);
    localStorage.setItem('desafio_custom_questions', JSON.stringify(updated));
    onQuestionsUpdated();
    playSound('lock-reset');
    triggerNotice('Հարցը հեռացվեց:');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 15 }}
      className="bg-slate-950 border border-teal-500/30 rounded-2xl p-6 text-slate-100 max-w-3xl mx-auto shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h2 className="text-2xl font-bold font-sans flex items-center gap-2 text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-emerald-400">
            <BookOpen size={24} className="text-teal-400" />
            Ուսուցչի Անկյուն / Dashboard
          </h2>
          <p className="text-xs text-slate-400 mt-1 font-mono">
            Ավելացրե՛ք սեփական հարցեր, բառարաններ և ավտոմատ գեներացրեք առաջադրանքներ
          </p>
        </div>
        <button
          onClick={onClose}
          className="text-slate-400 hover:text-white bg-slate-900 border border-slate-800 p-2 rounded-lg text-sm transition-all"
        >
          Փակել
        </button>
      </div>

      {/* Notice Banner */}
      {notice && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-teal-950/70 border border-teal-500/40 text-teal-200 px-4 py-3 rounded-xl text-xs flex items-center gap-2"
        >
          <Sparkles size={16} className="text-teal-400 animate-bounce" />
          <span>{notice}</span>
        </motion.div>
      )}

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-slate-850 pb-2">
        <button
          onClick={() => { playSound('click'); setActiveTab('dictionary'); }}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'dictionary'
              ? 'bg-teal-900/60 text-teal-300 border border-teal-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          📖 Բառարան և Գեներատոր
        </button>
        <button
          onClick={() => { playSound('click'); setActiveTab('manual_question'); }}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all ${
            activeTab === 'manual_question'
              ? 'bg-teal-900/60 text-teal-300 border border-teal-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          ➕ Ավելացնել Հարց Մանուալ
        </button>
        <button
          onClick={() => { playSound('click'); setActiveTab('browse_custom'); }}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
            activeTab === 'browse_custom'
              ? 'bg-teal-900/60 text-teal-300 border border-teal-500/20'
              : 'text-slate-400 hover:text-white hover:bg-slate-900'
          }`}
        >
          <FileText size={13} />
          Իմ Ավելացրած Հարցերը ({customQuestions.length})
        </button>
      </div>

      {/* Tab 1: Dictionary & Auto-Generator */}
      {activeTab === 'dictionary' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Form */}
            <form onSubmit={handleAddWord} className="space-y-4 bg-slate-900/40 p-4 rounded-xl border border-slate-800">
              <h3 className="text-sm font-semibold text-teal-300">Ավելացնել Նոր Բառ բառարանում</h3>
              
              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-mono">Իսպաներեն Բառը</label>
                <input
                  type="text"
                  placeholder="Ej. manzana"
                  value={newSpan}
                  onChange={(e) => setNewSpan(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2 text-sm focus:outline-none focus:border-teal-500 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-mono font-sans">Հայերեն Թարգմանությունը</label>
                <input
                  type="text"
                  placeholder="Օր. խնձոր"
                  value={newArm}
                  onChange={(e) => setNewArm(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2 text-sm focus:outline-none focus:border-teal-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-mono">Թեմա (Կատեգորիա)</label>
                <select
                  value={newTheme}
                  onChange={(e) => setNewTheme(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2 text-sm focus:outline-none focus:border-teal-500"
                >
                  <option value="Comida">Comida (Սնունդ)</option>
                  <option value="Viaje">Viaje (Ճանապարհորդություն)</option>
                  <option value="Escuela">Escuela (Դպրոց)</option>
                  <option value="Animales">Animales (Կենդանիներ)</option>
                  <option value="Profesiones">Profesiones (Մասնագիտություններ)</option>
                  <option value="General">General (Ընդհանուր)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[11px] text-slate-400 font-mono">Օրինակ Նախադասություն (իսպաներենով և թարգմանությամբ)</label>
                <textarea
                  placeholder="Ej. Me gusta comer una manzana roja. (Ես սիրում եմ ուտել կարմիր խնձոր:)"
                  value={newExample}
                  onChange={(e) => setNewExample(e.target.value)}
                  rows={2}
                  className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2 text-xs focus:outline-none focus:border-teal-500"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold py-2 rounded-lg text-xs flex items-center justify-center gap-1.5 shadow-lg shadow-teal-900/25 transition-all"
              >
                <Plus size={14} />
                Ավելացնել Բառարանին
              </button>
            </form>

            {/* Generator Action & Live dictionary list */}
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-teal-950/30 to-violet-950/20 p-4 rounded-xl border border-teal-500/20 space-y-3">
                <h3 className="text-sm font-semibold text-teal-300 flex items-center gap-1.5">
                  <Sparkles size={16} className="text-yellow-400" />
                  Ավտոմատ Քուիզ Գեներատոր
                </h3>
                <p className="text-xs text-slate-400 leading-relaxed">
                  Սեղմելով այս կոճակը, խաղը վերլուծում է կայուն բառարանի բառերը և
                  <strong className="text-teal-300"> ավտոմատ ստեղծում </strong> քերականական և բառապաշարային հարցեր 4 տարբերակներով և բացատրություններով:
                </p>
                <button
                  onClick={handleAutoGenerateQuestions}
                  className="w-full bg-gradient-to-r from-teal-500 to-violet-600 hover:from-teal-400 hover:to-violet-500 text-white text-xs font-bold py-2.5 px-4 rounded-lg flex items-center justify-center gap-2 shadow-lg transition-all"
                >
                  <RefreshCw size={14} className="animate-spin-slow" />
                  Գեներացնել Նոր Հարցեր Բառարանից
                </button>
              </div>

              {/* Word List */}
              <div className="space-y-2">
                <h4 className="text-xs font-semibold text-slate-400 flex justify-between">
                  <span>Բառերի Ցանկ ({dictItems.length})</span>
                  <span className="text-[10px] font-mono text-slate-500">Ջնջելի են</span>
                </h4>
                <div className="space-y-1.5 max-h-[220px] overflow-y-auto pr-2">
                  {dictItems.map((item) => (
                    <div key={item.id} className="bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 flex items-start justify-between gap-2 text-xs">
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2">
                          <strong className="text-teal-300 font-mono text-sm">{item.spanish}</strong>
                          <span className="text-slate-500">→</span>
                          <span className="text-slate-300 font-semibold">{item.armenian}</span>
                        </div>
                        <span className="text-[10px] text-violet-400 font-mono">{item.theme}</span>
                        <p className="text-[10px] text-slate-400 line-clamp-1 italic">{item.example}</p>
                      </div>
                      <button
                        onClick={() => handleDeleteWord(item.id)}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded hover:bg-slate-800 transition-all ml-auto"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tab 2: Manual Question Creator */}
      {activeTab === 'manual_question' && (
        <form onSubmit={handleAddManualQuestion} className="space-y-4 bg-slate-900/40 p-5 rounded-xl border border-slate-800 text-xs">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Խաղի Ռեժիմ</label>
              <select
                value={qMode}
                onChange={(e) => setQMode(e.target.value as GameMode)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500 text-xs"
              >
                <option value="times_battle">Ժամանակների մարտ (Batalla de tiempos)</option>
                <option value="imperativo_challenge">Հրամայական հրամաններ (Imperativo Challenge)</option>
                <option value="travel_espana">Ճանապարհորդություն Իսպանիայում (Viaje a España)</option>
                <option value="error_detective">Սխալների դետեկտիվ (Detective de errores)</option>
                <option value="who_am_i">Ո՞վ եմ ես (¿Quién soy? / Լեքսիկա)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Բարդության Աստիճան</label>
              <select
                value={qDifficulty}
                onChange={(e) => setQDifficulty(e.target.value as Difficulty)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500 text-xs"
              >
                <option value="easy">Հեշտ (A1)</option>
                <option value="medium">Միջին (A1-A2)</option>
                <option value="hard">Դժվար (A2)</option>
              </select>
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-slate-400 font-semibold">Հարցը (իսպաներեն տարբերակը)</label>
              <input
                type="text"
                placeholder="Ej. ¿Cómo se dice 'hola' en armenio?"
                value={qSpanish}
                onChange={(e) => setQSpanish(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-slate-400 font-semibold">Հայերեն Թարգմանությունը</label>
              <input
                type="text"
                placeholder="Օր. Ինչպե՞ս է թարգմանվում 'hola' բառը հայերենում:"
                value={qArmTranslation}
                onChange={(e) => setQArmTranslation(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Տարբերակ A (Իսպաներեն)</label>
              <input
                type="text"
                placeholder="Ej. hola"
                value={qOptA}
                onChange={(e) => setQOptA(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Տարբերակ B (Իսպաներեն)</label>
              <input
                type="text"
                placeholder="Ej. adiós"
                value={qOptB}
                onChange={(e) => setQOptB(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Տարբերակ C (Ընտրովի)</label>
              <input
                type="text"
                placeholder="Ej. gracias"
                value={qOptC}
                onChange={(e) => setQOptC(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Տարբերակ D (Ընտրովի)</label>
              <input
                type="text"
                placeholder="Ej. por favor"
                value={qOptD}
                onChange={(e) => setQOptD(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-teal-400 font-bold">ՃԻՇՏ ՊԱՏԱՍԽԱՆԸ (ամբողջովին նույնական վերևի մուտքագրածին)</label>
              <input
                type="text"
                placeholder="Ej. hola"
                value={qCorrect}
                onChange={(e) => setQCorrect(e.target.value)}
                className="w-full bg-slate-950 border border-teal-500/50 text-slate-100 rounded-lg p-2.5 focus:outline-none font-semibold text-teal-300"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-400 font-semibold">Տրվող միավորները</label>
              <input
                type="number"
                value={qPoints}
                onChange={(e) => setQPoints(Number(e.target.value))}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="space-y-1 md:col-span-2">
              <label className="text-slate-400 font-semibold">Ճիշտ պատասխանի հայերեն բացատրությունը (սխալվելիս ցուցադրելու համար)</label>
              <textarea
                placeholder="Օր. «hola» իսպաներեն նշանակում է «բարև», իսկ «adiós»-ը՝ «հաջողություն»:"
                value={qExplanation}
                onChange={(e) => setQExplanation(e.target.value)}
                rows={2}
                className="w-full bg-slate-950 border border-slate-800 text-slate-100 rounded-lg p-2.5 focus:outline-none focus:border-teal-500"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg transition-all"
          >
            ➕ Ավելացնել Հարցը Բանկին
          </button>
        </form>
      )}

      {/* Tab 3: Browse Added Custom Questions */}
      {activeTab === 'browse_custom' && (
        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-teal-300">Իմ կողմից ստեղծված հարցերը ({customQuestions.length})</h3>
          
          {customQuestions.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/20 rounded-xl border border-dashed border-slate-800 text-slate-400 text-xs">
              Դեռ ոչ մի սեփական հարց չի ստեղծվել։ Ավելացրե՛ք դրանց բառարանի կամ մանուալ ձևի միջոցով:
            </div>
          ) : (
            <div className="space-y-2 max-h-[350px] overflow-y-auto pr-2">
              {customQuestions.map((q) => (
                <div key={q.id} className="bg-slate-900/50 border border-slate-800 p-3 rounded-xl flex items-start justify-between gap-3 text-xs">
                  <div className="space-y-1 leading-relaxed">
                    <div className="flex gap-2 text-[10px] items-center">
                      <span className="bg-slate-800 border border-slate-700 px-2 py-0.5 rounded text-slate-400 lowercase font-mono">
                        {q.mode}
                      </span>
                      <span className="text-yellow-400 font-mono">+{q.points} pt</span>
                      <span className="bg-slate-800 text-slate-400 px-1.5 py-0.5 rounded text-[9px]">
                        {q.difficulty}
                      </span>
                    </div>
                    <div>
                      <strong className="text-teal-300 font-medium font-mono text-sm">{q.question}</strong>
                    </div>
                    <div className="text-slate-450 italic">{q.translation}</div>
                    <div className="text-slate-400 font-mono flex flex-wrap gap-1 mt-1 font-sans">
                      {q.options.map((opt, oIdx) => (
                        <span key={oIdx} className={`px-2 py-0.5 rounded-full border text-[10px] ${
                          opt === q.correctAnswer
                            ? 'bg-emerald-950/40 text-emerald-400 border-emerald-500/20 font-semibold'
                            : 'bg-slate-900 text-slate-500 border-slate-805'
                        }`}>
                          {opt}
                        </span>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-500 mt-1 font-sans"><span className="text-teal-500">Բացատրություն՝</span> {q.explanation}</p>
                  </div>

                  <button
                    onClick={() => handleDeleteCustomQ(q.id)}
                    className="text-slate-500 hover:text-rose-500 p-1 rounded hover:bg-slate-800 transition-all self-start"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </motion.div>
  );
};
