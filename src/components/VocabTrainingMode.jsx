import { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Volume2,
  Turtle,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  ArrowRight,
  Lock,
  Unlock,
  Flame,
  Shield,
  Sparkles,
  Headphones,
  BookOpen,
  PenTool,
  Mic,
  RotateCcw,
  AlertTriangle,
  Trophy,
  Zap,
  ChevronRight,
  Check,
} from 'lucide-react';
import {
  CHAPTERS,
  TOTAL_STAGES,
  SRS_OVERDUE_LOCK_THRESHOLD,
  getStageWords,
  buildWordExample,
  isPinyinMatch,
  generateGateQuiz,
  generateSRSQuiz,
  generateMiniExam4Skills,
  getOverdueWords,
  getWeakWords,
  getVegetaQuote,
} from '../utils/trainingEngine';
import { speakChinese } from '../utils/speech';

function fireSaiyanConfetti() {
  confetti({
    particleCount: 60,
    spread: 75,
    origin: { y: 0.65 },
    colors: ['#FACC15', '#2563EB', '#38BDF8', '#FFFFFF'],
  });
}

const MINI_SKILLS = [
  { id: 'listening', label: 'Nghe', icon: Headphones, color: '#FACC15' },
  { id: 'reading', label: 'Đọc', icon: BookOpen, color: '#38BDF8' },
  { id: 'writing', label: 'Viết', icon: PenTool, color: '#C084FC' },
  { id: 'speaking', label: 'Nói (Đọc mẫu)', icon: Mic, color: '#34D399' },
];

const LS_MINI_BEST_KEY = 'hsk1_mini_best_v1';

function getMiniRank(pct, seed = 0) {
  const pick = (arr) => arr[Math.abs(seed) % arr.length];
  if (pct === 100) {
    return {
      rank: 'S+',
      title: 'ULTRA EGO HSK',
      color: '#C084FC',
      bg: 'from-[#C084FC]/25 via-[#2563EB]/20 to-[#FACC15]/20',
      border: 'border-[#C084FC]/60',
      roast: pick([
        'Á đù! 100 điểm tròn trĩnh! Kakarot nhìn bảng điểm này chỉ biết khóc thét, bro out trình phòng trọng lực rồi!',
        'Không trượt phát nào luôn?! Bro lén ăn đậu thần Senzu trước khi làm bài đúng không?',
        'Đỉnh nóc kịch trần! Tầm này HSK 1 chỉ là muỗi, mai đăng ký thi HSK 6 luôn đi bro!',
      ]),
    };
  }
  if (pct >= 85) {
    return {
      rank: 'S',
      title: 'SUPER SAIYAN BLUE',
      color: '#38BDF8',
      bg: 'from-[#38BDF8]/25 to-[#2563EB]/15',
      border: 'border-[#38BDF8]/60',
      roast: pick([
        'Quá cháy bro ơi! Sai có xíu xiu thôi, trình độ này đi thi HSK 1 là lụm bằng cái rụp!',
        'Cháy khét lẹt! Còn đúng 1 bước chân nữa là chạm ngưỡng Thần Hủy Diệt rồi!',
        'Ngon lành cành đào! Hôm nay não bro chạy mượt hơn cả RTX 5090!',
      ]),
    };
  }
  if (pct >= 70) {
    return {
      rank: 'A',
      title: 'SUPER SAIYAN',
      color: '#FACC15',
      bg: 'from-[#FACC15]/20 to-[#F59E0B]/10',
      border: 'border-[#FACC15]/50',
      roast: pick([
        'Ổn áp đấy chiến binh! Vẫn còn vài chỗ lấn cấn, làm thêm ván nữa cho lên Ultra Ego luôn nào!',
        'Khá bảnh! Nhưng mà sai mấy câu dễ thì hơi bị quê với Vegeta đấy nha!',
        'Đủ qua môn rồi đó, nhưng dân chơi hệ Saiyan ai lại dừng ở mức khá bao giờ!',
      ]),
    };
  }
  if (pct >= 50) {
    return {
      rank: 'B',
      title: 'CHIẾN BINH TRÁI ĐẤT',
      color: '#34D399',
      bg: 'from-[#34D399]/20 to-[#10B981]/10',
      border: 'border-[#34D399]/50',
      roast: pick([
        'Hừ! Mới ngang Yamcha thôi bro, ngó lại mấy câu sai rồi gồng Ki phục thù đi!',
        'Nửa nạc nửa mỡ thế này ra đường gặp người Trung chắc chỉ biết cười trừ thôi bro!',
        'Điểm số mang tính chất tượng trưng à? Uống ngụm nước rồi làm lại ván mới gỡ gạc đi!',
      ]),
    };
  }
  return {
    rank: 'C',
    title: 'SAIBAMEN',
    color: '#F87171',
    bg: 'from-[#EF4444]/20 to-[#991B1B]/15',
    border: 'border-[#EF4444]/50',
    roast: pick([
      'Ối dồi ôi Saibamen! Quên hết chữ rồi hả bro? Quay lại Ôn 10 từ hoặc bật Không Tai Nghe lên chiến lại ngay!',
      'Alo cảnh sát ơi có người bấm lụi toàn tập! Chữ nghĩa trả hết cho thầy rồi à bro?',
      'Toang nặng! Thôi đừng buồn, đến Krillin còn bị nổ tung mấy lần mà vẫn sống nhăn răng đấy thôi!',
    ]),
  };
}

function getFunnyPersonalityTag(stats, maxCombo) {
  const { bySkill, pct, totalDone } = stats;
  if (pct === 0 && totalDone >= 5) {
    return '🗿 Chiến thần né đáp án đúng: Trượt 100% cũng là một loại nghệ thuật!';
  }
  if (pct === 100 && totalDone === stats.totalQuestions) {
    return '👑 Chủ tịch giả vờ học HSK và cái kết 100 điểm không vết xước!';
  }
  if (maxCombo >= 8) {
    return `🔥 Chuỗi ${maxCombo} combo không trượt phát nào — nghi vấn hack map!`;
  }
  if (bySkill.listening.correct === bySkill.listening.total && bySkill.writing.correct <= 1) {
    return '👂 Tai thính như radar, nhưng tay hơi run lúc gõ chữ!';
  }
  if (bySkill.reading.correct === bySkill.reading.total && bySkill.listening.correct <= 1) {
    return '👀 Mắt đại bàng đọc vanh vách, còn tai chắc đang bật chế độ máy bay!';
  }
  if (bySkill.speaking.correct === bySkill.speaking.total && pct < 70) {
    return '🗣️ Mồm mép lanh lẹ top 1 server, lý thuyết tính sau!';
  }
  if (maxCombo >= 4) {
    return `⚡ Từng lên đỉnh ${maxCombo} combo liên tiếp — phong độ nhất thời, đẳng cấp mãi mãi!`;
  }
  return '🍚 Cày kiểu này tối nay nhớ ăn thêm 2 bát cơm mới đủ Ki chiến tiếp!';
}

export default function VocabTrainingMode({
  progress,
  settings,
  onRecordWordResult,
  onCompleteStage,
  onQuoteChange,
  externalSRSTrigger,
  onConsumedSRSTrigger,
}) {
  // subview: 'map' | 'learn' | 'gate' | 'mini_exam' | 'srs_review'
  const [view, setView] = useState('map');
  const [activeChapter, setActiveChapter] = useState(() => {
    const highest = progress.completedStages.length;
    return Math.min(CHAPTERS.length - 1, Math.floor(highest / 10));
  });
  const [activeStage, setActiveStage] = useState(0);

  // Learn state
  const [learnIdx, setLearnIdx] = useState(0);
  const [learnInput, setLearnInput] = useState('');
  const [learnVerified, setLearnVerified] = useState(false);

  // Gate / SRS Quiz state
  const [quizQueue, setQuizQueue] = useState([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [retryPool, setRetryPool] = useState([]);
  const [quizStats, setQuizStats] = useState({ totalInitial: 0, firstTryCorrect: 0, answered: 0 });
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [typedPinyin, setTypedPinyin] = useState('');
  const [feedback, setFeedback] = useState(null); // { isCorrect, correctText }
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizPassed, setQuizPassed] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  // Mini-Exam 4 Skills state
  const [miniSeed, setMiniSeed] = useState(() => Date.now());
  const [miniSkill, setMiniSkill] = useState('listening');
  const [miniAnswers, setMiniAnswers] = useState({});
  const [miniArrange, setMiniArrange] = useState({});
  const [miniTyped, setMiniTyped] = useState({});
  const [miniChecked, setMiniChecked] = useState({});
  const [miniSpoken, setMiniSpoken] = useState({});
  const [miniShowSummary, setMiniShowSummary] = useState(false);
  const [miniCombo, setMiniCombo] = useState(0);
  const [miniMaxCombo, setMiniMaxCombo] = useState(0);
  const [miniRoastToast, setMiniRoastToast] = useState('');
  const [miniCopied, setMiniCopied] = useState(false);
  const [miniBestScores, setMiniBestScores] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(LS_MINI_BEST_KEY) || '{}');
    } catch {
      return {};
    }
  });

  const overdueWords = useMemo(() => getOverdueWords(progress.words), [progress.words]);
  const weakWords = useMemo(() => getWeakWords(progress.words, 12), [progress.words]);
  const isGravityLocked = overdueWords.length >= SRS_OVERDUE_LOCK_THRESHOLD;

  const highestUnlockedStage = useMemo(() => {
    const maxDone = progress.completedStages.length > 0 ? Math.max(...progress.completedStages) : -1;
    return Math.min(TOTAL_STAGES - 1, maxDone + 1);
  }, [progress.completedStages]);

  const stageWords = useMemo(() => getStageWords(activeStage), [activeStage]);
  const miniExam = useMemo(
    () => (view === 'mini_exam' ? generateMiniExam4Skills(activeStage, miniSeed) : null),
    [view, activeStage, miniSeed]
  );

  const miniStats = useMemo(() => {
    if (!miniExam) return null;
    const lTotal = miniExam.listening.length;
    const lDone = miniExam.listening.filter((q) => miniAnswers[q.id] !== undefined).length;
    const lCorrect = miniExam.listening.filter((q) => miniAnswers[q.id] === q.correctStt).length;

    const rTotal = miniExam.reading.length;
    const rDone = miniExam.reading.filter((q) => miniAnswers[q.id] !== undefined).length;
    const rCorrect = miniExam.reading.filter((q) => {
      const picked = miniAnswers[q.id];
      if (picked === undefined) return false;
      return q.format === 'tf' ? picked === q.correctBool : picked === q.correctStt;
    }).length;

    const wTotal = miniExam.writing.length;
    const wDone = miniExam.writing.filter((q) => Boolean(miniChecked[q.id])).length;
    const wCorrect = miniExam.writing.filter((q) => {
      if (!miniChecked[q.id]) return false;
      if (q.format === 'arrange') {
        return (miniArrange[q.id] || []).map((c) => c.tile).join('') === q.answer;
      }
      return isPinyinMatch(miniTyped[q.id] || '', q.targetPinyin, q.targetHanzi);
    }).length;

    const sTotal = miniExam.speaking.length;
    const sDone = miniExam.speaking.filter((q) => Boolean(miniSpoken[q.id])).length;
    const sCorrect = sDone;

    const totalQuestions = lTotal + rTotal + wTotal + sTotal;
    const totalDone = lDone + rDone + wDone + sDone;
    const totalCorrect = lCorrect + rCorrect + wCorrect + sCorrect;
    const pct = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    return {
      bySkill: {
        listening: { done: lDone, correct: lCorrect, total: lTotal },
        reading: { done: rDone, correct: rCorrect, total: rTotal },
        writing: { done: wDone, correct: wCorrect, total: wTotal },
        speaking: { done: sDone, correct: sCorrect, total: sTotal },
      },
      totalDone,
      totalCorrect,
      totalQuestions,
      pct,
      rankInfo: getMiniRank(pct, miniSeed),
    };
  }, [miniExam, miniAnswers, miniChecked, miniArrange, miniTyped, miniSpoken, miniSeed]);

  useEffect(() => {
    if (view !== 'mini_exam' || !miniStats) return;
    if (miniStats.totalDone === miniStats.totalQuestions && miniStats.totalQuestions > 0) {
      setMiniShowSummary(true);
      if (miniStats.pct >= 70) {
        fireSaiyanConfetti();
      }
      setMiniBestScores((prev) => {
        const existing = prev[activeStage];
        if (!existing || miniStats.pct >= existing.pct) {
          const next = {
            ...prev,
            [activeStage]: {
              pct: miniStats.pct,
              correct: miniStats.totalCorrect,
              total: miniStats.totalQuestions,
              rank: miniStats.rankInfo.rank,
            },
          };
          try {
            localStorage.setItem(LS_MINI_BEST_KEY, JSON.stringify(next));
          } catch {
            // ignore storage errors
          }
          return next;
        }
        return prev;
      });
    }
  }, [view, activeStage, miniStats]);

  // Allow hero button to trigger Quick SRS Review directly
  useEffect(() => {
    if (externalSRSTrigger > 0) {
      startSRSReview();
      onConsumedSRSTrigger?.();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [externalSRSTrigger]);

  const startLearnStage = (stageIdx) => {
    if (isGravityLocked && !progress.completedStages.includes(stageIdx)) {
      onQuoteChange?.(getVegetaQuote('gravity_lock'));
      return;
    }
    setActiveStage(stageIdx);
    setLearnIdx(0);
    setLearnInput('');
    setLearnVerified(false);
    setView('learn');
    const firstWord = getStageWords(stageIdx)[0];
    if (firstWord) speakChinese(firstWord.hanzi, 0.9);
  };

  const startGateQuiz = (stageIdx) => {
    const q = generateGateQuiz(stageIdx, progress.words, Date.now());
    setActiveStage(stageIdx);
    setQuizQueue(q);
    setQuizIdx(0);
    setRetryPool([]);
    setQuizStats({ totalInitial: q.length, firstTryCorrect: 0, answered: 0 });
    setSelectedOpt(null);
    setTypedPinyin('');
    setFeedback(null);
    setQuizFinished(false);
    setQuizPassed(false);
    setView('gate');
    if (q[0]?.type === 'listen_meaning') {
      speakChinese(q[0].word.hanzi, 0.9);
    }
  };

  const startSRSReview = () => {
    const pool = overdueWords.length > 0 ? overdueWords : weakWords;
    if (pool.length === 0) {
      onQuoteChange?.('Hừ, hiện tại chưa có từ nào quá hạn ôn tập. Vào cày chặng mới ngay đi!');
      return;
    }
    const q = generateSRSQuiz(pool, Date.now());
    setQuizQueue(q);
    setQuizIdx(0);
    setRetryPool([]);
    setQuizStats({ totalInitial: q.length, firstTryCorrect: 0, answered: 0 });
    setSelectedOpt(null);
    setTypedPinyin('');
    setFeedback(null);
    setQuizFinished(false);
    setQuizPassed(false);
    setView('srs_review');
    if (q[0]?.type === 'listen_meaning') {
      speakChinese(q[0].word.hanzi, 0.9);
    }
  };

  const startMiniExam = (stageIdx) => {
    setActiveStage(stageIdx);
    setMiniSeed(Date.now());
    setMiniSkill('listening');
    setMiniAnswers({});
    setMiniArrange({});
    setMiniTyped({});
    setMiniChecked({});
    setMiniSpoken({});
    setMiniShowSummary(false);
    setMiniCombo(0);
    setMiniMaxCombo(0);
    setMiniRoastToast('');
    setMiniCopied(false);
    setView('mini_exam');
  };

  const recordMiniResult = (isCorrect) => {
    if (isCorrect) {
      fireSaiyanConfetti();
      setMiniRoastToast('');
      setMiniCombo((prev) => {
        const next = prev + 1;
        setMiniMaxCombo((m) => Math.max(m, next));
        return next;
      });
    } else {
      if (miniCombo >= 2) {
        const roasts = [
          `💀 Đứt chuỗi ${miniCombo} combo! Tay nhanh hơn não rồi bro ơi!`,
          `🤡 Vừa khen xong đã toang mất ${miniCombo} combo, ảo thật đấy!`,
          `📉 Vegeta: Đang ${miniCombo} combo mà tụt không phanh luôn hả bro?!`,
        ];
        setMiniRoastToast(roasts[(miniCombo + Date.now()) % roasts.length]);
      } else {
        const mildRoasts = [
          '🫠 Hụt nhẹ phát! Bình tĩnh đọc kỹ lại nào bro!',
          '👀 Chết dở, bấm nhầm hay quên thật đấy bro?',
        ];
        setMiniRoastToast(mildRoasts[Date.now() % mildRoasts.length]);
      }
      setMiniCombo(0);
    }
  };

  const handleCopyMiniFlex = () => {
    if (!miniStats) return;
    const tag = getFunnyPersonalityTag(miniStats, miniMaxCombo);
    const text = [
      `🐉 [Phòng Trọng Lực HSK 1 — Mini-Test Chặng 1 → ${activeStage + 1}]`,
      `🏆 Rank ${miniStats.rankInfo.rank} (${miniStats.rankInfo.title}) — ${miniStats.pct}/100 điểm (${miniStats.totalCorrect}/${miniStats.totalQuestions} câu)`,
      `🔥 Max Combo: ${miniMaxCombo} • Nghe ${miniStats.bySkill.listening.correct}/4 | Đọc ${miniStats.bySkill.reading.correct}/4 | Viết ${miniStats.bySkill.writing.correct}/4 | Nói ${miniStats.bySkill.speaking.correct}/3`,
      `💬 ${tag}`,
    ].join('\n');
    navigator.clipboard?.writeText(text).then(() => {
      setMiniCopied(true);
      setTimeout(() => setMiniCopied(false), 2500);
    }).catch(() => {});
  };

  // --- LEARN STEP HANDLERS ---
  const currentLearnWord = stageWords[learnIdx];
  const currentLearnEx = useMemo(
    () => (currentLearnWord ? buildWordExample(currentLearnWord) : null),
    [currentLearnWord]
  );

  const handleCheckLearnInput = (e) => {
    e?.preventDefault();
    if (!currentLearnWord) return;
    if (isPinyinMatch(learnInput, currentLearnWord.pinyin, currentLearnWord.hanzi)) {
      setLearnVerified(true);
      speakChinese(currentLearnWord.hanzi, 0.92);
    } else {
      setShakeKey((k) => k + 1);
    }
  };

  const handleNextLearnWord = () => {
    if (learnIdx < stageWords.length - 1) {
      const next = learnIdx + 1;
      setLearnIdx(next);
      setLearnInput('');
      setLearnVerified(false);
      speakChinese(stageWords[next].hanzi, 0.9);
    } else {
      startGateQuiz(activeStage);
    }
  };

  // --- GATE / SRS QUIZ HANDLERS ---
  const currentQ = quizQueue[quizIdx];

  const submitQuizAnswer = (isCorrect) => {
    if (!currentQ || feedback) return;

    onRecordWordResult(currentQ.word.stt, isCorrect);
    speakChinese(currentQ.word.hanzi, 0.92);

    const isInitialPass = quizIdx < quizStats.totalInitial;
    setQuizStats((prev) => ({
      ...prev,
      answered: prev.answered + 1,
      firstTryCorrect: prev.firstTryCorrect + (isInitialPass && isCorrect ? 1 : 0),
    }));

    if (isCorrect) {
      setFeedback({
        isCorrect: true,
        correctText: `${currentQ.word.hanzi} (${currentQ.word.pinyin}) — ${currentQ.word.vi}`,
      });
    } else {
      setShakeKey((k) => k + 1);
      setFeedback({
        isCorrect: false,
        correctText: `${currentQ.word.hanzi} (${currentQ.word.pinyin}) — ${currentQ.word.vi}`,
      });
      // In Steel Mode (100%) or SRS Review, push wrong word into immediate retry queue
      if (settings.strictMode === 'steel' || view === 'srs_review') {
        setRetryPool((prev) => [...prev, { ...currentQ, id: `${currentQ.id}-retry-${Date.now()}`, isRetry: true }]);
      }
    }
  };

  const handleNextQuizQuestion = () => {
    if (quizIdx < quizQueue.length - 1) {
      const nextIdx = quizIdx + 1;
      setQuizIdx(nextIdx);
      setSelectedOpt(null);
      setTypedPinyin('');
      setFeedback(null);
      if (quizQueue[nextIdx]?.type === 'listen_meaning') {
        speakChinese(quizQueue[nextIdx].word.hanzi, 0.9);
      }
      return;
    }

    // End of current queue: if Steel Mode / SRS has retryPool, run the Mandatory Retry Round!
    if ((settings.strictMode === 'steel' || view === 'srs_review') && retryPool.length > 0) {
      const nextBatch = [...retryPool];
      setQuizQueue(nextBatch);
      setRetryPool([]);
      setQuizIdx(0);
      setSelectedOpt(null);
      setTypedPinyin('');
      setFeedback(null);
      if (nextBatch[0]?.type === 'listen_meaning') {
        speakChinese(nextBatch[0].word.hanzi, 0.9);
      }
      return;
    }

    // Finish Quiz
    const accuracy = quizStats.totalInitial > 0 ? quizStats.firstTryCorrect / quizStats.totalInitial : 1;
    const passed =
      view === 'srs_review'
        ? true
        : settings.strictMode === 'steel'
          ? true // Steel mode only reaches here once retryPool is empty (100% fixed)
          : accuracy >= 0.8;

    setQuizFinished(true);
    setQuizPassed(passed);

    if (passed) {
      fireSaiyanConfetti();
      if (view === 'gate') {
        onCompleteStage(activeStage);
        onQuoteChange?.(getVegetaQuote('pass_stage', { stage: activeStage + 1, seed: Date.now() }));
      } else {
        onQuoteChange?.('Tốt lắm! Trọng lực 100G đã được giải tỏa. Quay lại chinh phục chặng mới ngay!');
      }
    } else {
      onQuoteChange?.(getVegetaQuote('fail_stage', { seed: Date.now() }));
    }
  };

  // --- RENDER: STAGE MAP ---
  if (view === 'map') {
    const chapter = CHAPTERS[activeChapter];
    const [startSt, endSt] = chapter.range;
    const chapterStages = Array.from({ length: endSt - startSt + 1 }, (_, i) => startSt + i);

    return (
      <div className="space-y-6">
        {/* Gravity Lock Alert Banner */}
        <AnimatePresence>
          {isGravityLocked && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="rounded-2xl border-2 border-[#EF4444] bg-gradient-to-r from-[#2D0D14] via-[#1C0F1D] to-[#12172A] p-5 flex flex-wrap items-center justify-between gap-4 shadow-[0_0_28px_rgba(239,68,68,0.28)]"
            >
              <div className="flex items-start gap-3.5 max-w-2xl">
                <div className="rounded-xl bg-[#EF4444]/20 border border-[#EF4444] p-2.5 text-[#F87171]">
                  <AlertTriangle className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-sm font-black text-[#FCA5A5] uppercase tracking-wide">
                    Khóa Trọng Lực 100G — Quá Hạn Ôn Tập SRS
                  </div>
                  <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                    Bro đang có <strong className="text-white font-mono-num">{overdueWords.length}</strong> từ cũ quá hạn ôn tập.
                    Để tránh học trước quên sau, chặng mới tạm khóa — làm bài ôn nhanh ~5 phút để mở khóa lại ngay!
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={startSRSReview}
                className="btn-arcade rounded-xl bg-[#EF4444] hover:bg-[#DC2626] text-white px-5 py-3 text-xs font-black cursor-pointer flex items-center gap-2"
              >
                <Flame className="w-4 h-4" />
                Ôn Ngay ({Math.min(10, overdueWords.length)} từ)
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Chapter Tabs (5 Chapters x 100 Words) */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {CHAPTERS.map((ch) => {
              const isActive = ch.id === activeChapter;
              const doneInCh = progress.completedStages.filter(
                (s) => s >= ch.range[0] && s <= ch.range[1]
              ).length;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChapter(ch.id)}
                  className={`relative rounded-xl px-4 py-2.5 text-xs font-black cursor-pointer transition border ${
                    isActive
                      ? 'text-slate-950 border-[#FACC15]'
                      : 'bg-[#0F172E] text-slate-300 border-slate-800 hover:border-slate-600'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeChapterPill"
                      transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                      className="absolute inset-0 rounded-xl bg-[#FACC15] -z-0"
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span>Chương {ch.id + 1}</span>
                    <span
                      className={`font-mono-num text-[10px] px-1.5 py-0.5 rounded ${
                        isActive ? 'bg-slate-950/15 text-slate-950' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {doneInCh}/10
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={startSRSReview}
            className="btn-arcade rounded-xl bg-[#16203D] hover:bg-[#1E2B52] text-[#38BDF8] px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-[#FACC15]" />
            Ôn Tập Nhanh SRS ({overdueWords.length} đến hạn • {weakWords.length} hay sai)
          </button>
        </div>

        {/* Chapter Header Banner */}
        <div className="rounded-2xl card-saiyan p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="text-base sm:text-lg font-black text-white">{chapter.title}</div>
            <div className="text-xs text-slate-400 mt-0.5">
              Từ số {startSt * 10 + 1} → {(endSt + 1) * 10} • Mục tiêu: <span className="text-[#FACC15] font-bold">{chapter.unlockText}</span>
            </div>
          </div>
          <div className="font-mono-num text-xs font-bold text-[#38BDF8] bg-[#38BDF8]/10 border border-[#38BDF8]/30 px-3 py-1.5 rounded-lg">
            Đã qua {progress.completedStages.length} / {TOTAL_STAGES} chặng
          </div>
        </div>

        {/* 10 Stage Cards Grid */}
        <motion.div
          key={activeChapter}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
        >
          {chapterStages.map((stageIdx) => {
            const words = getStageWords(stageIdx);
            const isCompleted = progress.completedStages.includes(stageIdx);
            const isCurrent = stageIdx === highestUnlockedStage;
            const isLocked = stageIdx > highestUnlockedStage || (isGravityLocked && !isCompleted);

            return (
              <motion.div
                key={stageIdx}
                whileHover={!isLocked ? { y: -3 } : undefined}
                transition={{ type: 'spring', stiffness: 360, damping: 24 }}
                className={`rounded-2xl p-5 border transition relative overflow-hidden ${
                  isCompleted
                    ? 'bg-[#0E1E2B]/90 border-[#10B981]/45'
                    : isCurrent && !isLocked
                      ? 'bg-gradient-to-br from-[#16254D] to-[#0F172E] border-[#FACC15] shadow-[0_0_24px_rgba(250,204,21,0.16)]'
                      : 'bg-[#0B1224]/80 border-slate-800/80 opacity-70'
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`font-mono-num text-xs font-black px-2.5 py-0.5 rounded-md ${
                          isCompleted
                            ? 'bg-[#10B981]/20 text-[#34D399]'
                            : isCurrent && !isLocked
                              ? 'bg-[#FACC15] text-slate-950'
                              : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        Chặng {stageIdx + 1}
                      </span>
                      <span className="text-xs font-bold text-slate-400">
                        Từ #{stageIdx * 10 + 1} – #{stageIdx * 10 + words.length}
                      </span>
                    </div>

                    {/* Preview Hanzi chips */}
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {words.slice(0, 6).map((w) => (
                        <span
                          key={w.stt}
                          className="font-hanzi text-sm font-bold px-2 py-0.5 rounded-lg bg-[#070B19]/80 border border-slate-700/70 text-slate-200"
                        >
                          {w.hanzi}
                        </span>
                      ))}
                      <span className="text-xs text-slate-500 self-center font-bold">+4 từ</span>
                    </div>
                  </div>

                  <div>
                    {isCompleted ? (
                      <CheckCircle2 className="w-6 h-6 text-[#34D399]" />
                    ) : isLocked ? (
                      <Lock className="w-5 h-5 text-slate-500" />
                    ) : (
                      <Zap className="w-6 h-6 text-[#FACC15]" />
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3.5 border-t border-slate-800/80 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    disabled={isLocked}
                    onClick={() => startLearnStage(stageIdx)}
                    className={`btn-arcade flex-1 rounded-xl px-3.5 py-2.5 text-xs font-black inline-flex items-center justify-center gap-1.5 ${
                      isLocked
                        ? 'bg-slate-900 text-slate-500 cursor-not-allowed'
                        : isCurrent
                          ? 'bg-[#FACC15] text-slate-950 cursor-pointer'
                          : 'bg-[#2563EB] text-white cursor-pointer'
                    }`}
                  >
                    {isCompleted ? 'Ôn 10 từ & Test lại' : 'Học 10 từ & Qua Màn'}
                    <ChevronRight className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    disabled={!isCompleted}
                    onClick={() => startMiniExam(stageIdx)}
                    className={`btn-arcade rounded-xl px-3.5 py-2.5 text-xs font-black inline-flex items-center gap-1.5 ${
                      isCompleted
                        ? 'bg-[#38BDF8] text-slate-950 cursor-pointer'
                        : 'bg-slate-900/80 text-slate-500 cursor-not-allowed'
                    }`}
                    title={isCompleted ? 'Làm Mini-test 4 kỹ năng dùng các từ đã mở khóa' : 'Qua bài Kiểm Tra 10 từ để mở khóa'}
                  >
                    {isCompleted ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
                    <span>Mini-test 4 KN</span>
                    {isCompleted && miniBestScores[stageIdx] && (
                      <span className="font-mono-num rounded-md bg-slate-950/90 text-[#FACC15] px-1.5 py-0.5 text-[10px] font-black">
                        {miniBestScores[stageIdx].rank} {miniBestScores[stageIdx].pct}%
                      </span>
                    )}
                  </button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    );
  }

  // --- RENDER: STEP 1 — LEARN 10 WORDS (MULTI-SENSORY 3 STEPS) ---
  if (view === 'learn' && currentLearnWord && currentLearnEx) {
    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('map')}
            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D] text-slate-200 px-3.5 py-2 text-xs font-black cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Bản đồ chặng
          </button>

          <div className="text-xs font-black text-slate-300">
            Chặng {activeStage + 1} • Bước 1: Nạp Từ Mới ({learnIdx + 1} / {stageWords.length})
          </div>

          <button
            type="button"
            onClick={() => startGateQuiz(activeStage)}
            className="text-xs font-bold text-[#38BDF8] hover:underline cursor-pointer"
          >
            Vào thẳng bài Test →
          </button>
        </div>

        {/* Step Progress Dots */}
        <div className="grid grid-cols-10 gap-1.5">
          {stageWords.map((w, idx) => (
            <button
              key={w.stt}
              type="button"
              onClick={() => {
                setLearnIdx(idx);
                setLearnInput('');
                setLearnVerified(false);
                speakChinese(w.hanzi, 0.9);
              }}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                idx < learnIdx
                  ? 'bg-[#34D399]'
                  : idx === learnIdx
                    ? 'bg-[#FACC15] shadow-[0_0_10px_#FACC15]'
                    : 'bg-slate-800'
              }`}
              aria-label={`Từ ${idx + 1}`}
            />
          ))}
        </div>

        {/* Animated Flashcard Lesson */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentLearnWord.stt}
            initial={{ opacity: 0, x: 28, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -28, scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="rounded-3xl card-saiyan p-6 sm:p-8 space-y-6"
          >
            {/* 1. Hanzi + Pinyin + Audio */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-bold text-[#38BDF8]">
                  <span className="font-mono-num bg-[#38BDF8]/15 px-2 py-0.5 rounded">#{currentLearnWord.stt}</span>
                  <span>{currentLearnWord.pos}</span>
                </div>
                <div className="font-hanzi text-5xl sm:text-6xl font-black text-white mt-2 tracking-wide">
                  {currentLearnWord.hanzi}
                </div>
                <div className="text-xl font-extrabold text-[#FACC15] mt-1.5">{currentLearnWord.pinyin}</div>
                <div className="text-lg font-bold text-slate-100 mt-1">{currentLearnWord.vi}</div>
              </div>

              <div className="flex sm:flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() => speakChinese(currentLearnWord.hanzi, 0.92)}
                  className="btn-arcade rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-4 py-3 text-xs font-black cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Volume2 className="w-4 h-4" />
                  Nghe chuẩn
                </button>
                <button
                  type="button"
                  onClick={() => speakChinese(currentLearnWord.hanzi, 0.65)}
                  className="btn-arcade rounded-xl bg-[#16203D] hover:bg-[#1E2B52] text-slate-200 px-4 py-3 text-xs font-black cursor-pointer inline-flex items-center justify-center gap-2"
                >
                  <Turtle className="w-4 h-4 text-[#34D399]" />
                  Nghe chậm
                </button>
              </div>
            </div>

            {/* 2. Example Sentence */}
            <div className="rounded-2xl bg-[#070B19]/90 border border-slate-800 p-4 sm:p-5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-400">Câu ví dụ thực tế</span>
                <button
                  type="button"
                  onClick={() => speakChinese(currentLearnEx.zh, 0.88)}
                  className="inline-flex items-center gap-1.5 text-xs font-black text-[#38BDF8] hover:text-[#7DD3FC] cursor-pointer"
                >
                  <Volume2 className="w-4 h-4" />
                  Đọc cả câu
                </button>
              </div>
              <div className="font-hanzi text-2xl font-bold text-white">{currentLearnEx.zh}</div>
              <div className="text-sm font-semibold text-[#FACC15]/90">{currentLearnEx.py}</div>
              <div className="text-sm text-slate-300">{currentLearnEx.vi}</div>
            </div>

            {/* 3. Active Recall Micro-Check */}
            <motion.form
              key={`shake-${shakeKey}`}
              animate={shakeKey > 0 && !learnVerified ? { x: [0, -8, 8, -5, 5, 0] } : undefined}
              transition={{ duration: 0.35 }}
              onSubmit={handleCheckLearnInput}
              className="space-y-3"
            >
              <label className="block text-xs font-extrabold text-slate-300">
                Bước 3 (Phản xạ nhanh): Gõ lại Pinyin không dấu (ví dụ: <span className="font-mono-num text-[#FACC15]">{currentLearnWord.pinyin.normalize('NFD').replace(/[\u0300-\u036f]/g, '')}</span>) hoặc chữ Hán để khắc sâu:
              </label>
              <div className="flex gap-2.5">
                <input
                  type="text"
                  value={learnInput}
                  onChange={(e) => setLearnInput(e.target.value)}
                  placeholder="Gõ Pinyin (không cần dấu)..."
                  disabled={learnVerified}
                  className="flex-1 rounded-xl bg-[#070B19] border-2 border-slate-700 focus:border-[#38BDF8] outline-none px-4 py-3 text-sm font-bold text-white"
                />
                {!learnVerified ? (
                  <button
                    type="submit"
                    className="btn-arcade rounded-xl bg-[#38BDF8] text-slate-950 px-5 py-3 text-xs font-black cursor-pointer"
                  >
                    Kiểm tra
                  </button>
                ) : (
                  <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#10B981]/20 border border-[#10B981] text-[#34D399] px-4 py-3 text-xs font-black">
                    <Check className="w-4 h-4" />
                    Đã nhớ!
                  </div>
                )}
              </div>
            </motion.form>

            {/* Footer Navigation */}
            <div className="flex items-center justify-between pt-2">
              <button
                type="button"
                disabled={learnIdx === 0}
                onClick={() => {
                  const prev = learnIdx - 1;
                  setLearnIdx(prev);
                  setLearnInput('');
                  setLearnVerified(false);
                }}
                className="btn-arcade rounded-xl bg-[#16203D] text-slate-300 px-4 py-2.5 text-xs font-black disabled:opacity-40 cursor-pointer"
              >
                ← Từ trước
              </button>

              <button
                type="button"
                onClick={handleNextLearnWord}
                className={`btn-arcade rounded-xl px-6 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-2 ${
                  learnIdx === stageWords.length - 1
                    ? 'bg-[#FACC15] text-slate-950'
                    : learnVerified
                      ? 'bg-[#34D399] text-slate-950'
                      : 'bg-[#2563EB] text-white'
                }`}
              >
                {learnIdx === stageWords.length - 1 ? (
                  <>
                    <Shield className="w-4 h-4" />
                    Vào Bài Kiểm Tra Qua Màn!
                  </>
                ) : (
                  <>
                    Từ tiếp theo ({learnIdx + 2}/{stageWords.length})
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // --- RENDER: STEP 2 — MASTERY GATE QUIZ OR QUICK SRS REVIEW ---
  if (view === 'gate' || view === 'srs_review') {
    const isSRS = view === 'srs_review';
    const accuracyPct =
      quizStats.totalInitial > 0
        ? Math.round((quizStats.firstTryCorrect / quizStats.totalInitial) * 100)
        : 100;

    if (quizFinished) {
      return (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto rounded-3xl card-saiyan p-8 text-center space-y-6"
        >
          <div
            className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center border-2 ${
              quizPassed
                ? 'bg-[#FACC15]/20 border-[#FACC15] text-[#FACC15]'
                : 'bg-[#EF4444]/20 border-[#EF4444] text-[#EF4444]'
            }`}
          >
            {quizPassed ? <Trophy className="w-9 h-9" /> : <XCircle className="w-9 h-9" />}
          </div>

          <div>
            <h2 className="text-2xl font-black text-white">
              {isSRS
                ? 'Hoàn Tất Ôn Tập SRS!'
                : quizPassed
                  ? `Qua Màn Chặng ${activeStage + 1} Thành Công!`
                  : `Chưa Đạt Chuẩn Chặng ${activeStage + 1}`}
            </h2>
            <p className="text-sm text-slate-300 mt-2">
              Độ chính xác lượt đầu: <strong className="font-mono-num text-[#FACC15]">{accuracyPct}%</strong> ({quizStats.firstTryCorrect}/{quizStats.totalInitial} câu)
              {settings.strictMode === 'steel' && quizPassed && !isSRS && ' • Đã sửa sạch 100% câu sai (Chế độ Thép)!'}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => setView('map')}
              className="btn-arcade rounded-xl bg-[#16203D] text-slate-200 px-5 py-3 text-xs font-black cursor-pointer"
            >
              Về Bản Đồ Chặng
            </button>

            {!isSRS && quizPassed && (
              <>
                <button
                  type="button"
                  onClick={() => startMiniExam(activeStage)}
                  className="btn-arcade rounded-xl bg-[#38BDF8] text-slate-950 px-5 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Sparkles className="w-4 h-4" />
                  Làm Mini-test 4 Kỹ Năng (Từ đã học)
                </button>

                {activeStage + 1 < TOTAL_STAGES && (
                  <button
                    type="button"
                    onClick={() => startLearnStage(activeStage + 1)}
                    className="btn-arcade rounded-xl bg-[#FACC15] text-slate-950 px-5 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                  >
                    Sang Chặng {activeStage + 2}
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </>
            )}

            {!quizPassed && (
              <button
                type="button"
                onClick={() => startGateQuiz(activeStage)}
                className="btn-arcade rounded-xl bg-[#FACC15] text-slate-950 px-5 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4" />
                Thi Lại Chặng {activeStage + 1}
              </button>
            )}
          </div>
        </motion.div>
      );
    }

    if (!currentQ) return null;

    return (
      <div className="max-w-3xl mx-auto space-y-5">
        {/* Quiz Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('map')}
            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D] text-slate-200 px-3.5 py-2 text-xs font-black cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Thoát
          </button>

          <div className="flex items-center gap-2">
            <span className="font-mono-num text-xs font-black px-3 py-1 rounded-lg bg-[#16203D] text-[#FACC15]">
              {isSRS ? 'ÔN TẬP SRS' : `KIỂM TRA CHẶNG ${activeStage + 1}`} • Câu {quizIdx + 1}/{quizQueue.length}
            </span>
            {currentQ.isRetry && (
              <span className="text-[11px] font-black px-2.5 py-1 rounded-lg bg-[#EF4444]/20 border border-[#EF4444] text-[#FCA5A5]">
                Vòng Sửa Sai Bắt Buộc
              </span>
            )}
            {currentQ.isReview && !isSRS && !currentQ.isRetry && (
              <span className="text-[11px] font-black px-2.5 py-1 rounded-lg bg-[#38BDF8]/15 border border-[#38BDF8]/50 text-[#38BDF8]">
                Trộn từ cũ SRS
              </span>
            )}
          </div>
        </div>

        {/* Question Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${currentQ.id}-${shakeKey}`}
            initial={{ opacity: 0, y: 14 }}
            animate={
              feedback && !feedback.isCorrect
                ? { opacity: 1, y: 0, x: [0, -8, 8, -5, 5, 0] }
                : { opacity: 1, y: 0 }
            }
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.22 }}
            className="rounded-3xl card-saiyan p-6 sm:p-8 space-y-6"
          >
            {/* Question Prompt */}
            {currentQ.type === 'listen_meaning' && (
              <div className="text-center space-y-4">
                {settings?.noAudioMode ? (
                  <>
                    <div className="inline-flex items-center gap-1.5 rounded-lg bg-[#FACC15]/15 border border-[#FACC15]/40 px-3 py-1 text-[11px] font-black text-[#FACC15]">
                      🔇 Chế độ Không Tai Nghe — Đọc Pinyin & chọn nghĩa đúng
                    </div>
                    <div className="text-4xl sm:text-5xl font-black text-white py-3 tracking-wide">
                      {currentQ.word.pinyin}
                    </div>
                  </>
                ) : (
                  <>
                    <div className="text-xs font-extrabold text-[#38BDF8]">Nghe phát âm và chọn nghĩa tiếng Việt đúng</div>
                    <div className="flex items-center justify-center gap-3">
                      <button
                        type="button"
                        onClick={() => speakChinese(currentQ.word.hanzi, 0.9)}
                        className="btn-arcade rounded-2xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white px-6 py-4 text-sm font-black cursor-pointer inline-flex items-center gap-2.5"
                      >
                        <Volume2 className="w-6 h-6" />
                        Nghe phát âm
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(currentQ.word.hanzi, 0.65)}
                        className="btn-arcade rounded-2xl bg-[#16203D] text-slate-200 px-4 py-4 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Turtle className="w-5 h-5 text-[#34D399]" />
                        Chậm
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {currentQ.type === 'hanzi_meaning' && (
              <div className="text-center space-y-2">
                <div className="text-xs font-extrabold text-[#FACC15]">Nhìn chữ Hán và chọn nghĩa đúng</div>
                <div className="font-hanzi text-6xl font-black text-white py-3">{currentQ.word.hanzi}</div>
              </div>
            )}

            {currentQ.type === 'meaning_pinyin' && (
              <div className="text-center space-y-3">
                <div className="text-xs font-extrabold text-[#C084FC]">
                  Gõ Pinyin (không cần dấu) hoặc Hán tự cho nghĩa sau:
                </div>
                <div className="text-2xl sm:text-3xl font-black text-white py-2">{currentQ.word.vi}</div>
                <div className="text-xs text-slate-400">Từ loại: {currentQ.word.pos}</div>
              </div>
            )}

            {/* Answer Controls */}
            {currentQ.type !== 'meaning_pinyin' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentQ.options.map((opt) => {
                  const isPicked = selectedOpt === opt.stt;
                  const isCorrectOpt = opt.stt === currentQ.correctStt;
                  let styleClass = 'bg-[#0B132B] hover:bg-[#16203D] text-slate-100 border-slate-700/80';
                  if (feedback) {
                    if (isCorrectOpt) styleClass = 'bg-[#10B981]/25 border-[#10B981] text-[#6EE7B7]';
                    else if (isPicked && !isCorrectOpt) styleClass = 'bg-[#EF4444]/25 border-[#EF4444] text-[#FCA5A5]';
                    else styleClass = 'bg-[#0B132B]/50 border-slate-800 text-slate-500';
                  }

                  return (
                    <button
                      key={opt.stt}
                      type="button"
                      disabled={Boolean(feedback)}
                      onClick={() => {
                        setSelectedOpt(opt.stt);
                        submitQuizAnswer(opt.stt === currentQ.correctStt);
                      }}
                      className={`rounded-2xl border-2 p-4 text-left transition cursor-pointer disabled:cursor-default ${styleClass}`}
                    >
                      <div className="text-sm font-black">{opt.vi}</div>
                      {feedback && (
                        <div className="text-xs mt-1 opacity-85 font-hanzi">
                          {opt.hanzi} ({opt.pinyin})
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (feedback) return;
                  const ok = isPinyinMatch(typedPinyin, currentQ.word.pinyin, currentQ.word.hanzi);
                  submitQuizAnswer(ok);
                }}
                className="space-y-3 max-w-md mx-auto"
              >
                <input
                  type="text"
                  autoFocus
                  disabled={Boolean(feedback)}
                  value={typedPinyin}
                  onChange={(e) => setTypedPinyin(e.target.value)}
                  placeholder="Nhập Pinyin (vd: baba, aihao)..."
                  className="w-full rounded-2xl bg-[#070B19] border-2 border-slate-700 focus:border-[#FACC15] outline-none px-4 py-3.5 text-center text-base font-black text-white"
                />
                {!feedback && (
                  <button
                    type="submit"
                    className="w-full btn-arcade rounded-xl bg-[#FACC15] text-slate-950 py-3 text-xs font-black cursor-pointer"
                  >
                    Xác nhận đáp án
                  </button>
                )}
              </form>
            )}

            {/* Instant Feedback & Next Button */}
            {feedback && (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3 border ${
                  feedback.isCorrect
                    ? 'bg-[#10B981]/15 border-[#10B981]/50 text-[#6EE7B7]'
                    : 'bg-[#EF4444]/15 border-[#EF4444]/50 text-[#FCA5A5]'
                }`}
              >
                <div className="flex items-center gap-2.5 text-sm font-bold">
                  {feedback.isCorrect ? (
                    <CheckCircle2 className="w-5 h-5 text-[#34D399] shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-[#EF4444] shrink-0" />
                  )}
                  <span>
                    {feedback.isCorrect ? 'Chính xác! ' : 'Sai rồi! Đáp án: '}
                    <strong className="text-white">{feedback.correctText}</strong>
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleNextQuizQuestion}
                  className="btn-arcade rounded-xl bg-white text-slate-950 px-5 py-2.5 text-xs font-black cursor-pointer"
                >
                  Tiếp tục →
                </button>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  // --- RENDER: STEP 3 — CUMULATIVE 4-SKILL MINI-TEST ---
  if (view === 'mini_exam' && miniExam && miniStats) {
    const allDone = miniStats.totalDone === miniStats.totalQuestions;
    const bestForStage = miniBestScores[activeStage];

    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => setView('map')}
            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D] text-slate-200 px-3.5 py-2 text-xs font-black cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Về bản đồ
          </button>

          <div className="rounded-xl bg-[#38BDF8]/15 border border-[#38BDF8]/40 px-4 py-2 text-xs font-black text-[#38BDF8]">
            Mini-Test 4 Kỹ Năng (Chặng 1 → {activeStage + 1}) • Chỉ dùng {miniExam.unlockedCount} từ đã mở khóa
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMiniShowSummary((s) => !s)}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15] text-slate-950 px-3.5 py-2 text-xs font-black cursor-pointer"
            >
              <Trophy className="w-4 h-4" />
              {miniShowSummary ? 'Ẩn bảng điểm' : 'Chấm điểm ngay'}
            </button>
            <button
              type="button"
              onClick={() => startMiniExam(activeStage)}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D] text-slate-200 px-3.5 py-2 text-xs font-black cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Đổi đề mới
            </button>
          </div>
        </div>

        {/* Live Saiyan Scoreboard Strip */}
        <div className="rounded-2xl card-saiyan p-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-2xl flex items-center justify-center font-mono-num text-xl font-black border-2"
              style={{
                backgroundColor: `${miniStats.rankInfo.color}22`,
                borderColor: miniStats.rankInfo.color,
                color: miniStats.rankInfo.color,
              }}
            >
              {miniStats.totalDone === 0 ? '?' : miniStats.rankInfo.rank}
            </div>
            <div>
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                Điểm Mini-Test hiện tại {bestForStage ? `• Kỷ lục chặng: ${bestForStage.rank} (${bestForStage.pct}%)` : ''}
              </div>
              <div className="flex items-baseline gap-2.5 flex-wrap">
                <span className="font-mono-num text-2xl font-black text-white">
                  {miniStats.totalCorrect} / {miniStats.totalQuestions} câu
                </span>
                <span className="font-mono-num text-sm font-black text-[#FACC15]">
                  ({miniStats.pct} điểm)
                </span>
                <span className="text-xs font-bold text-slate-400">
                  • Đã làm {miniStats.totalDone}/{miniStats.totalQuestions}
                </span>
                {miniCombo >= 2 && (
                  <span className="inline-flex items-center gap-1 rounded-lg bg-[#FACC15]/20 border border-[#FACC15]/50 px-2 py-0.5 text-[11px] font-black text-[#FACC15] animate-pulse">
                    🔥 {miniCombo} COMBO{miniCombo >= 5 ? ' — QUÁ CHÁY!' : '!'}
                  </span>
                )}
              </div>
              {miniRoastToast && (
                <div className="text-xs font-extrabold text-[#FCA5A5] mt-1">{miniRoastToast}</div>
              )}
            </div>
          </div>

          <div className="w-full sm:w-56 space-y-1.5">
            <div className="flex justify-between text-[11px] font-bold text-slate-400">
              <span>Tiến độ hoàn thành</span>
              <span className="font-mono-num text-[#34D399]">
                {Math.round((miniStats.totalDone / miniStats.totalQuestions) * 100)}%
              </span>
            </div>
            <div className="h-2.5 w-full rounded-full bg-[#070B19] border border-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FACC15] via-[#38BDF8] to-[#34D399] transition-all duration-300"
                style={{ width: `${(miniStats.totalDone / miniStats.totalQuestions) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {/* Summary & Motivation Card (auto-opens at 15/15 or when clicking "Chấm điểm ngay") */}
        <AnimatePresence>
          {(miniShowSummary || allDone) && (
            <motion.div
              initial={{ opacity: 0, y: -10, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.98 }}
              className={`rounded-3xl bg-gradient-to-br ${miniStats.rankInfo.bg} border-2 ${miniStats.rankInfo.border} p-5 sm:p-6 space-y-4 shadow-xl`}
            >
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div
                    className="w-16 h-16 rounded-2xl flex flex-col items-center justify-center border-2 shrink-0 bg-[#070B19]/80"
                    style={{ borderColor: miniStats.rankInfo.color }}
                  >
                    <span className="text-[10px] font-black text-slate-400 uppercase">Rank</span>
                    <span className="font-mono-num text-2xl font-black" style={{ color: miniStats.rankInfo.color }}>
                      {miniStats.rankInfo.rank}
                    </span>
                  </div>
                  <div>
                    <div className="text-xs font-black uppercase tracking-wider" style={{ color: miniStats.rankInfo.color }}>
                      {allDone ? '⚡ ĐÃ HOÀN THÀNH MINI-TEST 4 KỸ NĂNG!' : '📊 CHẤM ĐIỂM TẠM THỜI'} • {miniStats.rankInfo.title}
                    </div>
                    <div className="text-2xl font-black text-white mt-0.5">
                      Tổng điểm: <span className="font-mono-num text-[#FACC15]">{miniStats.pct}/100</span>{' '}
                      <span className="text-sm font-bold text-slate-300">
                        ({miniStats.totalCorrect}/{miniStats.totalQuestions} câu chuẩn)
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={handleCopyMiniFlex}
                    className="btn-arcade rounded-xl bg-[#38BDF8] text-slate-950 px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Sparkles className="w-4 h-4" />
                    {miniCopied ? 'Đã copy! Đi khoe thôi' : 'Copy Flex Báo Cáo'}
                  </button>
                  <button
                    type="button"
                    onClick={() => startMiniExam(activeStage)}
                    className="btn-arcade rounded-xl bg-[#FACC15] text-slate-950 px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <Zap className="w-4 h-4" />
                    Làm đề mới phục thù
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('map')}
                    className="btn-arcade rounded-xl bg-[#16203D] text-white px-4 py-2.5 text-xs font-black cursor-pointer"
                  >
                    Về bản đồ
                  </button>
                </div>
              </div>

              {/* Funny Personality Tag + Max Combo */}
              <div className="rounded-xl bg-[#070B19]/60 border border-slate-700/60 px-3.5 py-2.5 text-xs font-black text-[#38BDF8] flex flex-wrap items-center justify-between gap-2">
                <span>{getFunnyPersonalityTag(miniStats, miniMaxCombo)}</span>
                <span className="font-mono-num text-[#FACC15]">Max Combo: {miniMaxCombo} 🔥</span>
              </div>

              {/* Vegeta Roast / Hype Quote */}
              <div className="rounded-2xl bg-[#070B19]/75 border border-slate-700/70 px-4 py-3 text-sm font-bold text-slate-100 flex items-start gap-2.5">
                <Flame className="w-5 h-5 text-[#FACC15] shrink-0 mt-0.5" />
                <span>“{miniStats.rankInfo.roast}”</span>
              </div>

              {/* 4-Skill Breakdown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {MINI_SKILLS.map((sk) => {
                  const st = miniStats.bySkill[sk.id];
                  const skPct = st.total > 0 ? Math.round((st.correct / st.total) * 100) : 0;
                  return (
                    <button
                      key={sk.id}
                      type="button"
                      onClick={() => setMiniSkill(sk.id)}
                      className="rounded-xl bg-[#070B19]/80 border border-slate-800 hover:border-slate-600 p-3 text-left space-y-1.5 cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs font-black">
                        <span style={{ color: sk.color }}>{sk.label}</span>
                        <span className="font-mono-num text-white">
                          {st.correct}/{st.total}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{ width: `${skPct}%`, backgroundColor: sk.color }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* 4 Skill Tabs with Framer Motion layoutId */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {MINI_SKILLS.map((sk) => {
            const Icon = sk.icon;
            const active = miniSkill === sk.id;
            const st = miniStats.bySkill[sk.id];
            const isTabDone = st.done === st.total && st.total > 0;
            return (
              <button
                key={sk.id}
                type="button"
                onClick={() => setMiniSkill(sk.id)}
                className={`relative rounded-xl px-4 py-3 text-xs font-black cursor-pointer flex items-center justify-center gap-2 border ${
                  active ? 'text-slate-950 border-transparent' : 'bg-[#0F172E] text-slate-300 border-slate-800'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="miniSkillTab"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-xl"
                    style={{ backgroundColor: sk.color }}
                  />
                )}
                <Icon className="w-4 h-4 relative z-10" />
                <span className="relative z-10">{sk.label}</span>
                <span
                  className={`relative z-10 font-mono-num text-[10px] px-1.5 py-0.5 rounded-md ${
                    active
                      ? 'bg-slate-950/20 text-slate-950'
                      : isTabDone
                        ? 'bg-[#10B981]/20 text-[#34D399]'
                        : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {isTabDone ? `✓ ${st.correct}/${st.total}` : `${st.done}/${st.total}`}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skill Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={miniSkill}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="space-y-4"
          >
            {/* LISTENING */}
            {miniSkill === 'listening' &&
              miniExam.listening.map((q, idx) => {
                const picked = miniAnswers[q.id];
                const isDone = picked !== undefined;
                const noAudio = Boolean(settings?.noAudioMode);
                return (
                  <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs font-black text-[#FACC15]">
                        Câu Nghe {idx + 1}: {noAudio ? 'Đọc Pinyin và chọn nghĩa đúng:' : q.prompt}
                      </span>
                      {noAudio ? (
                        <span className="inline-flex items-center gap-1.5 rounded-xl bg-[#FACC15]/15 border border-[#FACC15]/40 px-3 py-1.5 text-[11px] font-black text-[#FACC15]">
                          🔇 Chế độ Không Tai Nghe
                        </span>
                      ) : (
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => speakChinese(q.audioText, 0.9)}
                            className="btn-arcade rounded-xl bg-[#2563EB] text-white px-3.5 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                          >
                            <Volume2 className="w-4 h-4" /> Nghe
                          </button>
                          <button
                            type="button"
                            onClick={() => speakChinese(q.audioText, 0.65)}
                            className="btn-arcade rounded-xl bg-[#16203D] text-slate-200 px-3 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1"
                          >
                            <Turtle className="w-4 h-4 text-[#34D399]" /> Chậm
                          </button>
                        </div>
                      )}
                    </div>

                    {noAudio && (
                      <div className="rounded-xl bg-[#070B19] border-2 border-[#FACC15]/35 px-4 py-3.5">
                        <div className="text-[11px] font-bold text-slate-400 mb-1">Pinyin:</div>
                        <div className="text-xl sm:text-2xl font-black text-white tracking-wide">
                          {q.pinyin || q.word?.pinyin}
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {q.options.map((opt) => {
                        const isRight = opt.stt === q.correctStt;
                        const isSel = picked === opt.stt;
                        let cls = 'bg-[#0B132B] border-slate-800 hover:border-slate-600 text-slate-200';
                        if (isDone) {
                          if (isRight) cls = 'bg-[#10B981]/20 border-[#10B981] text-[#6EE7B7]';
                          else if (isSel) cls = 'bg-[#EF4444]/20 border-[#EF4444] text-[#FCA5A5]';
                        }
                        return (
                          <button
                            key={opt.stt}
                            type="button"
                            disabled={isDone}
                            onClick={() => {
                              setMiniAnswers((p) => ({ ...p, [q.id]: opt.stt }));
                              recordMiniResult(isRight);
                            }}
                            className={`rounded-xl border-2 p-3.5 text-left text-sm font-bold cursor-pointer ${cls}`}
                          >
                            <div>{opt.label}</div>
                            {isDone && <div className="text-xs opacity-80 mt-0.5 font-hanzi">{opt.sub}</div>}
                          </button>
                        );
                      })}
                    </div>

                    {isDone && (
                      <div className="text-xs text-slate-300 bg-[#070B19] rounded-xl px-3.5 py-2.5 border border-slate-800">
                        Transcript: <strong className="text-[#FACC15] font-hanzi">{q.transcript}</strong>
                      </div>
                    )}
                  </div>
                );
              })}

            {/* READING */}
            {miniSkill === 'reading' &&
              miniExam.reading.map((q, idx) => {
                const picked = miniAnswers[q.id];
                const isDone = picked !== undefined;

                if (q.format === 'tf') {
                  return (
                    <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-4">
                      <div className="text-xs font-black text-[#38BDF8]">Câu Đọc {idx + 1} (Đúng / Sai chuẩn HSK 1)</div>
                      <div className="flex flex-wrap items-center gap-4 bg-[#070B19] p-4 rounded-xl border border-slate-800">
                        <span className="font-hanzi text-3xl font-black text-white">{q.hanzi}</span>
                        <span className="text-slate-400">→</span>
                        <span className="text-base font-bold text-[#FACC15]">“{q.statement}”</span>
                      </div>
                      <div className="flex gap-3">
                        {[
                          { val: true, label: '✓ Đúng (对)' },
                          { val: false, label: '✕ Sai (错)' },
                        ].map((btn) => {
                          let cls = 'bg-[#16203D] text-slate-200 border-slate-700';
                          if (isDone) {
                            if (btn.val === q.correctBool) cls = 'bg-[#10B981]/25 border-[#10B981] text-[#6EE7B7]';
                            else if (picked === btn.val) cls = 'bg-[#EF4444]/25 border-[#EF4444] text-[#FCA5A5]';
                          }
                          return (
                            <button
                              key={String(btn.val)}
                              type="button"
                              disabled={isDone}
                              onClick={() => {
                                setMiniAnswers((p) => ({ ...p, [q.id]: btn.val }));
                                recordMiniResult(btn.val === q.correctBool);
                              }}
                              className={`flex-1 rounded-xl border-2 py-3 text-xs font-black cursor-pointer ${cls}`}
                            >
                              {btn.label}
                            </button>
                          );
                        })}
                      </div>
                      {isDone && (
                        <div className="text-xs text-slate-300">
                          Nghĩa chuẩn: <strong className="text-white">{q.hanzi} ({q.pinyin}) = {q.word.vi}</strong>
                        </div>
                      )}
                    </div>
                  );
                }

                return (
                  <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-4">
                    <div className="text-xs font-black text-[#38BDF8]">Câu Đọc {idx + 1} (Điền từ vào chỗ trống)</div>
                    <div className="bg-[#070B19] p-4 rounded-xl border border-slate-800 space-y-1">
                      <div className="font-hanzi text-2xl font-bold text-white">{q.sentence}</div>
                      <div className="text-xs text-slate-400">Nghĩa câu: {q.viHint}</div>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {q.options.map((opt) => {
                        const isRight = opt.stt === q.correctStt;
                        const isSel = picked === opt.stt;
                        let cls = 'bg-[#0B132B] border-slate-800 text-slate-100';
                        if (isDone) {
                          if (isRight) cls = 'bg-[#10B981]/20 border-[#10B981] text-[#6EE7B7]';
                          else if (isSel) cls = 'bg-[#EF4444]/20 border-[#EF4444] text-[#FCA5A5]';
                        }
                        return (
                          <button
                            key={opt.stt}
                            type="button"
                            disabled={isDone}
                            onClick={() => {
                              setMiniAnswers((p) => ({ ...p, [q.id]: opt.stt }));
                              recordMiniResult(isRight);
                            }}
                            className={`rounded-xl border-2 p-3 text-center cursor-pointer ${cls}`}
                          >
                            <div className="font-hanzi text-xl font-black">{opt.hanzi}</div>
                            <div className="text-[11px] text-slate-400 mt-0.5">{opt.pinyin}</div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })}

            {/* WRITING */}
            {miniSkill === 'writing' &&
              miniExam.writing.map((q, idx) => {
                const checked = Boolean(miniChecked[q.id]);

                if (q.format === 'arrange') {
                  const chosen = miniArrange[q.id] || [];
                  const builtStr = chosen.map((c) => c.tile).join('');
                  const isCorrect = builtStr === q.answer;
                  return (
                    <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-4">
                      <div className="text-xs font-black text-[#C084FC]">
                        Câu Viết {idx + 1} (Sắp xếp từ thành câu chuẩn): <span className="text-white">{q.vi}</span>
                      </div>

                      {/* Drop Zone */}
                      <div className="min-h-14 rounded-xl bg-[#070B19] border-2 border-dashed border-slate-700 p-3 flex flex-wrap gap-2 items-center">
                        {chosen.length === 0 ? (
                          <span className="text-xs text-slate-500">Bấm các mảnh từ bên dưới để ghép câu...</span>
                        ) : (
                          chosen.map((item, pos) => (
                            <button
                              key={`${item.idx}-${pos}`}
                              type="button"
                              disabled={checked}
                              onClick={() =>
                                setMiniArrange((p) => ({
                                  ...p,
                                  [q.id]: (p[q.id] || []).filter((_, i) => i !== pos),
                                }))
                              }
                              className="font-hanzi text-lg font-black px-3 py-1.5 rounded-lg bg-[#2563EB] text-white cursor-pointer"
                            >
                              {item.tile}
                            </button>
                          ))
                        )}
                      </div>

                      {/* Source Tiles */}
                      <div className="flex flex-wrap gap-2">
                        {q.tiles.map((tile, tIdx) => {
                          const used = chosen.some((c) => c.idx === tIdx);
                          return (
                            <button
                              key={`${tile}-${tIdx}`}
                              type="button"
                              disabled={used || checked}
                              onClick={() =>
                                setMiniArrange((p) => ({
                                  ...p,
                                  [q.id]: [...(p[q.id] || []), { tile, idx: tIdx }],
                                }))
                              }
                              className={`font-hanzi text-lg font-black px-3.5 py-2 rounded-xl border-2 cursor-pointer ${
                                used
                                  ? 'bg-slate-900 border-slate-800 text-slate-600'
                                  : 'bg-[#16203D] border-slate-700 text-white hover:border-[#C084FC]'
                              }`}
                            >
                              {tile}
                            </button>
                          );
                        })}
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        {!checked ? (
                          <button
                            type="button"
                            disabled={chosen.length === 0}
                            onClick={() => {
                              setMiniChecked((p) => ({ ...p, [q.id]: true }));
                              recordMiniResult(isCorrect);
                            }}
                            className="btn-arcade rounded-xl bg-[#C084FC] text-slate-950 px-5 py-2.5 text-xs font-black cursor-pointer disabled:opacity-40"
                          >
                            Kiểm tra câu
                          </button>
                        ) : (
                          <div className={`text-xs font-black ${isCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'}`}>
                            {isCorrect ? '✓ Chuẩn xác! ' : '✕ Đáp án đúng: '}
                            <span className="font-hanzi text-white">{q.answer}</span> ({q.pinyin})
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }

                // Type Pinyin/Hanzi
                const val = miniTyped[q.id] || '';
                const isCorrect = isPinyinMatch(val, q.targetPinyin, q.targetHanzi);
                return (
                  <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-3">
                    <div className="text-xs font-black text-[#C084FC]">
                      Câu Viết {idx + 1} (Gõ Pinyin không dấu hoặc Hán tự)
                    </div>
                    <div className="text-lg font-black text-white">
                      “{q.promptVi}” <span className="text-xs text-slate-400 font-bold">({q.pos})</span>
                    </div>
                    <div className="flex gap-2.5">
                      <input
                        type="text"
                        disabled={checked}
                        value={val}
                        onChange={(e) => setMiniTyped((p) => ({ ...p, [q.id]: e.target.value }))}
                        placeholder="Gõ Pinyin hoặc chữ Hán..."
                        className="flex-1 rounded-xl bg-[#070B19] border-2 border-slate-700 focus:border-[#C084FC] outline-none px-4 py-2.5 text-sm font-bold text-white"
                      />
                      {!checked && (
                        <button
                          type="button"
                          onClick={() => {
                            setMiniChecked((p) => ({ ...p, [q.id]: true }));
                            recordMiniResult(isCorrect);
                          }}
                          className="btn-arcade rounded-xl bg-[#C084FC] text-slate-950 px-5 py-2.5 text-xs font-black cursor-pointer"
                        >
                          Chấm
                        </button>
                      )}
                    </div>
                    {checked && (
                      <div className={`text-xs font-black ${isCorrect ? 'text-[#34D399]' : 'text-[#FCA5A5]'}`}>
                        {isCorrect ? '✓ Tuyệt vời! ' : '✕ Đáp án: '}
                        <span className="font-hanzi text-white">
                          {q.targetHanzi} ({q.targetPinyin})
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}

            {/* SPEAKING (SHADOWING — NO MANDATORY MIC) */}
            {miniSkill === 'speaking' &&
              miniExam.speaking.map((q, idx) => {
                const done = Boolean(miniSpoken[q.id]);
                return (
                  <div key={q.id} className="rounded-2xl card-saiyan p-5 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-black text-[#34D399]">
                        Câu Nói {idx + 1} (Nghe mẫu & Đọc theo Shadowing)
                      </span>
                      {done && (
                        <span className="text-xs font-black text-[#34D399] inline-flex items-center gap-1">
                          <CheckCircle2 className="w-4 h-4" /> Đã luyện đọc
                        </span>
                      )}
                    </div>

                    <div className="bg-[#070B19] rounded-xl p-4 border border-slate-800 space-y-1.5">
                      <div className="font-hanzi text-2xl font-black text-white">{q.zh}</div>
                      <div className="text-sm font-bold text-[#FACC15]">{q.py}</div>
                      <div className="text-xs text-slate-400">{q.vi}</div>
                    </div>

                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => speakChinese(q.zh, 0.9)}
                        className="btn-arcade rounded-xl bg-[#2563EB] text-white px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Volume2 className="w-4 h-4" /> Nghe mẫu chuẩn
                      </button>
                      <button
                        type="button"
                        onClick={() => speakChinese(q.zh, 0.65)}
                        className="btn-arcade rounded-xl bg-[#16203D] text-slate-200 px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
                      >
                        <Turtle className="w-4 h-4 text-[#34D399]" /> Nghe chậm
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!done) recordMiniResult(true);
                          setMiniSpoken((p) => ({ ...p, [q.id]: true }));
                        }}
                        className={`btn-arcade rounded-xl px-4 py-2.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 ${
                          done ? 'bg-[#10B981]/25 text-[#6EE7B7]' : 'bg-[#34D399] text-slate-950'
                        }`}
                      >
                        <Check className="w-4 h-4" />
                        {done ? 'Đã đọc trôi chảy' : 'Xác nhận đã đọc theo'}
                      </button>
                    </div>
                  </div>
                );
              })}
          </motion.div>
        </AnimatePresence>
      </div>
    );
  }

  return null;
}
