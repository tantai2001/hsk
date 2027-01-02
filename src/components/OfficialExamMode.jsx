import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Headphones,
  BookOpen,
  Volume2,
  Turtle,
  Clock,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Eye,
  EyeOff,
  Trophy,
  Award,
  Send,
  Play,
  Square,
  Sparkles,
  Lock,
  Unlock,
  Flame,
  BookMarked,
  Shuffle,
  Brain,
  Pin,
} from 'lucide-react';
import { OFFICIAL_HSK1_EXAMS } from '../data/officialHsk1Exams';
import { buildDozenMixedExams, buildMixedSaladExam } from '../utils/stageExamGenerator';
import { speakChinese, speakChineseSequence, stopSpeaking } from '../utils/speech';
import { getShuffledMC, getShuffledBank } from '../utils/shuffle';
import { OFFICIAL_EXAM_MILESTONES, getVegetaQuote } from '../utils/trainingEngine';
import { extractExtraVocab, extractKnownVocab, getQuestionChineseText } from '../utils/extraVocabHelper';

function ExtraVocabNote({ text, milestoneWords, show, onPinWord }) {
  const items = useMemo(
    () => (show && milestoneWords < 500 ? extractExtraVocab(text, milestoneWords) : []),
    [text, milestoneWords, show]
  );

  if (!items.length) return null;

  return (
    <div className="rounded-xl bg-[#0F172E] border border-[#38BDF8]/30 px-3 py-2 space-y-1.5">
      <div className="flex items-center gap-1.5 text-[11px] font-black text-[#38BDF8]">
        <BookMarked className="w-3.5 h-3.5 shrink-0" />
        <span>Từ lấn chặng (bấm để nghe • bấm 📌 để ghim vào Từ hay quên):</span>
      </div>
      <div className="flex flex-wrap gap-1.5">
        {items.map((v) => (
          <div
            key={v.hanzi}
            className="inline-flex items-center gap-1 rounded-lg bg-[#16203D] border border-slate-700 pl-2 pr-1 py-1"
          >
            <button
              type="button"
              onClick={() => speakChinese(v.hanzi, 0.85)}
              className="inline-flex items-center gap-1.5 text-left cursor-pointer hover:opacity-90 transition"
              title="Bấm để nghe phát âm"
            >
              <span className="font-hanzi text-sm font-black text-[#FACC15]">{v.hanzi}</span>
              <span className="text-[11px] text-slate-300 font-semibold">
                ({v.pinyin}) — <span className="text-white">{v.vi}</span>
              </span>
              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#38BDF8]/15 text-[#38BDF8]">
                {typeof v.stage === 'number' ? `Chặng ${v.stage}` : v.stage}
              </span>
            </button>
            {onPinWord && (
              <button
                type="button"
                onClick={() => onPinWord(v)}
                className="rounded p-1 hover:bg-[#FF5757]/20 text-slate-400 hover:text-[#FF5757] cursor-pointer transition"
                title="Ghim vào khung Từ hay quên"
              >
                <Pin className="w-3 h-3" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

const LS_OFFICIAL_BEST_KEY = 'hsk1_official_best_v1';
const LS_OFFICIAL_HISTORY_KEY = 'hsk1_official_history_v1';

function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function OfficialExamMode({
  masteredCount = 0,
  enforceExamLock = true,
  noAudioMode = false,
  onGoToTraining,
  onQuoteChange,
  forgottenWords = [],
  onAddForgottenWords,
  onPinForgottenWord,
  externalSaladTrigger = 0,
  onConsumedSaladTrigger,
}) {
  const [examBankMode, setExamBankMode] = useState('salad'); // 'salad' (12 mixed cumulative exams) | 'official' (13 stage/official exams)
  const [saladScope, setSaladScope] = useState('learned'); // 'learned' | 'all500'
  const [prioritizeForgotten, setPrioritizeForgotten] = useState(true);
  const [saladBatchSeed, setSaladBatchSeed] = useState(0);
  const [liveRandomExam, setLiveRandomExam] = useState(null);
  const [autoCapturedCount, setAutoCapturedCount] = useState(0);
  const [actionToast, setActionToast] = useState('');

  const flashActionToast = (msg) => {
    setActionToast(msg);
    setTimeout(() => {
      setActionToast((curr) => (curr === msg ? '' : curr));
    }, 2800);
  };

  const [selectedIdx, setSelectedIdx] = useState(0);
  const [section, setSection] = useState('listening'); // 'listening' | 'reading'
  const [mode, setMode] = useState('exam'); // 'exam' (timed, submit to grade) | 'practice' (instant hints)
  const [showPinyin, setShowPinyin] = useState(true);
  const [showExtraVocab, setShowExtraVocab] = useState(true);
  const [attemptSeed, setAttemptSeed] = useState(() => Date.now());

  // Answers keyed by question id:
  // tf -> boolean (true/false)
  // mc / dialogue / dialogue_q -> number (shuffled option index 0..3)
  // match / fill_bank -> string (shuffled displayKey 'A'..'F')
  const [answers, setAnswers] = useState({});
  const [revealedHints, setRevealedHints] = useState({});
  const [submitted, setSubmitted] = useState(false);

  // Countdown timer in seconds (35 * 60 = 2100)
  const [secondsLeft, setSecondsLeft] = useState(35 * 60);
  const [timerRunning, setTimerRunning] = useState(true);

  // Persisted best scores per official/salad exam
  const [bestScores, setBestScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_OFFICIAL_BEST_KEY) || '{}');
    } catch {
      return {};
    }
  });

  // Persisted attempt history for motivation scoreboard
  const [scoreHistory, setScoreHistory] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_OFFICIAL_HISTORY_KEY) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  // Compute motivation stats combining scoreHistory + any legacy bestScores
  const motivationStats = useMemo(() => {
    const legacyBestEntries = Object.entries(bestScores).filter(([, v]) => typeof v === 'number');
    const historyScores = scoreHistory.map((h) => h.score);
    const allScores = historyScores.length > 0 ? historyScores : legacyBestEntries.map(([, v]) => v);
    const totalAttempts = Math.max(scoreHistory.length, legacyBestEntries.length);
    const passedAttempts = scoreHistory.length > 0
      ? scoreHistory.filter((h) => h.passed).length
      : legacyBestEntries.filter(([, v]) => v >= 120).length;
    const highestScore = allScores.length > 0 ? Math.max(...allScores) : 0;
    const avgScore = allScores.length > 0
      ? Math.round(allScores.reduce((sum, s) => sum + s, 0) / allScores.length)
      : 0;
    return {
      totalAttempts,
      passedAttempts,
      highestScore,
      avgScore,
      recentAttempts: scoreHistory.slice(0, 5),
    };
  }, [bestScores, scoreHistory]);

  const learnedPoolCount = Math.max(20, Math.min(500, masteredCount || 20));
  const activeSaladPoolCount = saladScope === 'all500' ? 500 : learnedPoolCount;
  const forgottenHanziList = useMemo(
    () => (prioritizeForgotten ? forgottenWords.map((w) => w.hanzi) : []),
    [prioritizeForgotten, forgottenWords]
  );

  const dozenSaladExams = useMemo(
    () => buildDozenMixedExams(activeSaladPoolCount, saladBatchSeed, forgottenHanziList),
    [activeSaladPoolCount, saladBatchSeed, forgottenHanziList]
  );

  const activeExamList = examBankMode === 'salad' ? dozenSaladExams : OFFICIAL_HSK1_EXAMS;
  const safeSelectedIdx = Math.min(selectedIdx, activeExamList.length - 1);
  const exam = examBankMode === 'salad' && liveRandomExam ? liveRandomExam : activeExamList[safeSelectedIdx];

  // Triggered from ForgottenWordsWidget ("Xào đề ưu tiên từ này")
  useEffect(() => {
    if (!externalSaladTrigger) return;
    stopSpeaking();
    setExamBankMode('salad');
    setPrioritizeForgotten(true);
    const freshSeed = Date.now() % 100000;
    const freshExam = buildMixedSaladExam({
      index: 1,
      poolCount: activeSaladPoolCount,
      seed: freshSeed,
      priorityHanziList: forgottenWords.map((w) => w.hanzi),
      isCustomShuffle: true,
    });
    setLiveRandomExam(freshExam);
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setAutoCapturedCount(0);
    setSection('listening');
    setSecondsLeft(freshExam.durationMinutes * 60);
    setTimerRunning(true);
    setAttemptSeed((s) => s + 1);
    onConsumedSaladTrigger?.();
    window.scrollTo({ top: 0, behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSaladTrigger]);

  // Build shuffled view of the current exam for this attemptSeed
  const prepared = useMemo(() => {
    const seedPrefix = `${exam.id}-${attemptSeed}`;

    const lPart1 = exam.listening.part1;
    const lPart2 = exam.listening.part2.map((q) => {
      const sh = getShuffledMC(q.options, q.answer, `${seedPrefix}-${q.id}`);
      return { ...q, options: sh.options, answer: sh.answer };
    });
    const lPart3 = exam.listening.part3.map((q) => {
      const sh = getShuffledMC(q.options, q.answer, `${seedPrefix}-${q.id}`);
      return { ...q, options: sh.options, answer: sh.answer };
    });
    const lPart4 = exam.listening.part4.map((q) => {
      const sh = getShuffledMC(q.options, q.answer, `${seedPrefix}-${q.id}`);
      return { ...q, options: sh.options, answer: sh.answer };
    });

    const rPart1 = exam.reading.part1;
    const rPart2Bank = getShuffledBank(exam.reading.part2.bank, `${seedPrefix}-rp2`);
    const rPart2 = {
      instruction: exam.reading.part2.instruction,
      bank: rPart2Bank.bank,
      questions: exam.reading.part2.questions.map((q) => ({
        ...q,
        answerDisplayKey: rPart2Bank.origToDisplay[q.answerKey],
      })),
    };

    const rPart3Bank = getShuffledBank(exam.reading.part3.bank, `${seedPrefix}-rp3`);
    const rPart3 = {
      instruction: exam.reading.part3.instruction,
      bank: rPart3Bank.bank,
      questions: exam.reading.part3.questions.map((q) => ({
        ...q,
        answerDisplayKey: rPart3Bank.origToDisplay[q.answerKey],
      })),
    };

    const rPart4Bank = getShuffledBank(exam.reading.part4.bank, `${seedPrefix}-rp4`);
    const rPart4 = {
      instruction: exam.reading.part4.instruction,
      bank: rPart4Bank.bank,
      questions: exam.reading.part4.questions.map((q) => ({
        ...q,
        answerDisplayKey: rPart4Bank.origToDisplay[q.answerKey],
      })),
    };

    const allQuestions = [
      ...lPart1.map((q) => ({ ...q, section: 'listening', part: 'l1', correctVal: q.answer })),
      ...lPart2.map((q) => ({ ...q, section: 'listening', part: 'l2', correctVal: q.answer })),
      ...lPart3.map((q) => ({ ...q, section: 'listening', part: 'l3', correctVal: q.answer })),
      ...lPart4.map((q) => ({ ...q, section: 'listening', part: 'l4', correctVal: q.answer })),
      ...rPart1.map((q) => ({ ...q, section: 'reading', part: 'r1', correctVal: q.answer })),
      ...rPart2.questions.map((q) => ({ ...q, section: 'reading', part: 'r2', correctVal: q.answerDisplayKey })),
      ...rPart3.questions.map((q) => ({ ...q, section: 'reading', part: 'r3', correctVal: q.answerDisplayKey })),
      ...rPart4.questions.map((q) => ({ ...q, section: 'reading', part: 'r4', correctVal: q.answerDisplayKey })),
    ];

    return {
      lPart1,
      lPart2,
      lPart3,
      lPart4,
      rPart1,
      rPart2,
      rPart3,
      rPart4,
      allQuestions,
    };
  }, [exam, attemptSeed]);

  // Countdown effect in exam mode
  useEffect(() => {
    if (mode !== 'exam' || submitted || !timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [mode, submitted, timerRunning]);

  // Auto-submit when timer reaches 0
  useEffect(() => {
    if (mode === 'exam' && secondsLeft === 0 && !submitted) {
      handleSubmit();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode, submitted]);

  // Stop speech on unmount or exam switch
  useEffect(() => {
    return () => stopSpeaking();
  }, [selectedIdx]);

  const answeredCount = prepared.allQuestions.filter((q) => answers[q.id] !== undefined).length;

  const scoreReport = useMemo(() => {
    const partCorrect = { l1: 0, l2: 0, l3: 0, l4: 0, r1: 0, r2: 0, r3: 0, r4: 0 };
    for (const q of prepared.allQuestions) {
      if (answers[q.id] === q.correctVal) {
        partCorrect[q.part] += 1;
      }
    }
    const listeningCorrect = partCorrect.l1 + partCorrect.l2 + partCorrect.l3 + partCorrect.l4;
    const readingCorrect = partCorrect.r1 + partCorrect.r2 + partCorrect.r3 + partCorrect.r4;
    const listeningScore = listeningCorrect * 5;
    const readingScore = readingCorrect * 5;
    const totalScore = listeningScore + readingScore;
    const passed = totalScore >= exam.passingScore;
    return {
      partCorrect,
      listeningCorrect,
      readingCorrect,
      listeningScore,
      readingScore,
      totalScore,
      passed,
    };
  }, [prepared.allQuestions, answers, exam.passingScore]);

  const handleSelectExam = (idx) => {
    stopSpeaking();
    setLiveRandomExam(null);
    setSelectedIdx(idx);
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setAutoCapturedCount(0);
    setSection('listening');
    const target = activeExamList[idx] || activeExamList[0];
    setSecondsLeft((target?.durationMinutes || 35) * 60);
    setTimerRunning(true);
    setAttemptSeed((s) => s + 1);
  };

  const handleGenerateLiveSalad = () => {
    stopSpeaking();
    const freshSeed = Math.floor(Date.now() % 100000) + Math.floor(Math.random() * 997);
    const freshExam = buildMixedSaladExam({
      index: 1,
      poolCount: activeSaladPoolCount,
      seed: freshSeed,
      priorityHanziList: forgottenHanziList,
      isCustomShuffle: true,
    });
    setExamBankMode('salad');
    setLiveRandomExam(freshExam);
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setAutoCapturedCount(0);
    setSection('listening');
    setSecondsLeft(freshExam.durationMinutes * 60);
    setTimerRunning(true);
    setAttemptSeed((s) => s + 1);
    flashActionToast(`🎲 Đã xào xong ${freshExam.title} (40 câu mới tinh)!`);
  };

  const handleReshuffleDozen = () => {
    stopSpeaking();
    const nextBatch = saladBatchSeed + 1;
    setLiveRandomExam(null);
    setSaladBatchSeed(nextBatch);
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setAutoCapturedCount(0);
    setSecondsLeft(35 * 60);
    setTimerRunning(true);
    setAttemptSeed((s) => s + 1);
    flashActionToast(`🔄 Đã đổi xong 12 đề Trộn Gỏi mới (Đợt #${nextBatch + 1})!`);
  };

  const handleRestart = () => {
    stopSpeaking();
    setAnswers({});
    setRevealedHints({});
    setSubmitted(false);
    setAutoCapturedCount(0);
    setSecondsLeft(exam.durationMinutes * 60);
    setTimerRunning(true);
    setAttemptSeed((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const collectVocabFromQuestion = (q) => {
    if (q?.vocabWord && q.vocabWord.hanzi) return [q.vocabWord];
    const text = getQuestionChineseText(q);
    return extractKnownVocab(text, 2);
  };

  const recordExamScore = (report, targetExam) => {
    setBestScores((prev) => {
      const prevBest = prev[targetExam.id] || 0;
      const nextBest = Math.max(prevBest, report.totalScore);
      const next = { ...prev, [targetExam.id]: nextBest };
      try {
        localStorage.setItem(LS_OFFICIAL_BEST_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });

    setScoreHistory((prev) => {
      const entry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        examId: targetExam.id,
        examCode: targetExam.code,
        examTitle: targetExam.title,
        score: report.totalScore,
        listeningScore: report.listeningScore,
        readingScore: report.readingScore,
        passed: report.totalScore >= targetExam.passingScore,
        timestamp: Date.now(),
      };
      const next = [entry, ...prev].slice(0, 30);
      try {
        localStorage.setItem(LS_OFFICIAL_HISTORY_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSetAnswer = (qId, val) => {
    if (submitted) return;
    const nextAnswers = { ...answers, [qId]: val };
    setAnswers(nextAnswers);
    // In instant practice mode, immediately record wrong answers to Forgotten Words
    if (mode === 'practice') {
      const q = prepared.allQuestions.find((item) => item.id === qId);
      if (q && val !== q.correctVal && onAddForgottenWords) {
        const missed = collectVocabFromQuestion(q);
        if (missed.length) onAddForgottenWords(missed, 'practice_wrong');
      }
      // Auto-save score once all 40 questions are answered in practice mode
      const nextAnsweredCount = prepared.allQuestions.filter((item) => nextAnswers[item.id] !== undefined).length;
      if (nextAnsweredCount === prepared.allQuestions.length) {
        const listeningCorrect = prepared.allQuestions
          .slice(0, 20)
          .filter((item) => nextAnswers[item.id] === item.correctVal).length;
        const readingCorrect = prepared.allQuestions
          .slice(20, 40)
          .filter((item) => nextAnswers[item.id] === item.correctVal).length;
        const totalScore = (listeningCorrect + readingCorrect) * 5;
        recordExamScore(
          { listeningScore: listeningCorrect * 5, readingScore: readingCorrect * 5, totalScore },
          exam
        );
        setSubmitted(true);
        flashActionToast(`🏆 Đã lưu điểm Luyện đề: ${totalScore}/200!`);
      }
    }
  };

  const handleSubmit = () => {
    if (submitted) return;
    stopSpeaking();
    setSubmitted(true);
    setTimerRunning(false);

    // Auto-capture wrong answers into Forgotten Words widget
    if (onAddForgottenWords) {
      const missedWords = [];
      const seenHanzi = new Set();
      for (const q of prepared.allQuestions) {
        if (answers[q.id] !== q.correctVal) {
          for (const w of collectVocabFromQuestion(q)) {
            if (!seenHanzi.has(w.hanzi)) {
              seenHanzi.add(w.hanzi);
              missedWords.push(w);
            }
          }
        }
      }
      if (missedWords.length > 0) {
        onAddForgottenWords(missedWords, 'exam_wrong');
        setAutoCapturedCount(missedWords.length);
      }
    }

    // Save best score + history
    recordExamScore(scoreReport, exam);

    if (scoreReport.totalScore >= exam.passingScore) {
      confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 } });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const jumpToQuestion = (q) => {
    setSection(q.section);
    setTimeout(() => {
      const el = document.getElementById(`q-card-${q.id}`);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  const isReviewing = (qId) => submitted || (mode === 'practice' && answers[qId] !== undefined);

  const requiredWordsForSelected = exam.milestoneWords ?? OFFICIAL_EXAM_MILESTONES[safeSelectedIdx] ?? 100;
  const isCurrentExamLocked = examBankMode === 'official' && enforceExamLock && masteredCount < requiredWordsForSelected;

  return (
    <div className="space-y-6">
      {/* Top Official Exam Selector + Mode Bar */}
      <div className="rounded-2xl card-saiyan p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFE600] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
              <Award className="w-3.5 h-3.5" />
              Cơ Cấu Thi Thật HSK 1 Chuẩn Quốc Tế
            </div>
            <p className="text-xs text-zinc-400 mt-1">
              Đủ 40 câu (20 Nghe + 20 Đọc • 8 phần chuẩn) • Tổng 200 điểm (Đạt ≥ 120 điểm) • Xáo đáp án ngẫu nhiên mỗi lượt thi.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Mode switch: Exam vs Practice */}
            <div className="inline-flex rounded-xl bg-[#0F111A] p-1 border-2 border-[#09090B]">
              <button
                type="button"
                onClick={() => {
                  setMode('exam');
                  if (!submitted) setTimerRunning(true);
                }}
                className={`rounded-lg px-3 py-1.5 text-xs font-black cursor-pointer transition ${
                  mode === 'exam' ? 'bg-[#FFE600] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                ⏱️ Thi thật (35p)
              </button>
              <button
                type="button"
                onClick={() => setMode('practice')}
                className={`rounded-lg px-3 py-1.5 text-xs font-black cursor-pointer transition ${
                  mode === 'practice' ? 'bg-[#4ADE80] text-black' : 'text-zinc-400 hover:text-white'
                }`}
              >
                💡 Luyện đề (chấm ngay)
              </button>
            </div>

            <button
              type="button"
              onClick={() => setShowPinyin((v) => !v)}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#252A40] text-zinc-200 px-3 py-2 text-xs font-black cursor-pointer"
            >
              {showPinyin ? <Eye className="w-3.5 h-3.5 text-[#38BDF8]" /> : <EyeOff className="w-3.5 h-3.5 text-zinc-400" />}
              {showPinyin ? 'Đang hiện Pinyin' : 'Đang ẩn Pinyin'}
            </button>

            <button
              type="button"
              onClick={() => setShowExtraVocab((v) => !v)}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#252A40] text-zinc-200 px-3 py-2 text-xs font-black cursor-pointer"
            >
              <BookMarked className={`w-3.5 h-3.5 ${showExtraVocab ? 'text-[#FACC15]' : 'text-zinc-400'}`} />
              {showExtraVocab ? 'Hiện nghĩa từ lấn chặng' : 'Ẩn nghĩa từ lấn chặng'}
            </button>

            <button
              type="button"
              onClick={handleRestart}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#252A40] text-zinc-200 px-3 py-2 text-xs font-black cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Làm lại & Xáo đề
            </button>
          </div>
        </div>

        {/* Bank Switcher: 12 Mixed Salad Exams vs 13 Stage/Official Exams */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 border-t border-slate-800/80">
          <div className="inline-flex rounded-xl bg-[#090F20] p-1 border-2 border-[#050812]">
            <button
              type="button"
              onClick={() => {
                setExamBankMode('salad');
                setLiveRandomExam(null);
                setSelectedIdx(0);
                setAnswers({});
                setSubmitted(false);
                setAutoCapturedCount(0);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 transition ${
                examBankMode === 'salad'
                  ? 'bg-gradient-to-r from-[#FACC15] to-[#4ADE80] text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Shuffle className="w-3.5 h-3.5" />
              🥗 Trộn Gỏi 1 Tá Đề (12 đề từ đã gom)
            </button>
            <button
              type="button"
              onClick={() => {
                setExamBankMode('official');
                setLiveRandomExam(null);
                setSelectedIdx(0);
                setAnswers({});
                setSubmitted(false);
                setAutoCapturedCount(0);
              }}
              className={`rounded-lg px-3.5 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 transition ${
                examBankMode === 'official'
                  ? 'bg-[#38BDF8] text-slate-950'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Award className="w-3.5 h-3.5" />
              🏆 13 Đề Chuẩn Theo Chặng
            </button>
          </div>

          {examBankMode === 'salad' && (
            <div className="flex flex-wrap items-center gap-2">
              {/* Scope toggle */}
              <div className="inline-flex rounded-xl bg-[#090F20] p-1 border border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    setSaladScope('learned');
                    setLiveRandomExam(null);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-black cursor-pointer transition ${
                    saladScope === 'learned' ? 'bg-[#38BDF8] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  🔥 Từ đã học ({learnedPoolCount} từ)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSaladScope('all500');
                    setLiveRandomExam(null);
                  }}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-black cursor-pointer transition ${
                    saladScope === 'all500' ? 'bg-[#C084FC] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  ⚡ Full 500 từ
                </button>
              </div>

              <button
                type="button"
                onClick={() => setPrioritizeForgotten((v) => !v)}
                className={`rounded-xl px-3 py-1.5 text-[11px] font-black cursor-pointer inline-flex items-center gap-1.5 border transition ${
                  prioritizeForgotten
                    ? 'bg-[#FF5757]/20 text-[#FF5757] border-[#FF5757]/60'
                    : 'bg-[#16203D] text-slate-400 border-slate-700'
                }`}
                title="Ưu tiên trộn các từ trong sổ Từ hay quên vào đề"
              >
                <Brain className="w-3.5 h-3.5" />
                {prioritizeForgotten ? `Ưu tiên từ hay quên (${forgottenWords.length})` : 'Tắt ưu tiên từ quên'}
              </button>

              <button
                type="button"
                onClick={handleGenerateLiveSalad}
                className="btn-arcade rounded-xl bg-gradient-to-r from-[#FACC15] to-[#FB923C] text-slate-950 px-3.5 py-1.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                🎲 Xào Đề Mới Ngay
              </button>

              <button
                type="button"
                onClick={handleReshuffleDozen}
                className="btn-arcade rounded-xl bg-[#1E2949] text-slate-200 px-3 py-1.5 text-[11px] font-black cursor-pointer inline-flex items-center gap-1.5"
                title="Tạo mới toàn bộ 12 đề bên dưới"
              >
                <Shuffle className="w-3.5 h-3.5 text-[#4ADE80]" />
                Đổi 12 đề mới {saladBatchSeed > 0 ? `(Đợt #${saladBatchSeed + 1})` : ''}
              </button>
            </div>
          )}
        </div>

        {/* Motivation Scoreboard Strip */}
        <div className="rounded-xl bg-[#0A1022] border border-slate-800/90 p-3 space-y-2.5">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div className="rounded-lg bg-[#111933] border border-slate-800 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">Lượt đã thi</span>
              <span className="font-mono-num text-base font-black text-white">{motivationStats.totalAttempts}</span>
            </div>
            <div className="rounded-lg bg-[#111933] border border-slate-800 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">Đạt ≥120đ</span>
              <span className="font-mono-num text-base font-black text-[#4ADE80]">{motivationStats.passedAttempts}</span>
            </div>
            <div className="rounded-lg bg-[#111933] border border-slate-800 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">Cao nhất</span>
              <span className="font-mono-num text-base font-black text-[#FACC15]">
                {motivationStats.highestScore > 0 ? `${motivationStats.highestScore}/200` : '—'}
              </span>
            </div>
            <div className="rounded-lg bg-[#111933] border border-slate-800 px-3 py-2 flex items-center justify-between">
              <span className="text-[11px] font-bold text-slate-400">Trung bình</span>
              <span className="font-mono-num text-base font-black text-[#38BDF8]">
                {motivationStats.avgScore > 0 ? `${motivationStats.avgScore}/200` : '—'}
              </span>
            </div>
          </div>

          {motivationStats.recentAttempts.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
              <span className="font-black text-slate-400 mr-1">Gần nhất:</span>
              {motivationStats.recentAttempts.map((h) => (
                <span
                  key={h.id}
                  className={`font-mono-num font-black px-2 py-0.5 rounded-md border ${
                    h.passed
                      ? 'bg-[#4ADE80]/15 text-[#4ADE80] border-[#4ADE80]/30'
                      : 'bg-amber-500/15 text-amber-300 border-amber-500/30'
                  }`}
                  title={`${h.examTitle} — Nghe ${h.listeningScore}/100, Đọc ${h.readingScore}/100`}
                >
                  {h.examCode}: {h.score}/200 {h.passed ? '✓' : ''}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Action Toast Feedback (when shuffling exams) */}
        <AnimatePresence>
          {actionToast && (
            <motion.div
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              className="rounded-xl bg-[#4ADE80]/15 border border-[#4ADE80]/60 px-3.5 py-2 text-xs font-black text-[#4ADE80]"
            >
              {actionToast}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Live custom shuffled exam banner */}
        {examBankMode === 'salad' && liveRandomExam && (
          <div className="rounded-xl bg-gradient-to-r from-[#FACC15]/20 via-[#FB923C]/15 to-[#4ADE80]/20 border border-[#FACC15]/60 px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-black text-[#FACC15]">
              ⚡ Đang làm: {liveRandomExam.title} — {liveRandomExam.subtitle}
            </div>
            <button
              type="button"
              onClick={handleGenerateLiveSalad}
              className="rounded-lg bg-[#FACC15] text-slate-950 px-2.5 py-1 text-[11px] font-black cursor-pointer"
            >
              🎲 Xào đề khác
            </button>
          </div>
        )}

        {/* Exam Cards Grid */}
        <div className={`grid grid-cols-1 sm:grid-cols-2 ${examBankMode === 'salad' ? 'lg:grid-cols-4' : 'md:grid-cols-3'} gap-3`}>
          {activeExamList.map((ex, idx) => {
            const active = !liveRandomExam && idx === safeSelectedIdx;
            const best = bestScores[ex.id];
            const reqWords = ex.milestoneWords ?? OFFICIAL_EXAM_MILESTONES[idx] ?? 100;
            const locked = examBankMode === 'official' && enforceExamLock && masteredCount < reqWords;
            return (
              <button
                key={ex.id}
                type="button"
                onClick={() => {
                  handleSelectExam(idx);
                  if (locked) {
                    onQuoteChange?.(getVegetaQuote('exam_locked', { required: reqWords }));
                  }
                }}
                className={`btn-arcade text-left rounded-xl p-3.5 cursor-pointer flex flex-col justify-between gap-2 ${
                  active
                    ? locked
                      ? 'bg-[#1C1427] text-white border-[#FACC15]'
                      : 'text-black'
                    : locked
                      ? 'bg-[#090F20] text-slate-400 opacity-80'
                      : 'bg-[#0F172E] text-zinc-200'
                }`}
                style={active && !locked ? { backgroundColor: ex.accent } : undefined}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-num text-[10px] font-black px-2 py-0.5 rounded inline-flex items-center gap-1 ${
                        active && !locked ? 'bg-black/20 text-black' : 'bg-[#16203D] text-slate-300'
                      }`}
                    >
                      {locked ? <Lock className="w-3 h-3 text-[#FACC15]" /> : <Unlock className="w-3 h-3 text-[#34D399]" />}
                      {ex.code}
                    </span>
                    {locked ? (
                      <span className="font-mono-num text-[10px] font-black px-2 py-0.5 rounded bg-[#FACC15]/15 text-[#FACC15]">
                        Cần {reqWords} từ
                      </span>
                    ) : best !== undefined ? (
                      <span
                        className={`font-mono-num text-[11px] font-black px-2 py-0.5 rounded ${
                          best >= ex.passingScore
                            ? active
                              ? 'bg-black text-[#4ADE80]'
                              : 'bg-[#4ADE80]/20 text-[#4ADE80]'
                            : active
                              ? 'bg-black/20 text-black'
                              : 'bg-amber-500/20 text-amber-300'
                        }`}
                      >
                        🏆 {best}/200 {best >= ex.passingScore ? '✓' : ''}
                      </span>
                    ) : (
                      <span
                        className={`font-mono-num text-[10px] font-bold px-2 py-0.5 rounded ${
                          active ? 'bg-black/15 text-black/80' : 'bg-slate-800/80 text-slate-500'
                        }`}
                      >
                        Chưa làm
                      </span>
                    )}
                  </div>
                  <div className="text-sm font-black mt-1.5 leading-snug">{ex.title}</div>
                  <div className={`text-[11px] mt-0.5 ${active && !locked ? 'text-black/75 font-bold' : 'text-zinc-400'}`}>
                    {ex.level} • 40 câu {locked ? `• Đã thuộc ${masteredCount}/${reqWords} từ` : ''}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {isCurrentExamLocked ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="rounded-3xl card-saiyan p-8 text-center max-w-2xl mx-auto space-y-5 border-2 border-[#FACC15]/40"
        >
          <div className="w-16 h-16 mx-auto rounded-2xl bg-[#FACC15]/15 border-2 border-[#FACC15] flex items-center justify-center text-[#FACC15]">
            <Lock className="w-8 h-8" />
          </div>
          <div>
            <div className="text-xs font-black uppercase tracking-wider text-[#FACC15]">
              Đề Thi Thật Đang Khóa — Phòng Trọng Lực Yêu Cầu Nạp Từ
            </div>
            <h3 className="text-2xl font-black text-white mt-1.5">
              Cần thuộc ít nhất {requiredWordsForSelected} từ HSK 1 để mở {exam.title}
            </h3>
            <p className="text-sm text-slate-300 mt-2">
              Hiện tại bro đã thuộc <strong className="font-mono-num text-[#38BDF8]">{masteredCount} / {requiredWordsForSelected}</strong> từ.
              Học thêm <strong className="font-mono-num text-[#FACC15]">{requiredWordsForSelected - masteredCount}</strong> từ nữa trong Lộ Trình 500 Từ để vào thi thật không bị ngợp nhé!
            </p>
          </div>

          <div className="max-w-md mx-auto h-3 rounded-full bg-[#070B19] border border-slate-700 overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-[#FACC15]"
              style={{ width: `${Math.min(100, Math.round((masteredCount / requiredWordsForSelected) * 100))}%` }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={onGoToTraining}
              className="btn-arcade rounded-xl bg-[#FACC15] text-slate-950 px-6 py-3.5 text-xs font-black cursor-pointer inline-flex items-center gap-2"
            >
              <Flame className="w-4 h-4" />
              Vào Lộ Trình 500 Từ Cày Tiếp Ngay!
            </button>
          </div>
          <p className="text-[11px] text-slate-500">
            (Mẹo: Nếu bro muốn xem trước đề thi thật sớm, có thể tắt mục “Khóa Đề Thi Thật” trong nút Cài đặt ở góc trên bên phải.)
          </p>
        </motion.div>
      ) : (
      <>

      {/* Official Score Report Banner (shown after Submit) */}
      {submitted && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`rounded-2xl p-5 card-arcade space-y-4 ${
            scoreReport.passed
              ? 'bg-gradient-to-br from-[#132A1E] to-[#191C2B] border-[#4ADE80]'
              : 'bg-gradient-to-br from-[#2B161B] to-[#191C2B] border-[#FF5757]'
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={`rounded-2xl p-3 border-2 border-[#09090B] ${
                  scoreReport.passed ? 'bg-[#4ADE80] text-black' : 'bg-[#FF5757] text-white'
                }`}
              >
                <Trophy className="w-7 h-7" />
              </div>
              <div>
                <div className="text-xs font-black uppercase tracking-wider text-zinc-300">
                  Kết Quả {exam.title}
                </div>
                <div className="text-2xl font-black flex items-baseline gap-2.5 flex-wrap">
                  <span className="font-mono-num text-3xl text-[#FFE600]">
                    {scoreReport.totalScore} / 200 điểm
                  </span>
                  <span
                    className={`text-sm px-2.5 py-0.5 rounded-lg font-black ${
                      scoreReport.passed ? 'bg-[#4ADE80] text-black' : 'bg-[#FF5757] text-white'
                    }`}
                  >
                    {scoreReport.passed ? '🎉 ĐẠT CHUẨN HSK 1 (≥120)' : '💪 CHƯA ĐẠT (<120)'}
                  </span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRestart}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#FFE600] text-black px-4 py-2.5 text-xs font-black cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Thi lại đề này (Xáo đáp án mới)
            </button>
          </div>

          {autoCapturedCount > 0 && (
            <div className="rounded-xl bg-[#FF5757]/15 border border-[#FF5757]/50 px-3.5 py-2 text-xs font-bold text-[#FCA5A5] flex items-center gap-2">
              <Brain className="w-4 h-4 text-[#FF5757] shrink-0" />
              <span>
                Đã tự động ghi <strong>{autoCapturedCount} từ làm sai</strong> vào khung <strong>“Từ hay quên”</strong> ở góc dưới bên phải để bro ôn lại (học thuộc rồi bấm <em>Nhớ rồi</em> là xóa!).
              </span>
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {/* Listening breakdown */}
            <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#09090B] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#FFE600] flex items-center gap-1.5">
                  <Headphones className="w-4 h-4" /> Phần I: Nghe hiểu
                </span>
                <span className="font-mono-num text-sm font-black text-white">
                  {scoreReport.listeningScore}/100 ({scoreReport.listeningCorrect}/20 câu)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {[
                  { label: 'P1 (Đ/S)', val: scoreReport.partCorrect.l1 },
                  { label: 'P2 (Câu)', val: scoreReport.partCorrect.l2 },
                  { label: 'P3 (Thoại)', val: scoreReport.partCorrect.l3 },
                  { label: 'P4 (Hỏi)', val: scoreReport.partCorrect.l4 },
                ].map((p) => (
                  <div key={p.label} className="rounded-lg bg-[#191C2B] py-1.5 px-1 border border-zinc-800">
                    <div className="text-[10px] text-zinc-400 font-bold">{p.label}</div>
                    <div className="font-mono-num text-xs font-black text-[#FFE600]">{p.val}/5</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Reading breakdown */}
            <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#09090B] space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#38BDF8] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4" /> Phần II: Đọc hiểu
                </span>
                <span className="font-mono-num text-sm font-black text-white">
                  {scoreReport.readingScore}/100 ({scoreReport.readingCorrect}/20 câu)
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 text-center">
                {[
                  { label: 'P1 (Đ/S)', val: scoreReport.partCorrect.r1 },
                  { label: 'P2 (Ghép)', val: scoreReport.partCorrect.r2 },
                  { label: 'P3 (H-Đ)', val: scoreReport.partCorrect.r3 },
                  { label: 'P4 (Điền)', val: scoreReport.partCorrect.r4 },
                ].map((p) => (
                  <div key={p.label} className="rounded-lg bg-[#191C2B] py-1.5 px-1 border border-zinc-800">
                    <div className="text-[10px] text-zinc-400 font-bold">{p.label}</div>
                    <div className="font-mono-num text-xs font-black text-[#38BDF8]">{p.val}/5</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Main 2-Column Exam Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sticky Sidebar: Timer + 1-40 Navigator + Submit */}
        <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
          {/* Timer & Progress Card */}
          <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Clock className={`w-5 h-5 ${secondsLeft < 300 && mode === 'exam' ? 'text-[#FF5757] animate-pulse' : 'text-[#FFE600]'}`} />
                <div>
                  <div className="text-[11px] font-bold text-zinc-400">
                    {mode === 'exam' ? 'Thời gian còn lại' : 'Chế độ Luyện đề'}
                  </div>
                  <div className="font-mono-num text-xl font-black text-white">
                    {mode === 'exam' ? formatTime(secondsLeft) : 'Không giới hạn'}
                  </div>
                </div>
              </div>
              {mode === 'exam' && !submitted && (
                <button
                  type="button"
                  onClick={() => setTimerRunning((r) => !r)}
                  className="btn-arcade rounded-lg bg-[#252A40] text-zinc-200 px-2.5 py-1.5 text-[11px] font-black cursor-pointer inline-flex items-center gap-1"
                >
                  {timerRunning ? <Square className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                  {timerRunning ? 'Tạm dừng' : 'Tiếp tục'}
                </button>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-zinc-400">Tiến độ làm bài</span>
                <span className="font-mono-num text-[#4ADE80]">{answeredCount} / 40 câu</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#0F111A] overflow-hidden border border-zinc-800">
                <div
                  className="h-full bg-[#4ADE80] transition-all duration-300"
                  style={{ width: `${(answeredCount / 40) * 100}%` }}
                />
              </div>
            </div>

            {/* Section Switcher */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                onClick={() => setSection('listening')}
                className={`btn-arcade rounded-xl py-2.5 px-2 text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 ${
                  section === 'listening' ? 'bg-[#FFE600] text-black' : 'bg-[#0F111A] text-zinc-300'
                }`}
              >
                <Headphones className="w-3.5 h-3.5" />
                Nghe (1–20)
              </button>
              <button
                type="button"
                onClick={() => setSection('reading')}
                className={`btn-arcade rounded-xl py-2.5 px-2 text-xs font-black cursor-pointer flex items-center justify-center gap-1.5 ${
                  section === 'reading' ? 'bg-[#38BDF8] text-black' : 'bg-[#0F111A] text-zinc-300'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" />
                Đọc (21–40)
              </button>
            </div>

            {!submitted && (
              <button
                type="button"
                onClick={handleSubmit}
                className="btn-arcade w-full rounded-xl bg-[#4ADE80] text-black py-3 text-sm font-black cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-4 h-4" />
                Nộp bài & Chấm điểm ({answeredCount}/40)
              </button>
            )}
          </div>

          {/* 1-40 Question Grid */}
          <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
            <div className="text-xs font-black uppercase tracking-wider text-zinc-400">
              Phiếu Trả Lời (40 câu)
            </div>

            <div className="space-y-2">
              <div className="text-[11px] font-black text-[#FFE600]">I. Nghe hiểu (1–20)</div>
              <div className="grid grid-cols-5 gap-1.5">
                {prepared.allQuestions.slice(0, 20).map((q) => {
                  const ans = answers[q.id];
                  const hasAns = ans !== undefined;
                  const showGrade = submitted || (mode === 'practice' && hasAns);
                  const ok = ans === q.correctVal;
                  let cls = 'bg-[#0F111A] text-zinc-400 border-zinc-800';
                  if (showGrade) {
                    cls = ok
                      ? 'bg-[#4ADE80] text-black border-[#09090B]'
                      : 'bg-[#FF5757] text-white border-[#09090B]';
                  } else if (hasAns) {
                    cls = 'bg-[#FFE600] text-black border-[#09090B]';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => jumpToQuestion(q)}
                      className={`font-mono-num rounded-lg py-1.5 text-xs font-black border cursor-pointer hover:brightness-110 ${cls}`}
                    >
                      {q.num}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              <div className="text-[11px] font-black text-[#38BDF8]">II. Đọc hiểu (21–40)</div>
              <div className="grid grid-cols-5 gap-1.5">
                {prepared.allQuestions.slice(20, 40).map((q) => {
                  const ans = answers[q.id];
                  const hasAns = ans !== undefined;
                  const showGrade = submitted || (mode === 'practice' && hasAns);
                  const ok = ans === q.correctVal;
                  let cls = 'bg-[#0F111A] text-zinc-400 border-zinc-800';
                  if (showGrade) {
                    cls = ok
                      ? 'bg-[#4ADE80] text-black border-[#09090B]'
                      : 'bg-[#FF5757] text-white border-[#09090B]';
                  } else if (hasAns) {
                    cls = 'bg-[#38BDF8] text-black border-[#09090B]';
                  }
                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => jumpToQuestion(q)}
                      className={`font-mono-num rounded-lg py-1.5 text-xs font-black border cursor-pointer hover:brightness-110 ${cls}`}
                    >
                      {q.num}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </aside>

        {/* Right Main Exam Content */}
        <main className="lg:col-span-8 space-y-6">
          <AnimatePresence mode="wait">
            {section === 'listening' ? (
              <motion.div
                key="official-listening"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* LISTENING PART 1: Câu 1-5 Đúng/Sai */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#FFE600] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">🎧 Nghe — Phần 1 (Câu 1–5): Nghe & Chọn Đúng / Sai</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  {prepared.lPart1.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    const hintOpen = review || (mode === 'practice' && revealedHints[q.id]);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-num rounded-lg bg-[#FFE600] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                            Câu {q.num}
                          </span>
                          <div className="flex items-center gap-2">
                            {noAudioMode ? (
                              <span className="inline-flex items-center gap-1 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/40 text-[#FACC15] px-2.5 py-1 text-[11px] font-black">
                                🔇 Không tai nghe
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.92)}
                                  className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#4ADE80] text-black px-3 py-1.5 text-xs font-black cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5" /> Nghe
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.68)}
                                  className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#38BDF8] text-black px-2.5 py-1.5 text-xs font-black cursor-pointer"
                                >
                                  <Turtle className="w-3.5 h-3.5" /> 0.7x
                                </button>
                              </>
                            )}
                            {mode === 'practice' && (
                              <button
                                type="button"
                                onClick={() => setRevealedHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                                className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" /> Chữ
                              </button>
                            )}
                          </div>
                        </div>

                        {noAudioMode && !hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] px-3.5 py-2.5 border-2 border-[#FACC15]/40">
                            <div className="text-[11px] font-bold text-[#FACC15] uppercase tracking-wider">Đọc Pinyin:</div>
                            <div className="text-base font-black text-white mt-0.5">{q.pinyin}</div>
                          </div>
                        )}

                        <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#09090B] flex items-center gap-3">
                          <div className="text-4xl shrink-0">{q.emoji}</div>
                          <div>
                            <div className="text-xs font-bold text-zinc-400">Hình / Tình huống:</div>
                            <div className="text-base font-black text-white">{q.scene}</div>
                          </div>
                        </div>

                        {hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] px-3 py-2 border border-zinc-700">
                            <span className="font-hanzi text-lg font-bold text-[#FFE600]">{q.audioText}</span>
                            <span className="text-xs text-zinc-400 ml-2">({q.pinyin})</span>
                          </div>
                        )}

                        <div className="grid grid-cols-2 gap-2.5">
                          {[
                            { val: true, label: '✓ Đúng (对)' },
                            { val: false, label: '✗ Sai (错)' },
                          ].map((btn) => {
                            const isPicked = picked === btn.val;
                            const isCorrect = btn.val === q.answer;
                            let cls = isPicked ? 'bg-[#FFE600] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={String(btn.val)}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, btn.val)}
                                className={`btn-arcade rounded-xl py-3 text-sm font-black cursor-pointer ${cls}`}
                              >
                                {btn.label}
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              💡 <span className="font-black text-[#FFE600]">Giải thích:</span> {q.explain}
                            </div>
                            {onPinForgottenWord && (
                              <button
                                type="button"
                                onClick={() => {
                                  const words = collectVocabFromQuestion(q);
                                  if (words.length) onAddForgottenWords?.(words, 'manual');
                                }}
                                className="rounded-lg bg-[#FF5757]/15 hover:bg-[#FF5757] text-[#FF5757] hover:text-white border border-[#FF5757]/40 px-2 py-1 text-[11px] font-black cursor-pointer inline-flex items-center gap-1 transition shrink-0"
                                title="Ghim từ trong câu này vào khung Từ hay quên"
                              >
                                <Pin className="w-3 h-3" />
                                Hay quên
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* LISTENING PART 2: Câu 6-10 Nghe câu đơn */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#FFE600] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">🎧 Nghe — Phần 2 (Câu 6–10): Nghe Câu Đơn Chọn Đáp Án Đúng</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  {prepared.lPart2.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    const hintOpen = review || (mode === 'practice' && revealedHints[q.id]);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="font-mono-num rounded-lg bg-[#FFE600] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                            Câu {q.num}
                          </span>
                          <div className="flex items-center gap-2">
                            {noAudioMode ? (
                              <span className="inline-flex items-center gap-1 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/40 text-[#FACC15] px-2.5 py-1 text-[11px] font-black">
                                🔇 Không tai nghe
                              </span>
                            ) : (
                              <>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.92)}
                                  className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#4ADE80] text-black px-3 py-1.5 text-xs font-black cursor-pointer"
                                >
                                  <Volume2 className="w-3.5 h-3.5" /> Nghe chuẩn
                                </button>
                                <button
                                  type="button"
                                  onClick={() => speakChinese(q.audioText, 0.68)}
                                  className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#38BDF8] text-black px-2.5 py-1.5 text-xs font-black cursor-pointer"
                                >
                                  <Turtle className="w-3.5 h-3.5" /> 0.7x
                                </button>
                              </>
                            )}
                            {mode === 'practice' && (
                              <button
                                type="button"
                                onClick={() => setRevealedHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                                className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                              >
                                <Eye className="w-3.5 h-3.5" /> Chữ
                              </button>
                            )}
                          </div>
                        </div>

                        {noAudioMode && !hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] p-3 border-2 border-[#FACC15]/40">
                            <div className="text-[11px] font-bold text-[#FACC15] uppercase tracking-wider mb-0.5">Đọc Pinyin:</div>
                            <div className="text-base font-black text-white">{q.pinyin}</div>
                          </div>
                        )}

                        {hintOpen && (
                          <div className="rounded-xl bg-[#0F111A] p-3 border border-zinc-700">
                            <div className="font-hanzi text-lg font-bold text-[#FFE600]">{q.audioText}</div>
                            <div className="text-xs text-zinc-400 mt-0.5">{q.pinyin}</div>
                          </div>
                        )}

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                          {q.options.map((opt, oIdx) => {
                            const isPicked = picked === oIdx;
                            const isCorrect = oIdx === q.answer;
                            let cls = isPicked ? 'bg-[#FFE600] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, oIdx)}
                                className={`btn-arcade rounded-xl p-3 text-left text-sm font-bold cursor-pointer ${cls}`}
                              >
                                {String.fromCharCode(65 + oIdx)}. {opt}
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700 flex flex-wrap items-center justify-between gap-2">
                            <div>
                              💡 <span className="font-black text-[#FFE600]">Giải thích:</span> {q.explain}
                            </div>
                            {onPinForgottenWord && (
                              <button
                                type="button"
                                onClick={() => {
                                  const words = collectVocabFromQuestion(q);
                                  if (words.length) onAddForgottenWords?.(words, 'manual');
                                }}
                                className="rounded-lg bg-[#FF5757]/15 hover:bg-[#FF5757] text-[#FF5757] hover:text-white border border-[#FF5757]/40 px-2 py-1 text-[11px] font-black cursor-pointer inline-flex items-center gap-1 transition shrink-0"
                                title="Ghim từ trong câu này vào khung Từ hay quên"
                              >
                                <Pin className="w-3 h-3" />
                                Hay quên
                              </button>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* LISTENING PART 3 & PART 4: Dialogues */}
                {[
                  {
                    title: '🎧 Nghe — Phần 3 (Câu 11–15): Hội Thoại Ngắn (Nam – Nữ)',
                    items: prepared.lPart3,
                  },
                  {
                    title: '🎧 Nghe — Phần 4 (Câu 16–20): Hội Thoại & Câu Hỏi (问)',
                    items: prepared.lPart4,
                  },
                ].map((group) => (
                  <section key={group.title} className="space-y-3">
                    <div className="rounded-xl bg-[#FFE600] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                      <span className="text-sm font-black">{group.title}</span>
                      <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                    </div>

                    {group.items.map((q) => {
                      const picked = answers[q.id];
                      const review = isReviewing(q.id);
                      const hintOpen = review || (mode === 'practice' && revealedHints[q.id]);
                      return (
                        <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="font-mono-num rounded-lg bg-[#FFE600] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                              Câu {q.num}
                            </span>
                            <div className="flex items-center gap-2">
                              {noAudioMode ? (
                                <span className="inline-flex items-center gap-1 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/40 text-[#FACC15] px-2.5 py-1 text-[11px] font-black">
                                  🔇 Không tai nghe
                                </span>
                              ) : (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => speakChineseSequence(q.lines, 0.92)}
                                    className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#4ADE80] text-black px-3 py-1.5 text-xs font-black cursor-pointer"
                                  >
                                    <Volume2 className="w-3.5 h-3.5" /> Nghe hội thoại
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => speakChineseSequence(q.lines, 0.68)}
                                    className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#38BDF8] text-black px-2.5 py-1.5 text-xs font-black cursor-pointer"
                                  >
                                    <Turtle className="w-3.5 h-3.5" /> 0.7x
                                  </button>
                                </>
                              )}
                              {mode === 'practice' && (
                                <button
                                  type="button"
                                  onClick={() => setRevealedHints((p) => ({ ...p, [q.id]: !p[q.id] }))}
                                  className="btn-arcade inline-flex items-center gap-1 rounded-xl bg-[#252A40] text-zinc-200 px-2.5 py-1.5 text-xs font-bold cursor-pointer"
                                >
                                  <Eye className="w-3.5 h-3.5" /> Transcript
                                </button>
                              )}
                            </div>
                          </div>

                          {noAudioMode && !hintOpen && (
                            <div className="rounded-xl bg-[#0F111A] p-3 border-2 border-[#FACC15]/40 space-y-1.5">
                              {q.lines.map((ln, idx) => (
                                <div key={idx} className="text-sm">
                                  <span
                                    className={`inline-block font-black px-1.5 py-0.5 rounded mr-2 text-xs ${
                                      ln.speaker === '男'
                                        ? 'bg-[#38BDF8]/20 text-[#38BDF8]'
                                        : ln.speaker === '女'
                                          ? 'bg-pink-500/20 text-pink-300'
                                          : 'bg-[#FFE600]/20 text-[#FFE600]'
                                    }`}
                                  >
                                    {ln.speaker === '男' ? 'Nam' : ln.speaker === '女' ? 'Nữ' : 'Hỏi'}
                                  </span>
                                  <span className="font-bold text-white">{ln.pinyin}</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="text-sm font-black text-white">❓ {q.question}</div>

                          {hintOpen && (
                            <div className="rounded-xl bg-[#0F111A] p-3 border border-zinc-700 space-y-1.5">
                              {q.lines.map((ln, idx) => (
                                <div key={idx} className="text-xs">
                                  <span
                                    className={`inline-block font-black px-1.5 py-0.5 rounded mr-2 ${
                                      ln.speaker === '男'
                                        ? 'bg-[#38BDF8]/20 text-[#38BDF8]'
                                        : ln.speaker === '女'
                                          ? 'bg-pink-500/20 text-pink-300'
                                          : 'bg-[#FFE600]/20 text-[#FFE600]'
                                    }`}
                                  >
                                    {ln.speaker}
                                  </span>
                                  <span className="font-hanzi text-base font-bold text-white">{ln.text}</span>
                                  <span className="text-zinc-400 ml-2">({ln.pinyin})</span>
                                </div>
                              ))}
                            </div>
                          )}

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {q.options.map((opt, oIdx) => {
                              const isPicked = picked === oIdx;
                              const isCorrect = oIdx === q.answer;
                              let cls = isPicked ? 'bg-[#FFE600] text-black' : 'bg-[#0F111A] text-white';
                              if (review) {
                                if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                                else if (isPicked) cls = 'bg-[#FF5757] text-white';
                                else cls = 'bg-[#0F111A] text-zinc-500';
                              }
                              return (
                                <button
                                  key={oIdx}
                                  type="button"
                                  onClick={() => handleSetAnswer(q.id, oIdx)}
                                  className={`btn-arcade rounded-xl p-3 text-left text-sm font-bold cursor-pointer ${cls}`}
                                >
                                  {String.fromCharCode(65 + oIdx)}. {opt}
                                </button>
                              );
                            })}
                          </div>

                          <ExtraVocabNote
                            text={getQuestionChineseText(q)}
                            milestoneWords={exam.milestoneWords ?? 500}
                            show={showExtraVocab}
                          />

                          {review && (
                            <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                              💡 <span className="font-black text-[#FFE600]">Giải thích:</span> {q.explain}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </section>
                ))}

                {/* Bottom CTA to jump to Reading */}
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => {
                      setSection('reading');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="btn-arcade rounded-xl bg-[#38BDF8] text-black px-5 py-3 text-sm font-black cursor-pointer"
                  >
                    Chuyển sang Phần II: Đọc hiểu (Câu 21–40) →
                  </button>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="official-reading"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="space-y-6"
              >
                {/* READING PART 1: Câu 21-25 Đúng/Sai */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#38BDF8] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">📖 Đọc — Phần 1 (Câu 21–25): Nhìn Hình + Đọc Từ Chọn Đúng / Sai</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  {prepared.rPart1.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                            Câu {q.num}
                          </span>
                          {review && (
                            <span
                              className={`inline-flex items-center gap-1 text-xs font-black ${
                                picked === q.answer ? 'text-[#4ADE80]' : 'text-[#FF5757]'
                              }`}
                            >
                              {picked === q.answer ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                              {picked === q.answer ? 'Đúng' : 'Sai'}
                            </span>
                          )}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#09090B] flex items-center gap-3">
                            <div className="text-4xl shrink-0">{q.emoji}</div>
                            <div>
                              <div className="text-[11px] font-bold text-zinc-400">Hình ảnh</div>
                              <div className="text-sm font-black text-white">{q.scene}</div>
                            </div>
                          </div>
                          <div className="rounded-xl bg-[#0F111A] p-3.5 border-2 border-[#09090B] flex flex-col justify-center items-center text-center">
                            {showPinyin && <div className="text-xs font-bold text-[#38BDF8]">{q.pinyin}</div>}
                            <div className="font-hanzi text-2xl font-black text-white">{q.hanzi}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2.5">
                          {[
                            { val: true, label: '✓ Đúng (对)' },
                            { val: false, label: '✗ Sai (错)' },
                          ].map((btn) => {
                            const isPicked = picked === btn.val;
                            const isCorrect = btn.val === q.answer;
                            let cls = isPicked ? 'bg-[#38BDF8] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={String(btn.val)}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, btn.val)}
                                className={`btn-arcade rounded-xl py-2.5 text-sm font-black cursor-pointer ${cls}`}
                              >
                                {btn.label}
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#38BDF8]">Giải thích:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* READING PART 2: Câu 26-30 Ghép câu với tình huống (A-E) */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#38BDF8] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">📖 Đọc — Phần 2 (Câu 26–30): Ghép Câu Với Tình Huống (A–E)</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  {/* Shared A-E Bank */}
                  <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-2.5">
                    <div className="text-xs font-bold text-zinc-400">{prepared.rPart2.instruction}</div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {prepared.rPart2.bank.map((item) => (
                        <div
                          key={item.displayKey}
                          className="rounded-xl bg-[#0F111A] border border-zinc-800 px-3 py-2 flex items-center gap-2.5"
                        >
                          <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2 py-0.5 text-xs font-black">
                            {item.displayKey}
                          </span>
                          <span className="text-xl">{item.emoji}</span>
                          <span className="text-xs font-bold text-zinc-200">{item.text}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {prepared.rPart2.questions.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                              Câu {q.num}
                            </span>
                            {showPinyin && <div className="text-xs text-[#38BDF8] font-bold mt-2">{q.pinyin}</div>}
                            <div className="font-hanzi text-lg font-bold text-white mt-0.5">{q.hanzi}</div>
                          </div>
                        </div>

                        <div className="grid grid-cols-5 gap-2">
                          {prepared.rPart2.bank.map((b) => {
                            const isPicked = picked === b.displayKey;
                            const isCorrect = b.displayKey === q.answerDisplayKey;
                            let cls = isPicked ? 'bg-[#38BDF8] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={b.displayKey}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, b.displayKey)}
                                className={`btn-arcade rounded-xl py-2.5 text-sm font-black cursor-pointer ${cls}`}
                              >
                                {b.displayKey}
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#38BDF8]">Đáp án {q.answerDisplayKey}:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* READING PART 3: Câu 31-35 Ghép Hỏi - Đáp (A-E) */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#38BDF8] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">📖 Đọc — Phần 3 (Câu 31–35): Ghép Cặp Hỏi – Đáp (A–E)</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-2.5">
                    <div className="text-xs font-bold text-zinc-400">{prepared.rPart3.instruction}</div>
                    <div className="space-y-2">
                      {prepared.rPart3.bank.map((item) => (
                        <div
                          key={item.displayKey}
                          className="rounded-xl bg-[#0F111A] border border-zinc-800 px-3 py-2 flex items-baseline gap-2.5 flex-wrap"
                        >
                          <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2 py-0.5 text-xs font-black shrink-0">
                            {item.displayKey}
                          </span>
                          <span className="font-hanzi text-base font-bold text-white">{item.hanzi}</span>
                          {showPinyin && <span className="text-xs text-zinc-400">{item.pinyin}</span>}
                        </div>
                      ))}
                    </div>
                    <ExtraVocabNote
                      text={prepared.rPart3.bank.map((b) => b.hanzi).join(' ')}
                      milestoneWords={exam.milestoneWords ?? 500}
                      show={showExtraVocab}
                    />
                  </div>

                  {prepared.rPart3.questions.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div>
                          <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                            Câu {q.num}
                          </span>
                          {showPinyin && <div className="text-xs text-[#38BDF8] font-bold mt-2">{q.pinyin}</div>}
                          <div className="font-hanzi text-lg font-bold text-white mt-0.5">{q.hanzi}</div>
                        </div>

                        <div className="grid grid-cols-5 gap-2">
                          {prepared.rPart3.bank.map((b) => {
                            const isPicked = picked === b.displayKey;
                            const isCorrect = b.displayKey === q.answerDisplayKey;
                            let cls = isPicked ? 'bg-[#38BDF8] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={b.displayKey}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, b.displayKey)}
                                className={`btn-arcade rounded-xl py-2.5 text-sm font-black cursor-pointer ${cls}`}
                              >
                                {b.displayKey}
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#38BDF8]">Đáp án {q.answerDisplayKey}:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* READING PART 4: Câu 36-40 Điền từ vào chỗ trống (Ngân hàng A-F) */}
                <section className="space-y-3">
                  <div className="rounded-xl bg-[#38BDF8] text-black px-4 py-2.5 border-2 border-[#09090B] flex items-center justify-between flex-wrap gap-2">
                    <span className="text-sm font-black">📖 Đọc — Phần 4 (Câu 36–40): Điền Từ Vào Chỗ Trống (A–F)</span>
                    <span className="font-mono-num text-xs font-black bg-black/15 px-2 py-0.5 rounded">25 điểm</span>
                  </div>

                  <div className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-2.5">
                    <div className="text-xs font-bold text-zinc-400">{prepared.rPart4.instruction}</div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {prepared.rPart4.bank.map((item) => (
                        <div
                          key={item.displayKey}
                          className="rounded-xl bg-[#0F111A] border border-zinc-800 px-3 py-2 flex items-center gap-2"
                        >
                          <span className="font-mono-num rounded-lg bg-[#C084FC] text-black px-2 py-0.5 text-xs font-black">
                            {item.displayKey}
                          </span>
                          <div>
                            <div className="font-hanzi text-base font-black text-white">{item.hanzi}</div>
                            {showPinyin && <div className="text-[11px] text-zinc-400">{item.pinyin}</div>}
                          </div>
                        </div>
                      ))}
                    </div>
                    <ExtraVocabNote
                      text={prepared.rPart4.bank.map((b) => b.hanzi).join(' ')}
                      milestoneWords={exam.milestoneWords ?? 500}
                      show={showExtraVocab}
                    />
                  </div>

                  {prepared.rPart4.questions.map((q) => {
                    const picked = answers[q.id];
                    const review = isReviewing(q.id);
                    return (
                      <div key={q.id} id={`q-card-${q.id}`} className="rounded-2xl bg-[#191C2B] p-4 card-arcade space-y-3">
                        <div>
                          <span className="font-mono-num rounded-lg bg-[#38BDF8] text-black px-2.5 py-0.5 text-xs font-black border-2 border-[#09090B]">
                            Câu {q.num}
                          </span>
                          {showPinyin && <div className="text-xs text-[#38BDF8] font-bold mt-2">{q.pinyin}</div>}
                          <div className="font-hanzi text-lg font-bold text-white mt-0.5">{q.hanzi}</div>
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                          {prepared.rPart4.bank.map((b) => {
                            const isPicked = picked === b.displayKey;
                            const isCorrect = b.displayKey === q.answerDisplayKey;
                            let cls = isPicked ? 'bg-[#C084FC] text-black' : 'bg-[#0F111A] text-white';
                            if (review) {
                              if (isCorrect) cls = 'bg-[#4ADE80] text-black';
                              else if (isPicked) cls = 'bg-[#FF5757] text-white';
                              else cls = 'bg-[#0F111A] text-zinc-500';
                            }
                            return (
                              <button
                                key={b.displayKey}
                                type="button"
                                onClick={() => handleSetAnswer(q.id, b.displayKey)}
                                className={`btn-arcade rounded-xl py-2 text-xs font-black cursor-pointer flex flex-col items-center ${cls}`}
                              >
                                <span>{b.displayKey}</span>
                                <span className="font-hanzi text-sm">{b.hanzi}</span>
                              </button>
                            );
                          })}
                        </div>

                        <ExtraVocabNote
                          text={getQuestionChineseText(q)}
                          milestoneWords={exam.milestoneWords ?? 500}
                          show={showExtraVocab}
                          onPinWord={onPinForgottenWord}
                        />

                        {review && (
                          <div className="rounded-xl bg-[#252A40] p-3 text-xs font-semibold text-zinc-200 border border-zinc-700">
                            💡 <span className="font-black text-[#38BDF8]">Đáp án {q.answerDisplayKey}:</span> {q.explain}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </section>

                {/* Bottom Submit CTA */}
                {!submitted && (
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="btn-arcade rounded-xl bg-[#4ADE80] text-black px-6 py-3.5 text-sm font-black cursor-pointer inline-flex items-center gap-2"
                    >
                      <Sparkles className="w-4 h-4" />
                      Nộp bài & Xem điểm HSK 1 ({answeredCount}/40 câu)
                    </button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
      </>
      )}
    </div>
  );
}
