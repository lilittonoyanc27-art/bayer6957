/**
 * @license
 * SPDX-License-Identifier: Apache-2.5
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Trophy, Play, Settings, HelpCircle, Sparkles, Clock, 
  Lock, Unlock, ArrowRight, BookOpen, RotateCcw,
  CheckCircle, X, Users, RefreshCw
} from 'lucide-react';

import { allQuestions } from './questions';
import { playSound } from './sound';
import { RulesTab } from './RulesTab';
import { LeaderboardTab } from './LeaderboardTab';
import { TeacherCorner } from './TeacherCorner';
import { Question, Player, GameMode, Difficulty } from './types';

export default function App() {
  // --- Game State Phases ---
  // 'menu' | 'setup' | 'playing' | 'game_over'
  const [phase, setPhase] = useState<'menu' | 'setup' | 'playing' | 'game_over'>('menu');
  const [activeOverlay, setActiveOverlay] = useState<'rules' | 'leaderboard' | 'teacher' | null>(null);

  // --- Dynamic Questions State ---
  const [questionsPool, setQuestionsPool] = useState<Question[]>(allQuestions);

  // --- Game Settings ---
  const [gameMode, setGameMode] = useState<GameMode | 'all'>('all');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [roundsCount, setRoundsCount] = useState<number>(10); // Number of questions in standard game

  // --- Players State ---
  const [players, setPlayers] = useState<Player[]>([
    { id: 1, name: 'Խաղացող 1', avatar: '🦁', color: 'from-amber-500 to-rose-500', score: 0, streak: 0, correctAnswersCount: 0 },
    { id: 2, name: 'Խաղացող 2', avatar: '🦊', color: 'from-indigo-500 to-cyan-500', score: 0, streak: 0, correctAnswersCount: 0 },
  ]);
  const [p1Name, setP1Name] = useState('Խաղացող 1');
  const [p2Name, setP2Name] = useState('Խաղացող 2');
  const [p1Avatar, setP1Avatar] = useState('🦁');
  const [p2Avatar, setP2Avatar] = useState('🦊');

  // --- Match State ---
  const [activePlayerId, setActivePlayerId] = useState<1 | 2>(1);
  const [gameQuestions, setGameQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [hasAnswered, setHasAnswered] = useState<boolean>(false);
  const [attempts, setAttempts] = useState<number>(1);
  const [isCorrectFirstTry, setIsCorrectFirstTry] = useState<boolean>(true);
  
  // --- Timer State ---
  const [timeLeft, setTimeLeft] = useState<number>(30);
  const [timerMax, setTimerMax] = useState<number>(30);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- Secret Door lock State ---
  // streak level: 0 to 5. Needs 5 correct answers in a row to unlock the door
  const [doorStreak, setDoorStreak] = useState<number>(0);

  // --- Help (50/50) State ---
  const [fiftyFiftyUsed, setFiftyFiftyUsed] = useState<boolean>(false);
  const [hiddenOptions, setHiddenOptions] = useState<string[]>([]);

  // --- Score distribution breakdown state for current question ---
  const [scoreNotification, setScoreNotification] = useState<{
    points: number;
    base: boolean;
    firstTry: boolean;
    speed: boolean;
  } | null>(null);

  const avatarsList = ['🦁', '🦊', '🥷', '👽', '🎮', '🚀', '🐉', '🦸', '🤖', '🌟', '🤠', '🎧'];

  // Initialize pool with custom questions from localStorage if they exist
  const loadCustomPool = () => {
    const savedCustom = localStorage.getItem('desafio_custom_questions');
    let mergedPool = [...allQuestions];
    if (savedCustom) {
      try {
        const parsed: Question[] = JSON.parse(savedCustom);
        mergedPool = [...parsed, ...allQuestions];
      } catch (e) {
        console.error(e);
      }
    }
    setQuestionsPool(mergedPool);
  };

  useEffect(() => {
    loadCustomPool();
  }, []);

  // Timer logic
  useEffect(() => {
    if (timerActive && timeLeft > 0) {
      timerIntervalRef.current = setTimeout(() => {
        setTimeLeft((prev) => {
          if (prev <= 4 && prev > 1) {
            playSound('tick'); // retro warning tick sound as time runs low
          }
          if (prev <= 1) {
            // Time Out!
            handleTimeOut();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerIntervalRef.current) {
        clearTimeout(timerIntervalRef.current);
      }
    };
  }, [timerActive, timeLeft]);

  // Handle timeout condition
  const handleTimeOut = () => {
    playSound('wrong');
    setHasAnswered(true);
    setAttempts(0);
    setSelectedAnswer(''); // None selected
    // Reset streak
    if (gameMode === 'secret_door') {
      playSound('lock-reset');
      setDoorStreak(0);
    }
    
    // Update player stats for this turn (no score change)
    setPlayers(prev => prev.map(p => {
      if (p.id === activePlayerId) {
        return { ...p, streak: 0 };
      }
      return p;
    }));
  };

  // --- Start Game Config and Mix questions ---
  const handleStartGameSetup = () => {
    playSound('click');
    setPhase('setup');
  };

  const handleLaunchGame = () => {
    playSound('correct');
    
    // Apply Player settings
    const updatedPlayers: Player[] = [
      { id: 1, name: p1Name.trim() || 'Խաղացող 1', avatar: p1Avatar, color: 'from-amber-400 to-rose-500', score: 0, streak: 0, correctAnswersCount: 0 },
      { id: 2, name: p2Name.trim() || 'Խաղացող 2', avatar: p2Avatar, color: 'from-indigo-500 to-cyan-500', score: 0, streak: 0, correctAnswersCount: 0 },
    ];
    setPlayers(updatedPlayers);

    // Filter questions based on settings
    let filtered = [...questionsPool];
    
    // If selected specific mode
    if (gameMode !== 'all') {
      filtered = filtered.filter(q => q.mode === gameMode);
    } else {
      // In 'all' mode, omit story_dice or others if people want standard questions, or let it slide
    }

    // Filter by difficulty
    if (difficulty !== 'all') {
      filtered = filtered.filter(q => q.difficulty === difficulty);
    }

    // fallback check if pool is empty
    if (filtered.length === 0) {
      alert('Ընտրված բնութագրերով հարցեր չեն գտնվել: Խնդրում ենք փոխել կարգավորումները:');
      return;
    }

    // Shuffle questions
    const shuffled = filtered.sort(() => 0.5 - Math.random());
    
    // Determine limit
    const gameQ = shuffled.slice(0, gameMode === 'secret_door' ? 25 : roundsCount);
    
    setGameQuestions(gameQ);
    setCurrentQuestionIndex(0);
    setActivePlayerId(1);
    setDoorStreak(0);
    setPhase('playing');
    setupQuestion(gameQ[0]);
  };

  // Setup state for new question
  const setupQuestion = (q: Question) => {
    setSelectedAnswer(null);
    setHasAnswered(false);
    setAttempts(1);
    setIsCorrectFirstTry(true);
    setFiftyFiftyUsed(false);
    setHiddenOptions([]);
    setScoreNotification(null);

    // Setup Timer
    const isRapid = gameMode === 'rapid_response' || q.mode === 'rapid_response';
    const limit = isRapid ? 15 : 30;
    setTimerMax(limit);
    setTimeLeft(limit);
    setTimerActive(false);
  };

  // --- Help Button: Removes 2 wrong options ---
  const handleFiftyFifty = () => {
    if (fiftyFiftyUsed || hasAnswered) return;
    playSound('unlock');
    
    const activeQ = gameQuestions[currentQuestionIndex];
    if (!activeQ) return;

    // Filter out the correct option
    const wrongOptions = activeQ.options.filter(o => o !== activeQ.correctAnswer);
    // Shuffle and pick exactly two to hide
    const toHide = wrongOptions.sort(() => 0.5 - Math.random()).slice(0, 2);
    
    setHiddenOptions(toHide);
    setFiftyFiftyUsed(true);
  };

  // --- Click Answer Option ---
  const handleOptionClick = (option: string) => {
    if (hasAnswered) return;

    const activeQ = gameQuestions[currentQuestionIndex];
    if (!activeQ) return;

    if (option === activeQ.correctAnswer) {
      // CORRECT!
      playSound('correct');
      setTimerActive(false);
      setHasAnswered(true);

      // Score Calculation
      let gained = 10; // Base score
      let gotFirstTry = false;
      let gotSpeedBonus = false;

      // First Try Bonus (+5)
      if (isCorrectFirstTry) {
        gained += 5;
        gotFirstTry = true;
      }

      // Speed Bonus (+5 if answered in first 7 seconds)
      const elapsed = timerMax - timeLeft;
      if (elapsed <= 7) {
        gained += 5;
        gotSpeedBonus = true;
      }

      setScoreNotification({
        points: gained,
        base: true,
        firstTry: gotFirstTry,
        speed: gotSpeedBonus
      });

      // Update Player scores and streaks
      setPlayers(prev => prev.map(p => {
        if (p.id === activePlayerId) {
          const newStreak = p.streak + 1;
          return {
            ...p,
            score: p.score + gained,
            streak: newStreak,
            correctAnswersCount: p.correctAnswersCount + 1
          };
        }
        return p;
      }));

      // If 'secret_door' mode, advance lock
      if (gameMode === 'secret_door') {
        const nextDoorStreak = doorStreak + 1;
        setDoorStreak(nextDoorStreak);
        
        if (nextDoorStreak >= 5) {
          // Unlock bonus
          playSound('victory');
          setPlayers(prev => prev.map(p => {
            if (p.id === activePlayerId) {
              return { ...p, score: p.score + 50 };
            }
            return p;
          }));
        }
      }

    } else {
      // WRONG!
      playSound('wrong');
      // Mark first try as false, hide selected wrong option
      setIsCorrectFirstTry(false);
      setAttempts(prev => prev - 1);
      
      // Reset streak inside secret door
      if (gameMode === 'secret_door') {
        playSound('lock-reset');
        setDoorStreak(0);
      }

      // Mark question as completed (students get 1 attempt and turn passes, or they can try again with 0 points)
      // We show explanation immediately in Armenian and mark as answered with 0 pts
      setTimerActive(false);
      setHasAnswered(true);
      setSelectedAnswer(option);

      setPlayers(prev => prev.map(p => {
        if (p.id === activePlayerId) {
          return { ...p, streak: 0 };
        }
        return p;
      }));
    }
  };

  // --- Next Question Trigger ---
  const handleNextQuestion = () => {
    playSound('click');

    const nextIndex = currentQuestionIndex + 1;
    const totalCount = gameQuestions.length;

    // Check if game is completely finished
    if (nextIndex >= totalCount || (gameMode === 'secret_door' && doorStreak >= 5)) {
      handleGameOver();
      return;
    }

    // Advance turn to next player
    setActivePlayerId((prev) => (prev === 1 ? 2 : 1));
    setCurrentQuestionIndex(nextIndex);
    setupQuestion(gameQuestions[nextIndex]);
  };

  // --- Game Over flow - Save to history ---
  const handleGameOver = () => {
    setTimerActive(false);
    playSound('victory');
    setPhase('game_over');

    // Save match to local storage history
    const player1 = players[0];
    const player2 = players[1];
    
    let winner = player1;
    let loser = player2;
    if (player2.score > player1.score) {
      winner = player2;
      loser = player1;
    }

    const matchRecord = {
      date: new Date().toISOString(),
      winnerName: winner.name,
      winnerScore: winner.score,
      loserName: loser.name,
      loserScore: loser.score,
      difficulty: difficulty,
      modeName: gameMode === 'all' ? 'Բոլորը միասին' : getModeArmenianName(gameMode)
    };

    const saved = localStorage.getItem('desafio_match_history');
    let historyList = [];
    if (saved) {
      try {
        historyList = JSON.parse(saved);
      } catch (e) {}
    }
    historyList = [matchRecord, ...historyList].slice(0, 30); // keep last 30
    localStorage.setItem('desafio_match_history', JSON.stringify(historyList));
  };

  // Return to main menu
  const resetToMenu = () => {
    playSound('lock-reset');
    setPhase('menu');
  };

  const getModeArmenianName = (mode: GameMode) => {
    switch (mode) {
      case 'times_battle': return 'Ժամանակների մարտ';
      case 'imperativo_challenge': return 'Հրամայական հրամաններ';
      case 'travel_espana': return 'Ճանապարհորդություն Իսպանիայում';
      case 'error_detective': return 'Սխալների դետեկտիվ';
      case 'secret_door': return 'Գաղտնի դուռ';
      case 'rapid_response': return 'Արագ պատասխան';
      case 'who_am_i': return 'Ո՞վ եմ ես';
      case 'story_dice': return 'Պատմության խորանարդիկներ';
      default: return 'Խաղային փուլ';
    }
  };

  const getDifficultyArmenianName = (diff: Difficulty) => {
    switch (diff) {
      case 'easy': return 'Հեշտ';
      case 'medium': return 'Միջին';
      case 'hard': return 'Դժվար';
    }
  };

  const handleOverlayClose = () => {
    setActiveOverlay(null);
    playSound('click');
  };

  const handleQuestionsPoolUpdated = () => {
    loadCustomPool();
  };

  return (
    <div id="game-app-stage" className="min-h-screen bg-[#0F172A] flex flex-col items-center justify-center p-4 sm:p-6 md:p-8 selection:bg-yellow-400 selection:text-slate-950 relative overflow-hidden font-sans text-white">
      
      {/* Visual background elements */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-yellow-500/5 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-rose-500/5 rounded-full blur-3xl -z-10 pointer-events-none animate-pulse" style={{ animationDuration: '6s' }} />

      <div className="w-full max-w-5xl flex flex-col space-y-6 z-10">
        
        {/* TOP COMPACT BRAND HEADER */}
        <header className="flex flex-col md:flex-row justify-between items-center bg-[#1e293b]/40 border border-slate-700/50 backdrop-blur-md p-6 rounded-3xl gap-4">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-yellow-400 flex items-center justify-center transform rotate-3 shadow-[4px_4px_0px_0px_rgba(234,179,8,0.3)] shrink-0 select-none">
              <span className="text-2xl sm:text-3xl text-black font-black font-sans">ES</span>
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tighter italic text-yellow-400 select-none">
                Իսպաներենի Մենամարտ
              </h1>
              <p className="text-[10px] sm:text-xs text-slate-400 font-medium uppercase tracking-[0.2em] mt-0.5 select-none">
                DESAFÍO DE ESPAÑOL • A1-A2 Level
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 justify-center">
            <button
              onClick={() => { playSound('click'); setActiveOverlay('rules'); }}
              className="text-xs bg-[#1e293b]/80 hover:text-white hover:bg-slate-700 text-slate-300 py-2 px-4 rounded-xl border border-slate-750 transition-colors font-bold cursor-pointer"
            >
              Կանոններ
            </button>
            <button
              onClick={() => { playSound('click'); setActiveOverlay('leaderboard'); }}
              className="text-xs bg-[#1e293b]/80 hover:text-white hover:bg-slate-700 text-slate-300 py-2 px-4 rounded-xl border border-slate-750 transition-colors font-bold cursor-pointer"
            >
              Արդյունքներ
            </button>
            <button
              onClick={() => { playSound('click'); setActiveOverlay('teacher'); }}
              className="text-xs bg-teal-950/60 hover:bg-teal-900 border border-teal-500/20 text-teal-300 py-2 px-4 rounded-xl transition-colors font-bold cursor-pointer"
            >
              🎓 Ուսուցչի Անկյուն
            </button>
          </div>
        </header>

        {/* OVERLAYS SYSTEM */}
        <AnimatePresence mode="wait">
          {activeOverlay === 'rules' && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <RulesTab onClose={handleOverlayClose} />
            </div>
          )}

          {activeOverlay === 'leaderboard' && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm">
              <LeaderboardTab onClose={handleOverlayClose} />
            </div>
          )}

          {activeOverlay === 'teacher' && (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50 backdrop-blur-sm overflow-y-auto">
              <div className="my-8 w-full">
                <TeacherCorner 
                  onClose={handleOverlayClose} 
                  onQuestionsUpdated={handleQuestionsPoolUpdated}
                />
              </div>
            </div>
          )}
        </AnimatePresence>

        {/* GAME CARDS ENGINE SWITCH */}
        <div className="min-h-[500px]">
          <AnimatePresence mode="wait">
            
            {/* 1. MAIN MENU SCREEN */}
            {phase === 'menu' && (
              <motion.div
                key="menu-screen"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                className="bg-[#1e293b]/40 border-2 border-slate-750 p-8 sm:p-14 rounded-[32px] text-center space-y-8 flex flex-col justify-center py-16 backdrop-blur-sm relative overflow-hidden shadow-2xl"
              >
                <div className="space-y-3 relative z-10">
                  <div className="inline-block bg-yellow-400 text-black font-black text-xs uppercase px-4 py-1.5 rounded-full tracking-wider animate-pulse select-none">
                    🇪🇸 ԵՐԿՈՒ ԽԱՂԱՑՈՂ • A1-A2 LEVEL 🇪🇸
                  </div>
                  <h2 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter text-yellow-400 leading-tight">
                    Իսպաներենի Մենամարտ
                  </h2>
                  <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed font-medium">
                    Բարև՛, 14-ամյա պատանիներ: Պատրա՞ստ եք իսպանական մեծ մարտահրավերին։ Ստուգե՛ք ձեր քերականությունը, հաղթե՛ք ռեժիմներում և անցե՛ք գաղտնի դռնով՝ ստանալով ռեկորդներ:
                  </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center items-center max-w-md mx-auto relative z-10">
                  <button
                    onClick={handleStartGameSetup}
                    id="btn-start-lobby"
                    className="w-full bg-yellow-400 hover:bg-yellow-350 text-black font-black uppercase tracking-widest italic py-4 px-8 rounded-2xl shadow-xl shadow-yellow-400/20 flex items-center justify-center gap-2 transition-all active:scale-98 text-base cursor-pointer"
                  >
                    <Play size={20} fill="currentColor" />
                    Սկսել Խաղը
                  </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto pt-8 border-t border-slate-700/60 relative z-10">
                  <div className="bg-[#1e293b]/60 p-4 rounded-2xl border border-slate-700/60 transition-transform hover:-translate-y-1">
                    <span className="text-2xl block mb-1">⏱️</span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400">Արագ արձագանք</h4>
                    <p className="text-[10px] text-slate-400 font-bold font-mono mt-0.5">15սմ ժամանակաչափ</p>
                  </div>
                  <div className="bg-[#1e293b]/60 p-4 rounded-2xl border border-slate-700/60 transition-transform hover:-translate-y-1">
                    <span className="text-2xl block mb-1">🚪</span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400">Գաղտնի դուռ</h4>
                    <p className="text-[10px] text-slate-400 font-bold font-mono mt-0.5">5 ճիշտ անընդմեջ</p>
                  </div>
                  <div className="bg-[#1e293b]/60 p-4 rounded-2xl border border-slate-700/60 transition-transform hover:-translate-y-1">
                    <span className="text-2xl block mb-1">🎲</span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400">Պատմության զառեր</h4>
                    <p className="text-[10px] text-slate-400 font-bold font-mono mt-0.5">Կազմել նախադասություն</p>
                  </div>
                  <div className="bg-[#1e293b]/60 p-4 rounded-2xl border border-slate-700/60 transition-transform hover:-translate-y-1">
                    <span className="text-2xl block mb-1">🔍</span>
                    <h4 className="text-xs font-black uppercase tracking-wider text-yellow-400">Սխալների դետեկտիվ</h4>
                    <p className="text-[10px] text-slate-400 font-bold font-mono mt-0.5">Իրական քերականություն</p>
                  </div>
                </div>
              </motion.div>
            )}

            {/* 2. PLAYER SETUP / LOBBY SCREEN */}
            {phase === 'setup' && (
              <motion.div
                key="setup-screen"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="bg-[#1e293b]/40 border-2 border-slate-750 p-6 sm:p-10 rounded-[32px] space-y-8 backdrop-blur-md shadow-2xl"
              >
                <div className="text-center">
                  <h3 className="text-2xl font-black italic uppercase tracking-tight text-yellow-400">Լոբբիի Կարգավորումներ</h3>
                  <p className="text-xs text-slate-350 font-bold mt-1 uppercase tracking-wider">Մուտքագրեք անունները և ընտրեք ձեր ավատարները</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-6 border-b border-slate-700/60">
                  {/* Player 1 setup */}
                  <div className="bg-slate-900/85 p-5 rounded-2xl border-2 border-blue-500/30 space-y-4 shadow-lg shadow-blue-500/5">
                    <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
                      <span className="text-xs bg-blue-500 text-white p-1 px-2.5 rounded-lg font-black font-mono">P1</span>
                      <h4 className="text-sm font-black uppercase tracking-wider text-blue-400">Խաղացող 1-ի Անկյունը</h4>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Խաղացողի Անունը</label>
                      <input
                        type="text"
                        value={p1Name}
                        onChange={(e) => setP1Name(e.target.value)}
                        placeholder="Օր. Դավիթ"
                        maxLength={15}
                        className="w-full bg-[#0F172A] border-2 border-slate-800 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-blue-500 font-bold transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Ընտրեք Ավատար ({p1Avatar})</label>
                      <div className="grid grid-cols-6 gap-2">
                        {avatarsList.map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => { playSound('click'); setP1Avatar(av); }}
                            className={`p-2 rounded-xl text-lg hover:bg-slate-800 transition ${
                              p1Avatar === av ? 'bg-blue-500 border-2 border-white scale-105 shadow-md' : 'bg-[#0F172A] border border-slate-800'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Player 2 setup */}
                  <div className="bg-slate-900/85 p-5 rounded-2xl border-2 border-rose-500/30 space-y-4 shadow-lg shadow-rose-500/5">
                    <div className="flex items-center gap-2.5 border-b border-slate-800 pb-3">
                      <span className="text-xs bg-rose-500 text-white p-1 px-2.5 rounded-lg font-black font-mono">P2</span>
                      <h4 className="text-sm font-black uppercase tracking-wider text-rose-400">Խաղացող 2-ի Անկյունը</h4>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Խաղացողի Անունը</label>
                      <input
                        type="text"
                        value={p2Name}
                        onChange={(e) => setP2Name(e.target.value)}
                        placeholder="Օր. Անի"
                        maxLength={15}
                        className="w-full bg-[#0F172A] border-2 border-slate-800 rounded-lg p-2.5 text-sm text-white focus:outline-none focus:border-rose-500 font-bold transition-all"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-[10px] text-slate-400 uppercase font-black tracking-wider">Ընտրեք Ավատար ({p2Avatar})</label>
                      <div className="grid grid-cols-6 gap-2">
                        {avatarsList.map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => { playSound('click'); setP2Avatar(av); }}
                            className={`p-2 rounded-xl text-lg hover:bg-slate-800 transition ${
                              p2Avatar === av ? 'bg-rose-500 border-2 border-white scale-105 shadow-md' : 'bg-[#0F172A] border border-slate-800'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Game Parameters */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 bg-[#0F172A]/80 p-5 rounded-2xl border border-slate-750 shadow-inner">
                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-450 uppercase font-black tracking-wider">Խաղային ռեժիմ</label>
                    <select
                      value={gameMode}
                      onChange={(e) => { playSound('click'); setGameMode(e.target.value as any); }}
                      className="w-full bg-[#1e293b]/90 border border-slate-750 text-slate-100 text-xs rounded-xl p-3 font-semibold focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
                    >
                      <option value="all">Բոլոր ռեժիմները միասին</option>
                      <option value="times_battle">Ժամանակների մարտ (Batalla de tiempos)</option>
                      <option value="imperativo_challenge">Հրամայական հրամաններ (Imperativo Challenge)</option>
                      <option value="travel_espana">Ճանապարհորդություն Իսպանիայում (Viaje a España)</option>
                      <option value="error_detective">Սխալների դետեկտիվ (Detective de errores)</option>
                      <option value="secret_door">🚪 Գաղտնի դուռ (5 correct streak)</option>
                      <option value="rapid_response">⏱️ Արագ պատասխան (15s limits)</option>
                      <option value="who_am_i">Ո՞վ եմ ես (¿Quién soy?)</option>
                      <option value="story_dice">🎲 Պատմության խորանարդիկներ</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-450 uppercase font-black tracking-wider">Բարդության Աստիճան</label>
                    <select
                      value={difficulty}
                      onChange={(e) => { playSound('click'); setDifficulty(e.target.value as Difficulty | 'all'); }}
                      className="w-full bg-[#1e293b]/90 border border-slate-750 text-slate-100 text-xs rounded-xl p-3 font-semibold focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
                    >
                      <option value="all">Բոլոր մակարդակները</option>
                      <option value="easy">Հեշտ (Fácil)</option>
                      <option value="medium">Միջին (Medio)</option>
                      <option value="hard">Դժվար (Difícil)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs text-slate-450 uppercase font-black tracking-wider">Հարցերի Քանակ</label>
                    <select
                      value={roundsCount}
                      onChange={(e) => { playSound('click'); setRoundsCount(Number(e.target.value)); }}
                      className="w-full bg-[#1e293b]/90 border border-slate-755 text-slate-100 text-xs rounded-xl p-3 font-semibold focus:outline-none focus:border-yellow-400 transition-colors cursor-pointer"
                      disabled={gameMode === 'secret_door'}
                    >
                      {gameMode === 'secret_door' ? (
                        <option value="25">Պահանջվում է 5 անընդմեջ</option>
                      ) : (
                        <>
                          <option value="5">5 հարց</option>
                          <option value="10">10 հարց</option>
                          <option value="15">15 հարց</option>
                          <option value="20">20 հարց</option>
                          <option value="30">30 հարց</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
                    onClick={resetToMenu}
                    className="w-1/3 bg-slate-800 text-slate-350 hover:bg-slate-705 border border-slate-700 font-bold py-3.5 rounded-xl hover:text-white transition-colors cursor-pointer"
                  >
                    Չեղարկել
                  </button>
                  <button
                    onClick={handleLaunchGame}
                    className="w-2/3 bg-yellow-400 hover:bg-yellow-350 text-black font-black uppercase tracking-wider italic py-3.5 rounded-xl shadow-xl shadow-yellow-400/10 transition-colors cursor-pointer"
                  >
                    🚀 Սկսել Իսպանական Դուելը
                  </button>
                </div>
              </motion.div>
            )}

            {/* 3. ACTIVE GAMEPLAY STAGE */}
            {phase === 'playing' && gameQuestions[currentQuestionIndex] && (
              <motion.div
                key="playing-screen"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* MATCH SCOREBOARDS FOR BOTH PLAYERS */}
                <div className="flex flex-col sm:flex-row justify-between items-center bg-[#1e293b]/30 border border-slate-750 rounded-3xl p-4 md:p-6 gap-4">
                  {/* Player 1 Card */}
                  <div className={`flex items-center gap-3 bg-blue-600/15 p-2 px-4 rounded-full border transition-all ${
                    activePlayerId === 1 && !hasAnswered
                      ? 'border-blue-500 ring-2 ring-blue-500 bg-blue-600/30'
                      : 'border-blue-500/20 opacity-50'
                  }`}>
                    <div className="w-10 h-10 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center text-lg select-none">
                      {players[0].avatar}
                    </div>
                    <div>
                      <div className="text-[10px] uppercase text-blue-400 font-extrabold flex items-center gap-1.5 leading-none">
                        <span>Խաղացող 1</span>
                        {activePlayerId === 1 && !hasAnswered && (
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
                        )}
                      </div>
                      <div className="text-base sm:text-lg font-black leading-tight text-white mt-0.5">
                        <span className="text-yellow-400 font-mono text-xl">{players[0].score}</span> <span className="text-xs font-normal text-slate-300">միավոր</span>
                        {players[0].streak > 0 && <span className="text-[9px] text-amber-300 ml-1.5 font-bold">🔥 {players[0].streak}</span>}
                      </div>
                    </div>
                  </div>

                  {/* VS Duel Label */}
                  <div className="text-yellow-400 font-black italic text-xl px-2 shrink-0 select-none">VS</div>

                  {/* Player 2 Card */}
                  <div className={`flex items-center gap-3 bg-rose-600/15 p-2 px-4 rounded-full border transition-all ${
                    activePlayerId === 2 && !hasAnswered
                      ? 'border-rose-500 ring-2 ring-rose-500 bg-rose-600/30'
                      : 'border-rose-500/20 opacity-50'
                  }`}>
                    <div>
                      <div className="text-[10px] uppercase text-rose-450 font-extrabold text-right flex items-center justify-end gap-1.5 leading-none">
                        {activePlayerId === 2 && !hasAnswered && (
                          <span className="w-1.5 h-1.5 rounded-full bg-rose-450 animate-ping" />
                        )}
                        <span>Խաղացող 2</span>
                      </div>
                      <div className="text-base sm:text-lg font-black leading-tight text-white text-right mt-0.5">
                        <span className="text-yellow-400 font-mono text-xl">{players[1].score}</span> <span className="text-xs font-normal text-slate-300">միավոր</span>
                        {players[1].streak > 0 && <span className="text-[9px] text-amber-300 mr-1.5 font-bold">🔥 {players[1].streak}</span>}
                      </div>
                    </div>
                    <div className="w-10 h-10 rounded-full bg-rose-500 border-2 border-white flex items-center justify-center text-lg select-none">
                      {players[1].avatar}
                    </div>
                  </div>
                </div>

                {/* SECRET DOOR SPECIAL LOCK BAR */}
                {gameMode === 'secret_door' && (
                  <div className="bg-[#1e293b]/40 p-4 rounded-3xl border border-violet-500/20 text-center space-y-3 shadow-lg">
                    <p className="text-xs uppercase font-black tracking-widest text-violet-300 flex items-center justify-center gap-1.5">
                      <Lock size={13} className="animate-pulse" />
                      Գաղտնի դռան 5 փականներն անընդմեջ
                    </p>
                    <div className="flex justify-center gap-3">
                      {[1, 2, 3, 4, 5].map((idx) => (
                        <div
                          key={idx}
                          className={`w-12 h-12 rounded-xl flex items-center justify-center border-2 text-xl transition-all ${
                            idx <= doorStreak
                              ? 'bg-yellow-400 border-black text-black shadow-lg shadow-yellow-400/20 scale-105 font-bold'
                              : 'bg-[#0F172A] border-slate-700 text-slate-500'
                          }`}
                        >
                          {idx <= doorStreak ? '🔓' : '🔒'}
                        </div>
                      ))}
                    </div>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-wider font-sans">
                      Ճիշտ պատասխանը բարձրացնում է մակարդակը, սխալը զրոյացնում է ամեն ինչ
                    </p>
                  </div>
                )}

                {/* RESPONSIVE LAYOUT GRID: SIDEBAR & CORE CONTENT */}
                <div className="grid grid-cols-12 gap-6 w-full items-start">
                  
                  {/* SIDEBAR COLUMNS */}
                  <div className="col-span-12 md:col-span-4 space-y-4">
                    
                    {/* Game Mode Indicator Card */}
                    <div className="bg-slate-800/40 p-4 rounded-3xl border border-slate-700/60 shadow-lg p-5">
                      <h3 className="text-xs font-black text-slate-400 uppercase mb-3.5 tracking-widest">
                        Խաղի ռեժիմ
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-1 gap-2">
                        {['times_battle', 'imperativo_challenge', 'travel_espana', 'error_detective', 'secret_door', 'rapid_response', 'who_am_i', 'story_dice'].map((modeKey) => {
                          const isActive = gameQuestions[currentQuestionIndex].mode === modeKey || gameMode === modeKey;
                          return (
                            <div
                              key={modeKey}
                              className={`p-2.5 rounded-xl text-xs font-bold transition-all text-center md:text-left ${
                                isActive
                                  ? 'bg-yellow-400 text-black shadow-lg shadow-yellow-400/20'
                                  : 'bg-slate-800/30 border border-slate-700/50 text-slate-400 opacity-60'
                              }`}
                            >
                              {getModeArmenianName(modeKey as GameMode)}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                  </div>

                  {/* MAIN CORE CONTENT (PLAYFUL WHITE CARD) */}
                  <div className="col-span-12 md:col-span-8 flex flex-col gap-6">
                    
                    <div className="bg-white rounded-[40px] p-6 sm:p-10 relative overflow-hidden shadow-2xl text-slate-900 border border-slate-200">
                      {/* Playful Background Decor */}
                      <div className="absolute -top-10 -right-10 w-40 h-40 bg-yellow-100 rounded-full opacity-50 pointer-events-none" />
                      <div className="absolute top-20 -left-10 w-20 h-20 bg-rose-100 rounded-full opacity-30 pointer-events-none" />

                      <div className="relative z-10 space-y-6">
                        {/* Question Header tags */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                          <div className="inline-block px-4 py-1.5 bg-yellow-105 text-yellow-800 rounded-full text-[11px] font-black uppercase tracking-wider">
                            {getModeArmenianName(gameQuestions[currentQuestionIndex].mode)} • +10 Միավոր
                          </div>
                          <div className="flex gap-1.5">
                            <span className="bg-slate-100 text-slate-650 px-2.5 py-1 rounded-lg text-xs font-black font-mono">
                              Հարց՝ {currentQuestionIndex + 1} / {gameQuestions.length}
                            </span>
                            <span className="bg-violet-100 text-violet-750 px-2.5 py-1 rounded-lg text-xs font-black font-mono uppercase">
                              {getDifficultyArmenianName(gameQuestions[currentQuestionIndex].difficulty)}
                            </span>
                          </div>
                        </div>

                        {/* The question display */}
                        <div className="space-y-3">
                          <h2 className="text-[#0f172a] text-2xl sm:text-3xl font-black leading-tight select-none">
                            {gameQuestions[currentQuestionIndex].question}
                          </h2>
                          <p className="text-slate-500 text-base sm:text-lg italic font-sans font-medium">
                            {gameQuestions[currentQuestionIndex].translation}
                          </p>
                        </div>

                        {/* Dice words render if in story dice mode */}
                        {gameQuestions[currentQuestionIndex].mode === 'story_dice' && gameQuestions[currentQuestionIndex].diceWords && (
                          <div className="flex flex-wrap gap-2.5 py-2.5 justify-center sm:justify-start">
                            {gameQuestions[currentQuestionIndex].diceWords.map((word, wIdx) => (
                              <div key={wIdx} className="bg-gradient-to-tr from-violet-50 to-teal-50/40 border border-violet-100 p-2.5 px-4 rounded-xl text-center shadow-sm">
                                <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-black">Զառ {wIdx + 1}</span>
                                <strong className="text-violet-600 text-xs font-mono font-black lowercase">{word}</strong>
                              </div>
                            ))}
                            <div className="bg-gradient-to-tr from-orange-50 to-amber-50 p-2.5 px-4 rounded-xl text-center shadow-sm border border-orange-100">
                              <span className="text-[9px] uppercase tracking-wider text-slate-400 block font-black">Ժամանակաձև</span>
                              <strong className="text-orange-600 text-xs font-mono font-bold">{gameQuestions[currentQuestionIndex].diceTense || 'Indefinido'}</strong>
                            </div>
                          </div>
                        )}

                        {/* Multi-choice options */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          {gameQuestions[currentQuestionIndex].options.map((opt, oIdx) => {
                            const isHidden = hiddenOptions.includes(opt);
                            const isCorrectAnswer = opt === gameQuestions[currentQuestionIndex].correctAnswer;
                            const hasSelectedThis = selectedAnswer === opt;
                            
                            let btnStyle = "border-2 border-slate-100 bg-slate-50 text-slate-700 hover:border-yellow-400 hover:bg-slate-100 shadow-sm";
                            let labelStyle = "bg-slate-200 text-slate-500 group-hover:bg-yellow-400 group-hover:text-black";

                            // If answered already, colorize elements:
                            if (hasAnswered) {
                              if (isCorrectAnswer) {
                                btnStyle = "border-emerald-500 bg-emerald-50 text-emerald-900 border-2 shadow-md font-extrabold scale-102";
                                labelStyle = "bg-emerald-505 text-white font-black";
                              } else if (hasSelectedThis) {
                                btnStyle = "border-rose-400 bg-rose-50 text-rose-900 border-2 opacity-80 shadow-inner";
                                labelStyle = "bg-rose-500 text-white font-black";
                              } else {
                                btnStyle = "border-slate-100 bg-slate-50 text-slate-400 opacity-40 select-none cursor-default";
                                labelStyle = "bg-slate-200 text-slate-400";
                              }
                            }

                            if (isHidden) {
                              return <div key={oIdx} className="opacity-0 pointer-events-none h-14" />;
                            }

                            const optionLabels = ['A', 'B', 'C', 'D'];

                            return (
                              <button
                                key={oIdx}
                                disabled={hasAnswered}
                                onClick={() => handleOptionClick(opt)}
                                className={`group p-4 sm:p-5 rounded-2xl text-left transition-all duration-200 flex items-center justify-between gap-3 font-semibold text-sm sm:text-base cursor-pointer ${btnStyle}`}
                              >
                                <div className="flex items-center gap-3 overflow-hidden">
                                  <span className={`w-7 h-7 sm:w-8 sm:h-8 rounded-lg flex items-center justify-center font-black transition-colors shrink-0 text-xs sm:text-sm ${labelStyle}`}>
                                    {optionLabels[oIdx]}
                                  </span>
                                  <span className="line-clamp-2 select-none pr-1 font-sans">{opt}</span>
                                </div>
                                {hasAnswered && isCorrectAnswer && <CheckCircle size={18} className="text-emerald-500 shrink-0" />}
                                {hasAnswered && hasSelectedThis && !isCorrectAnswer && <X size={18} className="text-rose-500 shrink-0" />}
                              </button>
                            );
                          })}
                        </div>

                        {/* EXPLANATIONS SHOWN AFTER ANSWER CLICK */}
                        <AnimatePresence>
                          {hasAnswered && (
                            <motion.div
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              className="p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-3 text-slate-800 shadow-sm"
                            >
                              <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                                <h4 className="text-xs font-black uppercase tracking-wider text-yellow-700 font-mono">
                                  📜 Քերականության Բացատրություն
                                </h4>
                                <span className="text-[10px] text-slate-400 font-bold font-mono">A1-A2 LECCIÓN</span>
                              </div>
                              <p className="text-xs sm:text-sm leading-relaxed text-slate-650 font-medium">
                                {gameQuestions[currentQuestionIndex].explanation || 
                                 `Ճիշտ պատասխանն է: ${gameQuestions[currentQuestionIndex].correctAnswer}`}
                              </p>

                              {/* Point Feed notification details */}
                              {scoreNotification && (
                                <div className="bg-emerald-50 border border-emerald-250 p-2.5 rounded-xl flex flex-wrap gap-2 text-[10px] sm:text-xs">
                                  <span className="text-emerald-700 font-black flex items-center gap-1">
                                    💎 +{scoreNotification.points} Միավոր:
                                  </span>
                                  <span className="text-slate-500">Ճիշտ պատասխան (+10)</span>
                                  {scoreNotification.firstTry && <span className="text-amber-700">• Առաջին փորձ (+5)</span>}
                                  {scoreNotification.speed && <span className="text-cyan-700">• Արագ պատասխան (+5)</span>}
                                </div>
                              )}
                            </motion.div>
                          )}
                        </AnimatePresence>

                      </div>
                    </div>

                    {/* Footer Controls Action Rail */}
                    <div className="flex justify-between items-center gap-4">
                      <div className="flex gap-3">
                        <button
                          onClick={handleFiftyFifty}
                          disabled={fiftyFiftyUsed || hasAnswered}
                          id="btn-help-50"
                          className={`px-5 py-3 sm:px-6 sm:py-3.5 bg-slate-800 border border-slate-700/60 rounded-2xl font-bold hover:bg-slate-700 transition-colors text-xs text-white cursor-pointer select-none ${
                            fiftyFiftyUsed || hasAnswered
                              ? 'opacity-40 cursor-not-allowed'
                              : 'hover:border-yellow-400'
                          }`}
                        >
                          Օգնություն (50/50)
                        </button>
                        <button
                          onClick={() => { playSound('click'); setActiveOverlay('rules'); }}
                          className="px-5 py-3 sm:px-6 sm:py-3.5 bg-slate-800 border border-slate-700/60 rounded-2xl font-bold hover:bg-slate-700 transition-colors text-xs text-white cursor-pointer select-none"
                        >
                          Կանոններ
                        </button>
                      </div>
                      
                      <div>
                        {hasAnswered ? (
                          <button
                            onClick={handleNextQuestion}
                            id="btn-next-turn"
                            className="group px-6 py-3 sm:px-8 sm:py-3.5 bg-blue-600 hover:bg-blue-500 rounded-2xl font-black uppercase italic tracking-wider flex items-center gap-2.5 shadow-xl shadow-blue-900/20 text-xs text-white cursor-pointer transition-colors"
                          >
                            Հաջորդ հարցը
                            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                            </svg>
                          </button>
                        ) : (
                          <span className="text-[10px] text-slate-400 italic max-w-[140px] block text-right leading-tight select-none">
                            Պատասխանեք հարցին՝ շարունակելու համար
                          </span>
                        )}
                      </div>
                    </div>

                  </div>

                </div>

                {/* GAME CONTROL QUIT BUTTON */}
                <div className="text-center pt-4">
                  <button
                    onClick={resetToMenu}
                    className="text-xs text-rose-450 hover:text-rose-400 hover:underline inline-flex items-center gap-1 font-bold tracking-wide uppercase"
                  >
                    Ավարտել և Դուրս Գալ
                  </button>
                </div>

              </motion.div>
            )}

            {/* 4. GAME OVER RESULTS SUMMARY */}
            {phase === 'game_over' && (
              <motion.div
                key="summary-screen"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-[#1e293b]/40 border-2 border-slate-750 p-8 sm:p-14 rounded-[32px] text-center space-y-8 shadow-2xl"
              >
                <div className="space-y-2">
                  <span className="text-6xl animate-bounce inline-block mb-2">🎉🏆🎉</span>
                  <h3 className="text-3xl sm:text-4xl font-black italic uppercase tracking-tighter text-yellow-400 mt-2">
                    Խաղն Ավարտվեց:
                  </h3>
                  <p className="text-slate-300 text-sm font-medium">Երկու խաղացողներն էլ հիանալի պայքարեցին</p>
                </div>

                {/* Winner announcement box */}
                <div className="bg-slate-900/80 p-6 rounded-3xl border-2 border-yellow-400 max-w-md mx-auto space-y-4 shadow-xl shadow-yellow-400/5 relative overflow-hidden">
                  
                  {players[0].score === players[1].score ? (
                    <div className="space-y-1">
                      <span className="text-3xl">🤝</span>
                      <h4 className="text-xl font-black text-yellow-400 uppercase tracking-tight">Ոչ-ոքի՛ համահավասար:</h4>
                      <p className="text-xs text-slate-300 font-medium">Երկուսդ էլ վաստակել եք {players[0].score} միավոր!</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <span className="text-4xl block">👑</span>
                      <h4 className="text-2xl font-black text-yellow-400 uppercase tracking-tight">
                        {players[0].score > players[1].score ? players[0].name : players[1].name}
                      </h4>
                      <p className="text-xs text-slate-300 uppercase tracking-widest font-black italic">
                        Իսպանական Մենամարտի ՀԱՂԹՈՂ!
                      </p>
                    </div>
                  )}

                  {/* Metric rows */}
                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-slate-800 text-xs">
                    <div className="space-y-1.5 p-3 bg-[#0F172A] rounded-xl border border-slate-800">
                      <p className="text-blue-400 font-black uppercase text-[10px] tracking-wider">{players[0].name}</p>
                      <strong className="text-white text-lg block font-mono font-black">{players[0].score} միավոր</strong>
                      <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-300 font-bold font-sans">{players[0].correctAnswersCount} ճիշտ</span>
                    </div>
                    <div className="space-y-1.5 p-3 bg-[#0F172A] rounded-xl border border-slate-800">
                      <p className="text-rose-400 font-black uppercase text-[10px] tracking-wider">{players[1].name}</p>
                      <strong className="text-white text-lg block font-mono font-black">{players[1].score} միավոր</strong>
                      <span className="bg-slate-850 px-2 py-0.5 rounded text-[10px] text-slate-300 font-bold font-sans">{players[1].correctAnswersCount} ճիշտ</span>
                    </div>
                  </div>

                </div>

                <div className="flex gap-4 justify-center max-w-sm mx-auto">
                  <button
                    onClick={resetToMenu}
                    className="w-1/2 bg-slate-800 text-slate-300 hover:bg-slate-705 border border-slate-700 font-black uppercase text-xs tracking-wider py-3.5 px-4 rounded-xl hover:text-white transition cursor-pointer"
                  >
                    Գլխավոր Մենյու
                  </button>
                  <button
                    onClick={() => { playSound('correct'); setPhase('setup'); }}
                    className="w-1/2 bg-yellow-400 hover:bg-yellow-350 text-black font-black uppercase tracking-wider italic py-3.5 px-4 rounded-xl shadow-lg shadow-yellow-400/20 transition cursor-pointer"
                  >
                    Խաղալ Նորից
                  </button>
                </div>

              </motion.div>
            )}

          </AnimatePresence>
        </div>

        {/* BOTTOM BRUTALIST BRAND SHIELDS FOOTER - No Clutter */}
        <footer className="text-center text-slate-500 text-[10px] font-black uppercase tracking-[0.2em] leading-relaxed mt-6 flex flex-col items-center justify-center gap-1 text-slate-500">
          <p>© 2026 Իսպաներենի Մարտահրավեր • DESAFÍO DE ESPAÑOL • Made for Young Explorers</p>
          <div className="flex gap-2 text-[9px] text-slate-500 mt-0.5">
            <span>A1-A2 Gaming System</span>
            <span>•</span>
            <span>Ակադեմիական ուսուցում</span>
          </div>
        </footer>

      </div>
    </div>
  );
}
