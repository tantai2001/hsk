import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence, MotionConfig } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Headphones,
  Mic,
  BookOpen,
  PenTool,
  Volume2,
  Turtle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  Trophy,
  Sparkles,
  BookmarkCheck,
  Bookmark,
  Languages,
  Plus,
  Trash2,
  Search,
  BookMarked,
  ArrowLeft,
  Award,
  Layers,
  Flame,
  Briefcase,
} from 'lucide-react';
import { HSK1_EXAMS } from './data/exams';
import { searchLocalDict, translateTextOnline } from './data/hsk1Dict';
import { speakChinese, listenChineseOnce, isSpeechRecognitionSupported } from './utils/speech';
import { getShuffledMC } from './utils/shuffle';
import OfficialExamMode from './components/OfficialExamMode';
import VegetaHero from './components/VegetaHero';
import VocabTrainingMode from './components/VocabTrainingMode';
import BossReflexMode from './components/BossReflexMode';
import ForgottenWordsWidget from './components/ForgottenWordsWidget';
import {
  loadForgottenWords,
  saveForgottenWords,
  upsertForgottenWord,
  upsertManyForgottenWords,
  removeForgottenWord,
  findVocabByStt,
} from './utils/forgottenWordsStore';
import {
  LS_SAIYAN_PROGRESS_KEY,
  LS_SAIYAN_SETTINGS_KEY,
  updateWordSRS,
  getMasteredCount,
  getOverdueWords,
  getVegetaQuote,
} from './utils/trainingEngine';

const LS_COMPLETED_KEY = 'hsk1_completed_exams_v1';
const LS_VOCAB_KEY = 'hsk1_saved_vocab_v1';

const SKILLS = [
  { id: 'listening', label: 'Nghe', icon: Headphones, color: '#FFE600' },
  { id: 'speaking', label: 'Nói', icon: Mic, color: '#4ADE80' },
  { id: 'reading', label: 'Đọc', icon: BookOpen, color: '#38BDF8' },
  { id: 'writing', label: 'Viết', icon: PenTool, color: '#C084FC' },
];

export default function App() {
  const [appMode, setAppMode] = useState('training'); // 'training' (500-word Saiyan path) | 'official' (40-question HSK 1) | 'practice' (23 topic exams)
  const [examIdx, setExamIdx] = useState(0);
  const [skill, setSkill] = useState('listening');
  const [attemptSeed, setAttemptSeed] = useState(() => Date.now());

  // Saiyan 500-word Training + SRS Progress (persisted)
  const [saiyanProgress, setSaiyanProgress] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_SAIYAN_PROGRESS_KEY) || '{}');
      return {
        completedStages: Array.isArray(parsed.completedStages) ? parsed.completedStages : [],
        words: parsed.words && typeof parsed.words === 'object' ? parsed.words : {},
      };
    } catch {
      return { completedStages: [], words: {} };
    }
  });

  // Saiyan Training Settings (persisted)
  const [saiyanSettings, setSaiyanSettings] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_SAIYAN_SETTINGS_KEY) || '{}');
      return {
        strictMode: parsed.strictMode === 'normal' ? 'normal' : 'steel',
        enforceExamLock: parsed.enforceExamLock !== false,
        soundEnabled: parsed.soundEnabled !== false,
        noAudioMode: parsed.noAudioMode === true,
      };
    } catch {
      return { strictMode: 'steel', enforceExamLock: true, soundEnabled: true, noAudioMode: false };
    }
  });

  const [vegetaQuote, setVegetaQuote] = useState(() => getVegetaQuote('welcome', { seed: Date.now() }));
  const [srsTrigger, setSrsTrigger] = useState(0);
  const [saladTrigger, setSaladTrigger] = useState(0);

  // Forgotten / weak words widget state (persisted)
  const [forgottenWords, setForgottenWords] = useState(() => loadForgottenWords());

  useEffect(() => {
    saveForgottenWords(forgottenWords);
  }, [forgottenWords]);

  const handleAddForgottenWord = (wordObj, source = 'manual') => {
    setForgottenWords((prev) => upsertForgottenWord(prev, wordObj, source));
  };

  const handleAddForgottenWords = (wordList, source = 'exam_wrong') => {
    setForgottenWords((prev) => upsertManyForgottenWords(prev, wordList, source));
  };

  const handleRemoveForgottenWord = (hanzi) => {
    setForgottenWords((prev) => removeForgottenWord(prev, hanzi));
  };

  const handleClearForgottenWords = () => {
    setForgottenWords([]);
  };

  // Answers state keyed by question id
  const [mcAnswers, setMcAnswers] = useState({}); // listening & reading: { [qId]: selectedIndex }
  const [showHint, setShowHint] = useState({}); // { [qId]: boolean }
  const [speakingResult, setSpeakingResult] = useState({}); // { [qId]: { transcript, passed, error } }
  const [listeningMicId, setListeningMicId] = useState(null);

  // Writing state
  const [arrangedWords, setArrangedWords] = useState({}); // { [qId]: string[] }
  const [typedInputs, setTypedInputs] = useState({}); // { [qId]: string }
  const [writingChecked, setWritingChecked] = useState({}); // { [qId]: boolean }

  // Completed exams bookmark state (persisted)
  const [completedExams, setCompletedExams] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_COMPLETED_KEY) || '{}');
    } catch {
      return {};
    }
  });

  // Per-exam saved vocabulary state (persisted)
  const [savedVocab, setSavedVocab] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_VOCAB_KEY) || '{}');
    } catch {
      return {};
    }
  });

  // Quick translator state
  const [translateQuery, setTranslateQuery] = useState('');
  const [onlineResult, setOnlineResult] = useState(null);
  const [translating, setTranslating] = useState(false);
  const [translateError, setTranslateError] = useState('');

  // Global saved vocabulary panel state
  const [showAllVocab, setShowAllVocab] = useState(false);
  const [vocabFilter, setVocabFilter] = useState('');
  const [vocabExamFilter, setVocabExamFilter] = useState('all');

  useEffect(() => {
    try {
      localStorage.setItem(LS_COMPLETED_KEY, JSON.stringify(completedExams));
    } catch {
      // ignore storage quota errors
    }
  }, [completedExams]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_VOCAB_KEY, JSON.stringify(savedVocab));
    } catch {
      // ignore storage quota errors
    }
  }, [savedVocab]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_SAIYAN_PROGRESS_KEY, JSON.stringify(saiyanProgress));
    } catch {
      // ignore
    }
  }, [saiyanProgress]);

  useEffect(() => {
    try {
      localStorage.setItem(LS_SAIYAN_SETTINGS_KEY, JSON.stringify(saiyanSettings));
    } catch {
      // ignore
    }
  }, [saiyanSettings]);

  const masteredCount = useMemo(() => getMasteredCount(saiyanProgress.words), [saiyanProgress.words]);
  const overdueCount = useMemo(() => getOverdueWords(saiyanProgress.words).length, [saiyanProgress.words]);

  const handleRecordWordResult = (stt, isCorrect) => {
    setSaiyanProgress((prev) => ({
      ...prev,
      words: {
        ...prev.words,
        [stt]: updateWordSRS(prev.words[stt], isCorrect),
      },
    }));
    if (!isCorrect) {
      const vocab = findVocabByStt(stt);
      if (vocab) {
        handleAddForgottenWord(vocab, 'training_wrong');
      }
    }
  };

  const handleCompleteStage = (stageIdx) => {
    setSaiyanProgress((prev) => {
      const completedStages = prev.completedStages.includes(stageIdx)
        ? prev.completedStages
        : [...prev.completedStages, stageIdx].sort((a, b) => a - b);
      return { ...prev, completedStages };
    });
  };

  const rawExam = HSK1_EXAMS[examIdx];
  const exam = useMemo(() => {
    const seedPrefix = `${rawExam.id}-${attemptSeed}`;
    return {
      ...rawExam,
      listening: rawExam.listening.map((q) => {
        const sh = getShuffledMC(q.options, q.answer, `${seedPrefix}-${q.id}`);
        return { ...q, options: sh.options, answer: sh.answer };
      }),
      reading: rawExam.reading.map((q) => {
        const sh = getShuffledMC(q.options, q.answer, `${seedPrefix}-${q.id}`);
        return { ...q, options: sh.options, answer: sh.answer };
      }),
    };
  }, [rawExam, attemptSeed]);
  const isExamCompleted = Boolean(completedExams[exam.id]);
  const completedCount = HSK1_EXAMS.filter((ex) => completedExams[ex.id]).length;
  const currentSavedList = savedVocab[exam.id] || [];
  const allSavedVocab = HSK1_EXAMS.flatMap((ex) =>
    (savedVocab[ex.id] || []).map((v) => ({
      ...v,
      examId: ex.id,
      examLabel: ex.title.split(':')[0],
      examAccent: ex.accent,
    }))
  );
  const filteredGlobalVocab = allSavedVocab.filter((v) => {
    if (vocabExamFilter !== 'all' && v.examId !== vocabExamFilter) return false;
    const q = vocabFilter.trim().toLowerCase();
    if (!q) return true;
    return (
      v.hanzi.toLowerCase().includes(q) ||
      (v.pinyin || '').toLowerCase().includes(q) ||
      (v.vi || '').toLowerCase().includes(q)
    );
  });
  const localMatches = searchLocalDict(translateQuery);

  const toggleCompletedExam = (targetId) => {
    setCompletedExams((prev) => {
      const nextVal = !prev[targetId];
      if (nextVal) {
        confetti({ particleCount: 36, spread: 65, origin: { y: 0.65 } });
      }
      return { ...prev, [targetId]: nextVal };
    });
  };

  const handleSaveVocab = (item) => {
    if (!item?.hanzi) return;
    setSavedVocab((prev) => {
      const list = prev[exam.id] || [];
      if (list.some((v) => v.hanzi === item.hanzi && v.vi === item.vi)) {
        return prev;
      }
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        hanzi: item.hanzi,
        pinyin: item.pinyin || '',
        vi: item.vi,
      };
      return { ...prev, [exam.id]: [entry, ...list] };
    });
  };

  const handleRemoveVocab = (vocabId, targetExamId = exam.id) => {
    setSavedVocab((prev) => {
      const list = prev[targetExamId] || [];
      return { ...prev, [targetExamId]: list.filter((v) => v.id !== vocabId) };
    });
  };

  const handleTranslateOnline = async (e) => {
    if (e) e.preventDefault();
    const q = translateQuery.trim();
    if (!q) return;
    setTranslating(true);
    setTranslateError('');
    try {
      const res = await translateTextOnline(q);
      setOnlineResult(res);
    } catch {
      setTranslateError('Không kết nối được dịch online. Bro dùng kết quả từ điển HSK 1 bên dưới nhé!');
    } finally {
      setTranslating(false);
    }
  };

  const handleSelectMC = (qId, optIdx, correctIdx) => {
    if (mcAnswers[qId] !== undefined) return;
    setMcAnswers((prev) => ({ ...prev, [qId]: optIdx }));
    if (optIdx === correctIdx) {
      confetti({ particleCount: 28, spread: 55, origin: { y: 0.7 } });
    }
  };

  const handleStartSpeaking = (q) => {
    setListeningMicId(q.id);
    setSpeakingResult((prev) => ({ ...prev, [q.id]: { transcript: '', passed: null, error: null } }));
    listenChineseOnce({
      onResult: (transcript, alts) => {
        const joined = [transcript, ...alts].join(' ');
        const matchedCount = q.keywords.filter((kw) => joined.includes(kw)).length;
        const passed = matchedCount >= Math.max(1, Math.ceil(q.keywords.length / 2));
        if (passed) confetti({ particleCount: 35, spread: 60, origin: { y: 0.7 } });
        setSpeakingResult((prev) => ({
          ...prev,
          [q.id]: { transcript, passed, error: null },
        }));
      },
      onError: (err) => {
        setSpeakingResult((prev) => ({
          ...prev,
          [q.id]: {
            transcript: '',
            passed: null,
            error: `Không thu được giọng (${err}). Bro kiểm tra mic hoặc bấm "Tự chấm Đạt" bên cạnh nhé!`,
          },
        }));
      },
      onEnd: () => setListeningMicId(null),
    });
  };

  const handleAddArrangeWord = (qId, word, idx) => {
    if (writingChecked[qId]) return;
    setArrangedWords((prev) => {
      const curr = prev[qId] || [];
      return { ...prev, [qId]: [...curr, { word, idx }] };
    });
  };

  const handleRemoveArrangeWord = (qId, pos) => {
    if (writingChecked[qId]) return;
    setArrangedWords((prev) => {
      const curr = prev[qId] || [];
      return { ...prev, [qId]: curr.filter((_, i) => i !== pos) };
    });
  };

  const handleCheckWriting = (q) => {
    setWritingChecked((prev) => ({ ...prev, [q.id]: true }));
    if (q.type === 'arrange') {
      const userStr = (arrangedWords[q.id] || []).map((x) => x.word).join('');
      if (userStr === q.answer) confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
    } else {
      const val = (typedInputs[q.id] || '').trim().toLowerCase();
      if (q.accepted.some((a) => a.toLowerCase() === val)) {
        confetti({ particleCount: 30, spread: 60, origin: { y: 0.7 } });
      }
    }
  };

  const handleResetAll = () => {
    setMcAnswers({});
    setShowHint({});
    setSpeakingResult({});
    setArrangedWords({});
    setTypedInputs({});
    setWritingChecked({});
    setAttemptSeed((s) => s + 1);
  };

  // Compute current exam score
  const totalQuestions =
    exam.listening.length + exam.speaking.length + exam.reading.length + exam.writing.length;
  const correctCount =
    exam.listening.filter((q) => mcAnswers[q.id] === q.answer).length +
    exam.reading.filter((q) => mcAnswers[q.id] === q.answer).length +
    exam.speaking.filter((q) => speakingResult[q.id]?.passed === true).length +
    exam.writing.filter((q) => {
      if (!writingChecked[q.id]) return false;
      if (q.type === 'arrange') {
        return (arrangedWords[q.id] || []).map((x) => x.word).join('') === q.answer;
      }
      const val = (typedInputs[q.id] || '').trim().toLowerCase();
      return q.accepted.some((a) => a.toLowerCase() === val);
    }).length;

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen text-white p-4 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Vegeta Gravity Chamber Hero Header */}
        <VegetaHero
          masteredCount={masteredCount}
          overdueCount={overdueCount}
          settings={saiyanSettings}
          onUpdateSettings={setSaiyanSettings}
          onOpenQuickSRS={() => {
            setAppMode('training');
            setSrsTrigger((n) => n + 1);
          }}
          quote={vegetaQuote}
          onQuoteChange={setVegetaQuote}
        />

        {/* Practice Mode Utility Strip (when in topic practice mode) */}
        {appMode === 'practice' && (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl card-saiyan p-4">
            <div className="rounded-xl bg-[#070B19] px-4 py-2 border border-slate-800 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#FACC15]" />
              <div>
                <div className="text-[11px] font-bold text-slate-400">Điểm đề hiện tại</div>
                <div className="font-mono-num text-base font-black text-[#34D399]">
                  {correctCount} / {totalQuestions} câu đúng
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowAllVocab((v) => !v)}
                className={`btn-arcade inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black cursor-pointer ${
                  showAllVocab ? 'bg-[#38BDF8] text-slate-950' : 'bg-[#16203D] text-slate-200'
                }`}
              >
                <BookMarked className="w-4 h-4" />
                Sổ từ tổng ({allSavedVocab.length})
              </button>

              <button
                type="button"
                onClick={() => toggleCompletedExam(exam.id)}
                className={`btn-arcade inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black cursor-pointer ${
                  isExamCompleted ? 'bg-[#34D399] text-slate-950' : 'bg-[#16203D] text-slate-200'
                }`}
              >
                {isExamCompleted ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                {isExamCompleted ? 'Đã xong đề này' : 'Đánh dấu xong'}
              </button>

              <button
                type="button"
                onClick={handleResetAll}
                className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D] text-slate-200 px-4 py-2.5 text-xs font-black cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Làm lại & Xáo đáp án
              </button>
            </div>
          </div>
        )}

        {/* Primary Mode Switcher with Framer Motion layoutId */}
        <nav className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            {
              id: 'training',
              title: 'Lộ Trình 500 Từ (50 Chặng)',
              sub: 'Học 10 từ → Test qua màn → SRS',
              icon: Flame,
              activeBg: '#FACC15',
              badge: '500 TỪ',
            },
            {
              id: 'official',
              title: 'Thi Thử & Trộn Gỏi HSK 1',
              sub: '12 đề Trộn Gỏi + 13 đề chuẩn × 40 câu',
              icon: Award,
              activeBg: '#38BDF8',
              badge: `${masteredCount >= 100 || !saiyanSettings.enforceExamLock ? 'MỞ' : 'KHÓA'}`,
            },
            {
              id: 'boss',
              title: 'Giao Tiếp Sếp (Phản Xạ 5s)',
              sub: 'Nghe không nhìn chữ • Bật nói nhanh • Tắm nghe',
              icon: Briefcase,
              activeBg: '#FB923C',
              badge: 'THỰC CHIẾN',
            },
            {
              id: 'practice',
              title: `Luyện 4 KN Chủ Đề (${HSK1_EXAMS.length} đề)`,
              sub: 'Nghe • Nói • Đọc • Viết + Dịch nhanh',
              icon: Layers,
              activeBg: '#60A5FA',
              badge: null,
            },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = appMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setAppMode(tab.id);
                  if (tab.id !== 'practice') setShowAllVocab(false);
                }}
                className={`relative rounded-2xl px-4 py-3.5 text-left cursor-pointer flex items-center justify-between gap-3 border-2 transition overflow-hidden ${
                  active
                    ? 'text-slate-950 border-[#050812] shadow-[4px_4px_0px_#050812]'
                    : 'bg-[#0F172E]/90 text-slate-200 border-slate-800/90 hover:border-slate-600'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeModePill"
                    transition={{ type: 'spring', stiffness: 340, damping: 28 }}
                    className="absolute inset-0"
                    style={{ backgroundColor: tab.activeBg }}
                  />
                )}
                <div className="relative z-10 flex items-center gap-3">
                  <div
                    className={`rounded-xl p-2 border-2 border-[#050812] ${
                      active ? 'bg-slate-950 text-[#FACC15]' : 'bg-[#16203D] text-[#38BDF8]'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm font-black leading-tight">{tab.title}</div>
                    <div className={`text-[11px] mt-0.5 font-semibold ${active ? 'text-slate-900' : 'text-slate-400'}`}>
                      {tab.sub}
                    </div>
                  </div>
                </div>
                {tab.badge && (
                  <span
                    className={`relative z-10 font-mono-num text-[10px] font-black px-2 py-0.5 rounded-md shrink-0 ${
                      active ? 'bg-slate-950 text-[#FACC15]' : 'bg-[#FACC15]/15 text-[#FACC15]'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <AnimatePresence mode="wait">
          {appMode === 'training' ? (
            <motion.div
              key="mode-training"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <VocabTrainingMode
                progress={saiyanProgress}
                settings={saiyanSettings}
                onRecordWordResult={handleRecordWordResult}
                onCompleteStage={handleCompleteStage}
                onQuoteChange={setVegetaQuote}
                externalSRSTrigger={srsTrigger}
                onConsumedSRSTrigger={() => setSrsTrigger(0)}
              />
            </motion.div>
          ) : appMode === 'official' ? (
            <motion.div
              key="mode-official"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <OfficialExamMode
                masteredCount={masteredCount}
                enforceExamLock={saiyanSettings.enforceExamLock}
                noAudioMode={saiyanSettings.noAudioMode}
                onGoToTraining={() => setAppMode('training')}
                onQuoteChange={setVegetaQuote}
                forgottenWords={forgottenWords}
                onAddForgottenWords={handleAddForgottenWords}
                onPinForgottenWord={(w) => handleAddForgottenWord(w, 'manual')}
                externalSaladTrigger={saladTrigger}
                onConsumedSaladTrigger={() => setSaladTrigger(0)}
              />
            </motion.div>
          ) : appMode === 'boss' ? (
            <motion.div
              key="mode-boss"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <BossReflexMode
                onPinForgottenWord={(w, src) => handleAddForgottenWord(w, src || 'boss_reflex')}
              />
            </motion.div>
          ) : (
        /* Main 2-Column Desktop Layout */
        <motion.div
          key="mode-practice"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.2 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start"
        >
          {/* Left Sidebar: Exam & Skill Switcher */}
          <aside className="lg:col-span-4 space-y-4">
            {/* Exam Selector */}
            <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <div className="text-xs font-black uppercase tracking-wider text-zinc-400">
                  Chọn bộ đề ({HSK1_EXAMS.length} đề)
                </div>
                <span className="font-mono-num text-[11px] font-black px-2 py-0.5 rounded-md bg-[#4ADE80]/15 text-[#4ADE80] border border-[#4ADE80]/40">
                  Đã xong: {completedCount}/{HSK1_EXAMS.length}
                </span>
              </div>
              <div className="max-h-[300px] overflow-y-auto pr-1 space-y-2">
                {HSK1_EXAMS.map((ex, idx) => {
                  const active = idx === examIdx;
                  const done = Boolean(completedExams[ex.id]);
                  return (
                    <div
                      key={ex.id}
                      onClick={() => setExamIdx(idx)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') setExamIdx(idx);
                      }}
                      className={`btn-arcade w-full text-left rounded-xl p-3 cursor-pointer flex items-start justify-between gap-2 ${
                        active ? 'text-black' : 'bg-[#0F111A] text-zinc-200'
                      }`}
                      style={active ? { backgroundColor: ex.accent } : undefined}
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-black leading-snug">{ex.title}</div>
                        <div className={`text-[11px] mt-0.5 ${active ? 'text-black/75 font-bold' : 'text-zinc-400'}`}>
                          {ex.level}
                        </div>
                      </div>
                      <button
                        type="button"
                        title={done ? 'Bỏ đánh dấu đã xong' : 'Đánh dấu đã xong'}
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleCompletedExam(ex.id);
                        }}
                        className={`shrink-0 rounded-lg p-1.5 border transition cursor-pointer ${
                          done
                            ? active
                              ? 'bg-black text-[#4ADE80] border-black'
                              : 'bg-[#4ADE80] text-black border-[#09090B]'
                            : active
                              ? 'bg-black/15 text-black/70 border-black/20 hover:bg-black/25'
                              : 'bg-[#191C2B] text-zinc-500 border-zinc-700 hover:text-zinc-200'
                        }`}
                      >
                        {done ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 4 Skills Nav */}
            <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-2.5">
              <div className="text-xs font-black uppercase tracking-wider text-zinc-400">
                4 Kỹ năng của {exam.title.split(':')[0]}
              </div>
              <div className="grid grid-cols-2 lg:grid-cols-1 gap-2">
                {SKILLS.map((sk) => {
                  const Icon = sk.icon;
                  const active = skill === sk.id;
                  const count = exam[sk.id].length;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => {
                        setSkill(sk.id);
                        setShowAllVocab(false);
                      }}
                      className={`btn-arcade flex items-center justify-between rounded-xl px-3.5 py-3 text-sm font-black cursor-pointer ${
                        active ? 'text-black' : 'bg-[#0F111A] text-zinc-200'
                      }`}
                      style={active ? { backgroundColor: sk.color } : undefined}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {sk.label}
                      </span>
                      <span
                        className={`font-mono-num text-xs px-2 py-0.5 rounded-md ${
                          active ? 'bg-black/20 text-black' : 'bg-[#252A40] text-zinc-300'
                        }`}
                      >
                        {count} câu
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quick Translator & Per-Exam Saved Vocab */}
            <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-[#38BDF8]">
                  <Languages className="w-4 h-4" />
                  Dịch nhanh & Sổ từ
                </div>
                <span className="text-[11px] font-bold text-zinc-400">
                  {exam.title.split(':')[0]}
                </span>
              </div>

              <form onSubmit={handleTranslateOnline} className="flex gap-2">
                <div className="relative flex-1">
                  <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={translateQuery}
                    onChange={(e) => {
                      setTranslateQuery(e.target.value);
                      if (onlineResult) setOnlineResult(null);
                      if (translateError) setTranslateError('');
                    }}
                    placeholder="Gõ Hán tự, Pinyin hoặc Việt..."
                    className="w-full rounded-xl bg-[#0F111A] border-2 border-[#09090B] pl-8 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#38BDF8]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={translating || !translateQuery.trim()}
                  className="btn-arcade rounded-xl bg-[#38BDF8] text-black px-3 py-2 text-xs font-black cursor-pointer disabled:opacity-50"
                >
                  {translating ? '...' : 'Dịch'}
                </button>
              </form>

              {translateError && (
                <div className="text-[11px] text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-lg px-2.5 py-1.5">
                  {translateError}
                </div>
              )}

              {/* Online translation result */}
              {onlineResult && (
                <div className="rounded-xl bg-[#0F111A] border-2 border-[#38BDF8]/60 p-3 space-y-1.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-sm font-black text-white break-words">{onlineResult.hanzi}</div>
                      {onlineResult.pinyin && (
                        <div className="text-[11px] text-[#38BDF8] font-bold">{onlineResult.pinyin}</div>
                      )}
                      <div className="text-xs text-zinc-200 mt-0.5">{onlineResult.vi}</div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(onlineResult.hanzi)}
                        title="Nghe phát âm"
                        className="rounded-lg bg-[#252A40] text-zinc-200 p-1.5 hover:text-[#FFE600] cursor-pointer"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSaveVocab(onlineResult)}
                        title="Lưu vào đề này"
                        className="inline-flex items-center gap-1 rounded-lg bg-[#4ADE80] text-black px-2 py-1 text-[11px] font-black cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                        Lưu
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* Instant local HSK1 dictionary matches */}
              {translateQuery.trim() && localMatches.length > 0 && (
                <div className="space-y-1.5">
                  <div className="text-[11px] font-bold text-zinc-400">
                    Từ điển HSK 1 ({localMatches.length} gợi ý):
                  </div>
                  <div className="max-h-[160px] overflow-y-auto space-y-1.5 pr-1">
                    {localMatches.map((item) => {
                      const alreadySaved = currentSavedList.some(
                        (v) => v.hanzi === item.hanzi && v.vi === item.vi
                      );
                      return (
                        <div
                          key={`${item.hanzi}-${item.pinyin}`}
                          className="rounded-xl bg-[#0F111A] border border-zinc-800 px-2.5 py-2 flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="flex items-baseline gap-1.5 flex-wrap">
                              <span className="text-sm font-black text-white">{item.hanzi}</span>
                              <span className="text-[11px] text-[#FFE600] font-bold">{item.pinyin}</span>
                            </div>
                            <div className="text-[11px] text-zinc-300 truncate">{item.vi}</div>
                          </div>
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              type="button"
                              onClick={() => speakChinese(item.hanzi)}
                              title="Nghe phát âm"
                              className="rounded-lg bg-[#252A40] text-zinc-200 p-1.5 hover:text-[#FFE600] cursor-pointer"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleSaveVocab(item)}
                              disabled={alreadySaved}
                              className={`rounded-lg px-2 py-1 text-[11px] font-black cursor-pointer ${
                                alreadySaved
                                  ? 'bg-[#4ADE80]/20 text-[#4ADE80] cursor-default'
                                  : 'bg-[#4ADE80] text-black'
                              }`}
                            >
                              {alreadySaved ? 'Đã lưu' : '+ Lưu'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Saved vocabulary for current exam */}
              <div className="pt-2 border-t border-zinc-800 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-zinc-400">
                    Từ đã lưu của {exam.title.split(':')[0]} ({currentSavedList.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowAllVocab(true)}
                    className="text-[11px] font-black text-[#38BDF8] hover:underline cursor-pointer"
                  >
                    Xem tất cả ({allSavedVocab.length}) →
                  </button>
                </div>
                {currentSavedList.length === 0 ? (
                  <div className="text-[11px] text-zinc-500 italic">
                    Chưa lưu từ nào ở đề này. Tra từ phía trên rồi bấm &quot;+ Lưu&quot; để ôn lại nhé bro!
                  </div>
                ) : (
                  <div className="max-h-[200px] overflow-y-auto space-y-1.5 pr-1">
                    {currentSavedList.map((v) => (
                      <div
                        key={v.id}
                        className="rounded-xl bg-[#0F111A] border border-zinc-800 px-2.5 py-2 flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="flex items-baseline gap-1.5 flex-wrap">
                            <span className="text-sm font-black text-white">{v.hanzi}</span>
                            {v.pinyin && (
                              <span className="text-[11px] text-[#38BDF8] font-bold">{v.pinyin}</span>
                            )}
                          </div>
                          <div className="text-[11px] text-zinc-300 break-words">{v.vi}</div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakChinese(v.hanzi)}
                            title="Nghe phát âm"
                            className="rounded-lg bg-[#252A40] text-zinc-200 p-1.5 hover:text-[#FFE600] cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveVocab(v.id)}
                            title="Xóa khỏi sổ từ"
                            className="rounded-lg bg-[#252A40] text-zinc-400 p-1.5 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>

          {/* Right Main Workspace */}
          <main className="lg:col-span-8 space-y-4">
            {showAllVocab ? (
              <div className="rounded-2xl bg-[#191C2B] p-5 card-arcade space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#38BDF8] text-black px-2.5 py-1 text-xs font-black border-2 border-[#09090B]">
                      <BookMarked className="w-3.5 h-3.5" />
                      Sổ Từ Vựng Tổng Hợp ({allSavedVocab.length} từ)
                    </div>
                    <p className="text-xs text-zinc-400 mt-1">
                      Gom toàn bộ từ bro đã lưu từ tất cả các đề để ôn lại một chỗ.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowAllVocab(false)}
                    className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#252A40] text-zinc-200 px-3.5 py-2 text-xs font-black cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    Quay lại làm bài
                  </button>
                </div>

                {/* Filter bar */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative flex-1 min-w-[200px]">
                    <Search className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={vocabFilter}
                      onChange={(e) => setVocabFilter(e.target.value)}
                      placeholder="Tìm nhanh trong sổ từ (Hán tự, Pinyin, nghĩa Việt)..."
                      className="w-full rounded-xl bg-[#0F111A] border-2 border-[#09090B] pl-8 pr-3 py-2 text-xs text-white placeholder:text-zinc-500 focus:outline-none focus:border-[#38BDF8]"
                    />
                  </div>
                  <select
                    value={vocabExamFilter}
                    onChange={(e) => setVocabExamFilter(e.target.value)}
                    className="rounded-xl bg-[#0F111A] border-2 border-[#09090B] px-3 py-2 text-xs font-bold text-zinc-200 focus:outline-none focus:border-[#38BDF8]"
                  >
                    <option value="all">Tất cả các đề ({allSavedVocab.length})</option>
                    {HSK1_EXAMS.map((ex) => {
                      const count = (savedVocab[ex.id] || []).length;
                      if (count === 0) return null;
                      return (
                        <option key={ex.id} value={ex.id}>
                          {ex.title.split(':')[0]} ({count})
                        </option>
                      );
                    })}
                  </select>
                </div>

                {filteredGlobalVocab.length === 0 ? (
                  <div className="rounded-xl bg-[#0F111A] border border-zinc-800 p-6 text-center text-xs text-zinc-400">
                    {allSavedVocab.length === 0
                      ? 'Sổ từ tổng chưa có từ nào. Bro tra từ ở khung "Dịch nhanh & Sổ từ" bên trái rồi bấm "+ Lưu" nhé!'
                      : 'Không tìm thấy từ nào khớp với bộ lọc hiện tại.'}
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {filteredGlobalVocab.map((v) => (
                      <div
                        key={`${v.examId}-${v.id}`}
                        className="rounded-xl bg-[#0F111A] border-2 border-[#09090B] p-3.5 flex items-start justify-between gap-2"
                      >
                        <div className="min-w-0 space-y-1">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="text-[10px] font-black px-1.5 py-0.5 rounded text-black"
                              style={{ backgroundColor: v.examAccent }}
                            >
                              {v.examLabel}
                            </span>
                            <span className="text-base font-black text-white">{v.hanzi}</span>
                            {v.pinyin && (
                              <span className="text-xs text-[#38BDF8] font-bold">{v.pinyin}</span>
                            )}
                          </div>
                          <div className="text-xs text-zinc-300 break-words">{v.vi}</div>
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            type="button"
                            onClick={() => speakChinese(v.hanzi)}
                            title="Nghe phát âm"
                            className="rounded-lg bg-[#252A40] text-zinc-200 p-1.5 hover:text-[#FFE600] cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveVocab(v.id, v.examId)}
                            title="Xóa khỏi sổ từ"
                            className="rounded-lg bg-[#252A40] text-zinc-400 p-1.5 hover:text-rose-400 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
            <AnimatePresence mode="wait">
              {/* 1. LISTENING */}
              {skill === 'listening' && (
                <motion.div
                  key="listening"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {exam.listening.map((q, idx) => {
                    const picked = mcAnswers[q.id];
                    const isAnswered = picked !== undefined;
                    const hintOpen = showHint[q.id] || isAnswered;
                    return (
                      <div key={q.id} className="rounded-2xl bg-[#191C2B] p-5 card-arcade space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="rounded-lg bg-[#FFE600] text-black px-2.5 py-1 text-xs font-black border-2 border-[#09090B]">
                            Nghe • Câu {idx + 1}
                          </span>
                          <div className="flex items-center gap-2">
                            {saiyanSettings.noAudioMode ? (
                              <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/50 text-[#FACC15] px-3 py-1.5 text-xs font-black">
                                🔇 Chế độ Không Tai Nghe
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.95)}
                                  className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#4ADE80] text-black px-3.5 py-2 text-xs font-black cursor-pointer"
                                >
                                  <Volume2 className="w-4 h-4" />
                                  Nghe chuẩn
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.68)}
                                  className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#38BDF8] text-black px-3 py-2 text-xs font-black cursor-pointer"
                                >
                                  <Turtle className="w-4 h-4" />
                                  Chậm 0.7x
                                </button>
                              </>
                            )}
                            <button
                              type="button"
                              onClick={() => setShowHint((p) => ({ ...p, [q.id]: !p[q.id] }))}
                              className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-3 py-2 text-xs font-bold cursor-pointer"
                            >
                              <Eye className="w-4 h-4" />
                              Gợi ý chữ
                            </button>
                          </div>
                        </div>

                        {saiyanSettings.noAudioMode && !hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#FACC15]/40">
                            <div className="text-[11px] font-bold text-[#FACC15] uppercase tracking-wider mb-1">
                              Đọc Pinyin để chọn nghĩa:
                            </div>
                            <div className="text-lg font-black text-white">{q.pinyin}</div>
                          </div>
                        )}

                        {hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] p-3 border-2 border-[#09090B]">
                            <div className="font-hanzi text-xl font-bold text-[#FFE600]">{q.audioText}</div>
                            <div className="text-xs text-zinc-400 mt-0.5">{q.pinyin}</div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isPicked = picked === oIdx;
                            const isCorrect = oIdx === q.answer;
                            let cls = 'bg-[#0F111A] text-white';
                            if (isAnswered) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleSelectMC(q.id, oIdx, q.answer)}
                                className={`btn-arcade rounded-xl p-3 text-left text-sm font-bold cursor-pointer ${cls}`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>

                        {isAnswered && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#FFE600]">Giải thích:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* 2. SPEAKING */}
              {skill === 'speaking' && (
                <motion.div
                  key="speaking"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {!isSpeechRecognitionSupported() && (
                    <div className="rounded-xl bg-[#FF9F1C] text-black p-3 text-xs font-black border-2 border-[#09090B]">
                      Lưu ý: Trình duyệt này không bật Web Speech Mic — bro có thể bấm Nghe mẫu, đọc to theo rồi bấm "Tự chấm Đạt" nhé!
                    </div>
                  )}

                  {exam.speaking.map((q, idx) => {
                    const res = speakingResult[q.id];
                    const isRecording = listeningMicId === q.id;
                    return (
                      <div key={q.id} className="rounded-2xl bg-[#191C2B] p-5 card-arcade space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded-lg bg-[#4ADE80] text-black px-2.5 py-1 text-xs font-black border-2 border-[#09090B]">
                            Nói • Câu {idx + 1}
                          </span>
                          {res?.passed === true && (
                            <span className="inline-flex items-center gap-1 text-xs font-black text-[#4ADE80]">
                              <CheckCircle2 className="w-4 h-4" /> Đạt chuẩn!
                            </span>
                          )}
                        </div>

                        <div className="rounded-xl bg-[#0F111A] p-4 border-2 border-[#09090B]">
                          <div className="font-hanzi text-3xl font-black text-white">{q.hanzi}</div>
                          <div className="text-sm font-bold text-[#FFE600] mt-1">{q.pinyin}</div>
                          <div className="text-xs text-zinc-400 mt-1">Nghĩa: {q.meaning}</div>
                        </div>

                        <div className="flex flex-wrap gap-2.5">
                          <button
                            type="button"
                            onClick={() => speakChinese(q.hanzi, 0.85)}
                            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#38BDF8] text-black px-4 py-2.5 text-xs font-black cursor-pointer"
                          >
                            <Volume2 className="w-4 h-4" />
                            Nghe giọng mẫu
                          </button>

                          <button
                            type="button"
                            onClick={() => handleStartSpeaking(q)}
                            disabled={isRecording}
                            className={`btn-arcade inline-flex items-center gap-1.5 rounded-xl px-4 py-2.5 text-xs font-black cursor-pointer ${
                              isRecording ? 'bg-[#FF5757] text-white animate-pulse' : 'bg-[#4ADE80] text-black'
                            }`}
                          >
                            <Mic className="w-4 h-4" />
                            {isRecording ? 'Đang nghe bro nói...' : 'Bấm mic nói thử'}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setSpeakingResult((prev) => ({
                                ...prev,
                                [q.id]: { transcript: 'Tự chấm đạt', passed: true, error: null },
                              }))
                            }
                            className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-3.5 py-2.5 text-xs font-bold cursor-pointer"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#4ADE80]" />
                            Tự chấm Đạt
                          </button>
                        </div>

                        {res?.transcript && res.transcript !== 'Tự chấm đạt' && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-bold border border-zinc-700">
                            Máy nghe được: <span className="font-hanzi text-base text-[#FFE600]">{res.transcript}</span>{' '}
                            {res.passed ? '— Quá chuẩn bro ơi! 🔥' : '— Chưa khớp lắm, thử đọc chậm lại xem!'}
                          </div>
                        )}
                        {res?.error && (
                          <div className="text-xs font-bold text-[#FF9F1C]">{res.error}</div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* 3. READING */}
              {skill === 'reading' && (
                <motion.div
                  key="reading"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {exam.reading.map((q, idx) => {
                    const picked = mcAnswers[q.id];
                    const isAnswered = picked !== undefined;
                    const hintOpen = showHint[q.id] || isAnswered;
                    return (
                      <div key={q.id} className="rounded-2xl bg-[#191C2B] p-5 card-arcade space-y-4">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-lg bg-[#38BDF8] text-black px-2.5 py-1 text-xs font-black border-2 border-[#09090B]">
                            Đọc • Câu {idx + 1}
                          </span>
                          <button
                            type="button"
                            onClick={() => setShowHint((p) => ({ ...p, [q.id]: !p[q.id] }))}
                            className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-3 py-1.5 text-xs font-bold cursor-pointer"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            Hiện Pinyin
                          </button>
                        </div>

                        <div className="rounded-xl bg-[#0F111A] p-4 border-2 border-[#09090B]">
                          <div className="font-hanzi text-lg font-bold text-white leading-relaxed">
                            {q.prompt}
                          </div>
                          {hintOpen && (
                            <div className="text-xs font-bold text-[#38BDF8] mt-1.5">{q.pinyin}</div>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isPicked = picked === oIdx;
                            const isCorrect = oIdx === q.answer;
                            let cls = 'bg-[#0F111A] text-white';
                            if (isAnswered) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleSelectMC(q.id, oIdx, q.answer)}
                                className={`btn-arcade rounded-xl p-3 text-left text-sm font-bold cursor-pointer ${cls}`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>

                        {isAnswered && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#38BDF8]">Giải thích:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* 4. WRITING */}
              {skill === 'writing' && (
                <motion.div
                  key="writing"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-4"
                >
                  {exam.writing.map((q, idx) => {
                    const checked = writingChecked[q.id];
                    const selected = arrangedWords[q.id] || [];
                    const selectedIdxSet = new Set(selected.map((s) => s.idx));
                    const isCorrect =
                      q.type === 'arrange'
                        ? selected.map((s) => s.word).join('') === q.answer
                        : q.accepted.some(
                            (a) => a.toLowerCase() === (typedInputs[q.id] || '').trim().toLowerCase()
                          );

                    return (
                      <div key={q.id} className="rounded-2xl bg-[#191C2B] p-5 card-arcade space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="rounded-lg bg-[#C084FC] text-black px-2.5 py-1 text-xs font-black border-2 border-[#09090B]">
                            Viết • Câu {idx + 1}
                          </span>
                          {checked && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-black ${
                                isCorrect ? 'text-[#4ADE80]' : 'text-[#FF5757]'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-4 h-4" /> Chính xác!
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-4 h-4" /> Chưa đúng rồi bro
                                </>
                              )}
                            </span>
                          )}
                        </div>

                        <div className="text-sm font-black text-white">
                          Yêu cầu: <span className="text-[#FFE600]">{q.meaning}</span>
                        </div>

                        {q.type === 'arrange' ? (
                          <div className="space-y-3">
                            {/* Sentence Drop Zone */}
                            <div className="min-h-14 rounded-xl bg-[#0F111A] p-3 border-2 border-dashed border-zinc-600 flex flex-wrap gap-2 items-center">
                              {selected.length === 0 ? (
                                <span className="text-xs text-zinc-500 font-semibold">
                                  Bấm vào các thẻ từ bên dưới để ghép thành câu hoàn chỉnh...
                                </span>
                              ) : (
                                selected.map((item, pos) => (
                                  <button
                                    key={pos}
                                    type="button"
                                    onClick={() => handleRemoveArrangeWord(q.id, pos)}
                                    className="btn-arcade rounded-lg bg-[#FFE600] text-black px-3 py-1.5 font-hanzi text-base font-black cursor-pointer"
                                  >
                                    {item.word}
                                  </button>
                                ))
                              )}
                            </div>

                            {/* Word Bank */}
                            <div className="flex flex-wrap gap-2">
                              {q.words.map((w, wIdx) => {
                                const used = selectedIdxSet.has(wIdx);
                                return (
                                  <button
                                    key={wIdx}
                                    type="button"
                                    disabled={used || checked}
                                    onClick={() => handleAddArrangeWord(q.id, w, wIdx)}
                                    className={`btn-arcade rounded-lg px-3.5 py-2 font-hanzi text-base font-bold cursor-pointer ${
                                      used
                                        ? 'bg-zinc-800 text-zinc-600 opacity-40 cursor-default'
                                        : 'bg-[#252A40] text-white'
                                    }`}
                                  >
                                    {w}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <input
                            type="text"
                            disabled={checked}
                            value={typedInputs[q.id] || ''}
                            onChange={(e) =>
                              setTypedInputs((prev) => ({ ...prev, [q.id]: e.target.value }))
                            }
                            placeholder={q.placeholder}
                            className="w-full rounded-xl bg-[#0F111A] px-4 py-3 text-base font-bold text-white border-2 border-[#09090B] focus:outline-none focus:border-[#C084FC]"
                          />
                        )}

                        {!checked ? (
                          <button
                            type="button"
                            onClick={() => handleCheckWriting(q)}
                            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#4ADE80] text-black px-4 py-2.5 text-xs font-black cursor-pointer"
                          >
                            <Sparkles className="w-4 h-4" />
                            Kiểm tra đáp án
                          </button>
                        ) : (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700 space-y-1">
                            <div>
                              ✅ <span className="font-black text-[#4ADE80]">Đáp án chuẩn:</span>{' '}
                              <span className="font-hanzi text-base text-white">
                                {q.answer || q.displayAnswer}
                              </span>{' '}
                              {q.pinyin && <span className="text-zinc-400">({q.pinyin})</span>}
                            </div>
                            <div>
                              💡 <span className="font-black text-[#C084FC]">Giải thích:</span> {q.explain}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
            )}
          </main>
        </motion.div>
        )}
        </AnimatePresence>
      </div>

      {/* Floating Forgotten Words Widget (accessible across all modes) */}
      <ForgottenWordsWidget
        words={forgottenWords}
        onAddWord={handleAddForgottenWord}
        onRemoveWord={handleRemoveForgottenWord}
        onClearAll={handleClearForgottenWords}
        onPracticeForgotten={() => {
          setAppMode('official');
          setSaladTrigger((n) => n + 1);
        }}
      />
    </div>
    </MotionConfig>
  );
}
