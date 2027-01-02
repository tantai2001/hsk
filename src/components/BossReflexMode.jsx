import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Zap,
  Mic,
  Volume2,
  Eye,
  EyeOff,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Play,
  Square,
  SkipForward,
  Headphones,
  Briefcase,
  Pin,
  Flame,
  Clock,
  Sparkles,
} from 'lucide-react';
import { BOSS_SCENARIOS, ALL_BOSS_ITEMS } from '../data/bossCommData';
import { speakChinese, stopSpeaking, listenChineseOnce, isSpeechRecognitionSupported } from '../utils/speech';

const LS_BOSS_STATS_KEY = 'hsk1_boss_reflex_stats_v1';

function speakVietnamese(text) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'vi-VN';
  u.rate = 1.05;
  window.speechSynthesis.speak(u);
}

export default function BossReflexMode({ onPinForgottenWord }) {
  const [subMode, setSubMode] = useState('reflex'); // 'reflex' (5s Boss Q&A) | 'phrases' (Phrasebook + Shadowing) | 'loop' (Blind Listening)
  const [scenarioFilter, setScenarioFilter] = useState('all');
  const [speed, setSpeed] = useState(1.0); // 0.85 | 1.0 | 1.2

  // Stats persisted
  const [stats, setStats] = useState(() => {
    try {
      const parsed = JSON.parse(localStorage.getItem(LS_BOSS_STATS_KEY) || '{}');
      return {
        passed: parsed.passed || 0,
        streak: parsed.streak || 0,
        bestStreak: parsed.bestStreak || 0,
      };
    } catch {
      return { passed: 0, streak: 0, bestStreak: 0 };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LS_BOSS_STATS_KEY, JSON.stringify(stats));
    } catch {
      // ignore
    }
  }, [stats]);

  const pool = useMemo(() => {
    if (scenarioFilter === 'all') return ALL_BOSS_ITEMS;
    return ALL_BOSS_ITEMS.filter((x) => x.scenarioId === scenarioFilter);
  }, [scenarioFilter]);

  // --- SUB-MODE 1: 5-SECOND REFLEX STATE ---
  const [reflexIdx, setReflexIdx] = useState(0);
  const [blindMode, setBlindMode] = useState(true); // hide text until revealed!
  const [revealed, setRevealed] = useState(false);
  const [countdown, setCountdown] = useState(null); // null | 5..0
  const [micActive, setMicActive] = useState(false);
  const [micFeedback, setMicFeedback] = useState(null); // { transcript, passed, error }
  const [pinToast, setPinToast] = useState('');

  const currentItem = pool[reflexIdx % pool.length] || ALL_BOSS_ITEMS[0];

  // Countdown tick
  useEffect(() => {
    if (countdown === null || countdown <= 0) return;
    const t = setTimeout(() => setCountdown((c) => (c !== null && c > 0 ? c - 1 : 0)), 1000);
    return () => clearTimeout(t);
  }, [countdown]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      stopSpeaking();
      if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
      if (shadowTimerRef.current) clearTimeout(shadowTimerRef.current);
    };
  }, []);

  const flashPinToast = (msg) => {
    setPinToast(msg);
    setTimeout(() => setPinToast((curr) => (curr === msg ? '' : curr)), 2200);
  };

  const handlePlayBossAndStartTimer = () => {
    setMicFeedback(null);
    setRevealed(false);
    setCountdown(null);
    speakChinese(currentItem.bossHanzi, speed);
    // Start 5s countdown right after audio duration estimate (~1.8s–2.5s)
    const delayMs = Math.max(1400, Math.round((currentItem.bossHanzi.length * 190) / speed));
    setTimeout(() => {
      setCountdown(5);
    }, delayMs);
  };

  const handleStartMicReflex = () => {
    setMicActive(true);
    setMicFeedback(null);
    listenChineseOnce({
      onResult: (transcript, alts) => {
        const joined = [transcript, ...alts].join(' ');
        const matched = currentItem.speakKeywords.some((kw) => joined.includes(kw));
        setMicFeedback({ transcript, passed: matched, error: null });
        setRevealed(true);
        setCountdown(null);
        if (matched) {
          confetti({ particleCount: 30, spread: 55, origin: { y: 0.65 } });
          setStats((prev) => {
            const nextStreak = prev.streak + 1;
            return {
              passed: prev.passed + 1,
              streak: nextStreak,
              bestStreak: Math.max(prev.bestStreak, nextStreak),
            };
          });
        } else {
          setStats((prev) => ({ ...prev, streak: 0 }));
        }
      },
      onError: (err) => {
        setMicFeedback({
          transcript: '',
          passed: null,
          error: `Chưa thu được mic (${err}). Bro có thể tập bật miệng rồi bấm nút “✓ Bật nói trôi chảy” bên dưới nhé!`,
        });
      },
      onEnd: () => setMicActive(false),
    });
  };

  const handleSelfGrade = (ok) => {
    setRevealed(true);
    setCountdown(null);
    if (ok) {
      confetti({ particleCount: 24, spread: 50, origin: { y: 0.7 } });
      setStats((prev) => {
        const nextStreak = prev.streak + 1;
        return {
          passed: prev.passed + 1,
          streak: nextStreak,
          bestStreak: Math.max(prev.bestStreak, nextStreak),
        };
      });
    } else {
      setStats((prev) => ({ ...prev, streak: 0 }));
      if (onPinForgottenWord) {
        onPinForgottenWord(
          {
            hanzi: currentItem.bossHanzi,
            pinyin: currentItem.bossPinyin,
            vi: `[Sếp nói] ${currentItem.bossVi}`,
          },
          'boss_reflex'
        );
        flashPinToast('Đã đưa câu này vào khung Từ hay quên để bro nhẩm lại!');
      }
    }
  };

  const handleNextReflex = (random = false) => {
    stopSpeaking();
    setRevealed(false);
    setCountdown(null);
    setMicFeedback(null);
    if (random && pool.length > 1) {
      let next = Math.floor(Math.random() * pool.length);
      if (next === reflexIdx % pool.length) next = (next + 1) % pool.length;
      setReflexIdx(next);
    } else {
      setReflexIdx((i) => (i + 1) % pool.length);
    }
  };

  // --- SUB-MODE 2: SHADOWING STATE ---
  const [shadowingId, setShadowingId] = useState(null);
  const [shadowPhase, setShadowPhase] = useState(''); // 'listen' | 'repeat' | 'fast'
  const shadowTimerRef = useRef(null);

  const runShadowing = (item) => {
    if (shadowTimerRef.current) clearTimeout(shadowTimerRef.current);
    stopSpeaking();
    setShadowingId(item.id);
    setShadowPhase('listen');
    speakChinese(item.bossHanzi, 0.95);

    const dur1 = Math.max(1800, item.bossHanzi.length * 220);
    shadowTimerRef.current = setTimeout(() => {
      setShadowPhase('repeat');
      shadowTimerRef.current = setTimeout(() => {
        setShadowPhase('fast');
        speakChinese(item.bossHanzi, 1.18);
        shadowTimerRef.current = setTimeout(() => {
          setShadowingId(null);
          setShadowPhase('');
        }, Math.max(1600, item.bossHanzi.length * 180));
      }, 3000);
    }, dur1);
  };

  // --- SUB-MODE 3: BLIND LISTENING LOOP ---
  const [loopRunning, setLoopRunning] = useState(false);
  const [loopIdx, setLoopIdx] = useState(0);
  const [loopStage, setLoopStage] = useState('idle'); // 'chinese' | 'think' | 'meaning'
  const [speakViInLoop, setSpeakViInLoop] = useState(true);
  const loopTimerRef = useRef(null);
  const loopActiveRef = useRef(false);

  const stopLoop = () => {
    loopActiveRef.current = false;
    setLoopRunning(false);
    setLoopStage('idle');
    if (loopTimerRef.current) clearTimeout(loopTimerRef.current);
    stopSpeaking();
  };

  const playLoopStep = (idx) => {
    if (!loopActiveRef.current || !pool.length) return;
    const safeIdx = idx % pool.length;
    const item = pool[safeIdx];
    setLoopIdx(safeIdx);
    setLoopStage('chinese');
    speakChinese(item.bossHanzi, speed);

    const chineseMs = Math.max(2000, Math.round((item.bossHanzi.length * 230) / speed));
    loopTimerRef.current = setTimeout(() => {
      if (!loopActiveRef.current) return;
      setLoopStage('think');

      loopTimerRef.current = setTimeout(() => {
        if (!loopActiveRef.current) return;
        setLoopStage('meaning');
        if (speakViInLoop) {
          speakVietnamese(item.bossVi);
        }

        loopTimerRef.current = setTimeout(() => {
          if (!loopActiveRef.current) return;
          playLoopStep((safeIdx + 1) % pool.length);
        }, 3200);
      }, 2400);
    }, chineseMs);
  };

  const startLoop = () => {
    stopLoop();
    loopActiveRef.current = true;
    setLoopRunning(true);
    playLoopStep(loopIdx);
  };

  const loopItem = pool[loopIdx % pool.length] || ALL_BOSS_ITEMS[0];

  return (
    <div className="space-y-5">
      {/* Top Control & Stats Card */}
      <div className="rounded-2xl card-saiyan p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#FB923C] to-[#FACC15] text-slate-950 px-2.5 py-0.5 text-xs font-black border-2 border-[#050812]">
              <Briefcase className="w-3.5 h-3.5" />
              Thực Chiến Công Sở — Nghe Hiểu & Phản Xạ Nói Với Sếp
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Luyện tai nghe tốc độ thật không nhìn chữ • Bật miệng trả lời trong 5 giây • {ALL_BOSS_ITEMS.length} tình huống sếp hay nói nhất.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="rounded-xl bg-[#0A1022] border border-slate-800 px-3 py-1.5 flex items-center gap-3 text-xs">
              <div>
                <span className="text-slate-400 font-bold">Đã bật phản xạ: </span>
                <span className="font-mono-num font-black text-[#4ADE80]">{stats.passed}</span>
              </div>
              <div className="h-3.5 w-px bg-slate-700" />
              <div className="inline-flex items-center gap-1">
                <Flame className="w-3.5 h-3.5 text-[#FB923C]" />
                <span className="text-slate-400 font-bold">Chuỗi: </span>
                <span className="font-mono-num font-black text-[#FACC15]">{stats.streak}</span>
                <span className="text-[10px] text-slate-500">(Max {stats.bestStreak})</span>
              </div>
            </div>

            {/* Speed selector */}
            <div className="inline-flex rounded-xl bg-[#090F20] p-1 border border-slate-700">
              {[
                { val: 0.85, label: '0.85x Chậm' },
                { val: 1.0, label: '1.0x Chuẩn' },
                { val: 1.2, label: '1.2x Sếp nhanh' },
              ].map((sp) => (
                <button
                  key={sp.val}
                  type="button"
                  onClick={() => setSpeed(sp.val)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-black cursor-pointer transition ${
                    speed === sp.val ? 'bg-[#FACC15] text-slate-950' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {sp.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Sub-mode Switcher */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {[
            {
              id: 'reflex',
              title: '⚡ Phản Xạ 5 Giây Với Sếp',
              sub: 'Ẩn chữ • Nghe tốc độ thật → Bật nói bằng Mic',
              activeCls: 'bg-gradient-to-r from-[#FACC15] to-[#FB923C] text-slate-950',
            },
            {
              id: 'phrases',
              title: '💼 Kho Cửa Miệng & 🦜 Nhại Đuổi',
              sub: 'Học nguyên cụm theo tình huống + Shadowing',
              activeCls: 'bg-[#38BDF8] text-slate-950',
            },
            {
              id: 'loop',
              title: '🎧 Tắm Nghe Rảnh Tay',
              sub: 'Phát liên tục Trung → Dừng tự dịch → Nghĩa Việt',
              activeCls: 'bg-[#4ADE80] text-slate-950',
            },
          ].map((m) => (
            <button
              key={m.id}
              type="button"
              onClick={() => {
                stopLoop();
                setSubMode(m.id);
              }}
              className={`btn-arcade rounded-xl p-3 text-left cursor-pointer transition ${
                subMode === m.id ? m.activeCls : 'bg-[#0F172E] text-slate-200'
              }`}
            >
              <div className="text-xs font-black">{m.title}</div>
              <div className={`text-[11px] mt-0.5 font-semibold ${subMode === m.id ? 'text-slate-900/80' : 'text-slate-400'}`}>
                {m.sub}
              </div>
            </button>
          ))}
        </div>

        {/* Scenario Filter Pills */}
        <div className="flex flex-wrap items-center gap-1.5 pt-1 border-t border-slate-800/80">
          <button
            type="button"
            onClick={() => {
              stopLoop();
              setScenarioFilter('all');
              setReflexIdx(0);
              setLoopIdx(0);
            }}
            className={`rounded-lg px-2.5 py-1 text-[11px] font-black cursor-pointer border transition ${
              scenarioFilter === 'all'
                ? 'bg-white text-slate-950 border-white'
                : 'bg-[#111933] text-slate-300 border-slate-700 hover:border-slate-500'
            }`}
          >
            🔥 Tất cả ({ALL_BOSS_ITEMS.length})
          </button>
          {BOSS_SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              type="button"
              onClick={() => {
                stopLoop();
                setScenarioFilter(sc.id);
                setReflexIdx(0);
                setLoopIdx(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-black cursor-pointer border transition ${
                scenarioFilter === sc.id
                  ? 'text-slate-950 border-transparent'
                  : 'bg-[#111933] text-slate-300 border-slate-700 hover:border-slate-500'
              }`}
              style={scenarioFilter === sc.id ? { backgroundColor: sc.accent } : undefined}
            >
              {sc.icon} {sc.title} ({sc.items.length})
            </button>
          ))}
        </div>
      </div>

      {pinToast && (
        <div className="rounded-xl bg-[#4ADE80]/15 border border-[#4ADE80]/50 px-4 py-2 text-xs font-black text-[#4ADE80]">
          ✓ {pinToast}
        </div>
      )}

      {/* SUB-MODE 1: 5-SECOND BOSS REFLEX */}
      {subMode === 'reflex' && currentItem && (
        <motion.div
          key={currentItem.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl bg-[#141B30] border-2 border-[#050812] shadow-[5px_5px_0px_#050812] p-5 sm:p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                className="rounded-lg px-2.5 py-1 text-xs font-black text-slate-950"
                style={{ backgroundColor: currentItem.scenarioAccent }}
              >
                {currentItem.scenarioIcon} {currentItem.scenarioTitle}
              </span>
              <span className="font-mono-num text-xs font-black text-slate-400">
                Tình huống {(reflexIdx % pool.length) + 1} / {pool.length}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setBlindMode((v) => !v)}
                className={`rounded-xl px-3 py-1.5 text-xs font-black cursor-pointer inline-flex items-center gap-1.5 border ${
                  blindMode
                    ? 'bg-[#FF5757]/15 text-[#FF5757] border-[#FF5757]/50'
                    : 'bg-[#1D2847] text-slate-200 border-slate-700'
                }`}
              >
                {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {blindMode ? 'Đang ẩn chữ (Ép tai nghe)' : 'Đang hiện chữ'}
              </button>
              <button
                type="button"
                onClick={() => handleNextReflex(true)}
                className="btn-arcade rounded-xl bg-[#1E2949] text-slate-200 px-3 py-1.5 text-xs font-black cursor-pointer inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Câu ngẫu nhiên
              </button>
            </div>
          </div>

          {/* Boss Audio Stage */}
          <div className="rounded-2xl bg-[#0B1022] border-2 border-slate-800 p-5 text-center space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-[#192342] px-3.5 py-1 text-xs font-black text-[#FACC15]">
              <span>👔 Sếp vừa nói:</span>
              {countdown !== null && (
                <span
                  className={`font-mono-num inline-flex items-center gap-1 px-2 py-0.5 rounded-full ${
                    countdown === 0
                      ? 'bg-[#FF5757] text-white'
                      : countdown <= 2
                        ? 'bg-[#FB923C] text-slate-950 animate-pulse'
                        : 'bg-[#4ADE80] text-slate-950'
                  }`}
                >
                  <Clock className="w-3 h-3" />
                  {countdown > 0 ? `Bật miệng ngay: ${countdown}s` : 'Hết 5s!'}
                </span>
              )}
            </div>

            {!blindMode || revealed ? (
              <div className="space-y-1">
                <div className="font-hanzi text-2xl sm:text-3xl font-black text-white">
                  {currentItem.bossHanzi}
                </div>
                <div className="text-sm font-bold text-[#38BDF8]">{currentItem.bossPinyin}</div>
                <div className="text-sm font-semibold text-slate-300">{currentItem.bossVi}</div>
              </div>
            ) : (
              <div className="py-4 space-y-1">
                <div className="text-lg font-black text-slate-300">
                  🎧 Nghe câu sếp nói rồi bật miệng trả lời trong 5 giây!
                </div>
                <div className="text-xs text-slate-500">
                  (Không nhìn chữ để luyện phản xạ tai thật — bí quá bấm “Xem chữ & Đáp án mẫu”)
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={handlePlayBossAndStartTimer}
                className="btn-arcade rounded-xl bg-gradient-to-r from-[#FACC15] to-[#FB923C] text-slate-950 px-5 py-3 text-sm font-black cursor-pointer inline-flex items-center gap-2"
              >
                <Volume2 className="w-4 h-4" />
                Nghe Sếp Nói ({speed}x) + Đếm 5s
              </button>

              {isSpeechRecognitionSupported() && (
                <button
                  type="button"
                  onClick={handleStartMicReflex}
                  disabled={micActive}
                  className={`btn-arcade rounded-xl px-5 py-3 text-sm font-black cursor-pointer inline-flex items-center gap-2 ${
                    micActive
                      ? 'bg-[#FF5757] text-white animate-pulse'
                      : 'bg-[#4ADE80] text-slate-950'
                  }`}
                >
                  <Mic className="w-4 h-4" />
                  {micActive ? 'Đang nghe bro nói...' : 'Bật Mic Trả Lời Sếp'}
                </button>
              )}

              <button
                type="button"
                onClick={() => setRevealed((v) => !v)}
                className="btn-arcade rounded-xl bg-[#202B4D] text-slate-200 px-4 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4 text-[#38BDF8]" />
                {revealed ? 'Ẩn gợi ý' : 'Xem chữ & Đáp án mẫu'}
              </button>
            </div>

            {micFeedback && (
              <div
                className={`rounded-xl p-3 text-xs font-bold border text-left max-w-xl mx-auto ${
                  micFeedback.error
                    ? 'bg-amber-500/15 border-amber-500/50 text-amber-200'
                    : micFeedback.passed
                      ? 'bg-[#4ADE80]/15 border-[#4ADE80]/50 text-[#4ADE80]'
                      : 'bg-[#FF5757]/15 border-[#FF5757]/50 text-[#FCA5A5]'
                }`}
              >
                {micFeedback.error ? (
                  micFeedback.error
                ) : (
                  <div>
                    🎤 Máy nghe bro nói: <strong className="font-hanzi text-sm text-white">“{micFeedback.transcript}”</strong> —{' '}
                    {micFeedback.passed ? '🎉 Bật phản xạ chuẩn bài!' : '💪 Chưa trúng từ khóa chính, nghe câu mẫu bên dưới nhé!'}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Model Replies & Tip */}
          {revealed && (
            <div className="space-y-3">
              <div className="text-xs font-black uppercase tracking-wider text-[#4ADE80]">
                💬 Câu phản xạ trả lời sếp cực mượt (bấm loa nghe & nhại lại):
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {currentItem.replies.map((rep, idx) => (
                  <div
                    key={idx}
                    className="rounded-xl bg-[#0F172E] border border-slate-700 p-3.5 flex items-start justify-between gap-3"
                  >
                    <div className="space-y-0.5">
                      <div className="font-hanzi text-lg font-black text-[#FACC15]">{rep.hanzi}</div>
                      <div className="text-xs font-bold text-[#38BDF8]">{rep.pinyin}</div>
                      <div className="text-xs text-slate-300 font-semibold">{rep.vi}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => speakChinese(rep.hanzi, speed)}
                      className="rounded-xl p-2 bg-[#1D2A4E] hover:bg-[#293B6B] text-[#4ADE80] cursor-pointer shrink-0"
                      title="Nghe câu trả lời mẫu"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-xl bg-[#1D2542] border border-slate-700 px-3.5 py-2.5 text-xs text-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Sparkles className="w-3.5 h-3.5 text-[#FACC15] inline mr-1.5" />
                  <strong className="text-[#FACC15]">Mẹo bắt key:</strong> {currentItem.tip}
                </div>
                {onPinForgottenWord && (
                  <button
                    type="button"
                    onClick={() => {
                      onPinForgottenWord(
                        {
                          hanzi: currentItem.bossHanzi,
                          pinyin: currentItem.bossPinyin,
                          vi: `[Sếp nói] ${currentItem.bossVi}`,
                        },
                        'boss_reflex'
                      );
                      flashPinToast('Đã ghim câu này vào khung Từ hay quên!');
                    }}
                    className="rounded-lg bg-[#FF5757]/15 hover:bg-[#FF5757] text-[#FF5757] hover:text-white border border-[#FF5757]/40 px-2.5 py-1 text-[11px] font-black cursor-pointer inline-flex items-center gap-1 transition"
                  >
                    <Pin className="w-3 h-3" /> Ghim câu hay quên
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Self-grade & Next */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 pt-2 border-t border-slate-800">
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => handleSelfGrade(true)}
                className="btn-arcade rounded-xl bg-[#4ADE80] text-slate-950 px-4 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-4 h-4" /> ✓ Bật nói trôi chảy
              </button>
              <button
                type="button"
                onClick={() => handleSelfGrade(false)}
                className="btn-arcade rounded-xl bg-[#FF5757]/20 text-[#FCA5A5] border border-[#FF5757]/50 px-4 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
              >
                <XCircle className="w-4 h-4" /> ✗ Bị khựng (Ghim ôn lại)
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleNextReflex(false)}
              className="btn-arcade rounded-xl bg-[#38BDF8] text-slate-950 px-5 py-2 text-xs font-black cursor-pointer inline-flex items-center gap-1.5"
            >
              Câu tiếp theo <SkipForward className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}

      {/* SUB-MODE 2: PHRASEBOOK + SHADOWING */}
      {subMode === 'phrases' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {pool.map((item) => {
            const isShadow = shadowingId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl bg-[#131B33] border-2 p-4 space-y-3 transition ${
                  isShadow ? 'border-[#FACC15]' : 'border-slate-800'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span
                      className="text-[10px] font-black px-2 py-0.5 rounded text-slate-950 inline-block mb-1.5"
                      style={{ backgroundColor: item.scenarioAccent }}
                    >
                      {item.scenarioIcon} {item.scenarioTitle}
                    </span>
                    <div className="font-hanzi text-lg font-black text-white">{item.bossHanzi}</div>
                    <div className="text-xs font-bold text-[#38BDF8]">{item.bossPinyin}</div>
                    <div className="text-xs text-slate-300 font-semibold mt-0.5">{item.bossVi}</div>
                  </div>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => speakChinese(item.bossHanzi, speed)}
                      className="rounded-lg p-2 bg-[#1D2A4E] hover:bg-[#293B6B] text-[#38BDF8] cursor-pointer"
                      title="Nghe câu sếp nói"
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => runShadowing(item)}
                      className={`rounded-lg px-2 py-1 text-[10px] font-black cursor-pointer transition ${
                        isShadow ? 'bg-[#FACC15] text-slate-950 animate-pulse' : 'bg-[#253159] text-[#FACC15]'
                      }`}
                      title="Nghe chuẩn → dừng 3s nhại theo → nghe tốc độ nhanh 1.18x"
                    >
                      🦜 Nhại
                    </button>
                  </div>
                </div>

                {isShadow && (
                  <div className="rounded-lg bg-[#FACC15]/15 border border-[#FACC15]/50 px-3 py-1.5 text-xs font-black text-[#FACC15]">
                    {shadowPhase === 'listen' && '👂 Nghe sếp nói nhịp chuẩn...'}
                    {shadowPhase === 'repeat' && '🗣️ NHẠI LẠI NGAY BẰNG MIỆNG (3 giây)...'}
                    {shadowPhase === 'fast' && '⚡ Nghe lại tốc độ sếp nói nhanh (1.18x)!'}
                  </div>
                )}

                <div className="rounded-xl bg-[#0B1022] border border-slate-800 p-2.5 space-y-1.5">
                  <div className="text-[10px] font-black uppercase text-[#4ADE80]">Phản xạ đáp lại:</div>
                  {item.replies.map((rep, idx) => (
                    <div key={idx} className="flex items-center justify-between gap-2 text-xs">
                      <div>
                        <span className="font-hanzi font-black text-[#FACC15] mr-1.5">{rep.hanzi}</span>
                        <span className="text-slate-400">({rep.vi})</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => speakChinese(rep.hanzi, speed)}
                        className="rounded p-1 bg-[#16203D] text-[#4ADE80] cursor-pointer shrink-0"
                      >
                        <Volume2 className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* SUB-MODE 3: BLIND LISTENING LOOP */}
      {subMode === 'loop' && loopItem && (
        <div className="rounded-2xl bg-[#131B33] border-2 border-[#050812] shadow-[5px_5px_0px_#050812] p-6 text-center space-y-5 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#4ADE80]/15 border border-[#4ADE80]/40 px-3.5 py-1 text-xs font-black text-[#4ADE80]">
            <Headphones className="w-4 h-4" />
            Tắm Nghe Rảnh Tay — Câu {(loopIdx % pool.length) + 1} / {pool.length}
          </div>

          <div className="rounded-2xl bg-[#0A0F20] border border-slate-800 p-6 min-h-[170px] flex flex-col items-center justify-center space-y-2">
            {loopStage === 'idle' && (
              <div className="text-sm text-slate-300 font-semibold">
                Bấm <strong>Bắt đầu Tắm Nghe</strong> — App tự đọc tiếng Trung → dừng 2.4s cho não bro tự bật nghĩa → hiện/đọc nghĩa Việt rồi tự chuyển câu!
              </div>
            )}
            {loopStage === 'chinese' && (
              <div className="space-y-1">
                <div className="text-2xl">👂</div>
                <div className="text-base font-black text-[#FACC15]">Đang phát tiếng Trung (Ẩn chữ — Ép tai nghe)...</div>
              </div>
            )}
            {loopStage === 'think' && (
              <div className="space-y-1">
                <div className="text-2xl animate-pulse">🧠</div>
                <div className="text-base font-black text-[#38BDF8]">2 giây tự dịch trong đầu & nghĩ câu trả lời...</div>
              </div>
            )}
            {loopStage === 'meaning' && (
              <div className="space-y-1.5">
                <div className="font-hanzi text-2xl font-black text-white">{loopItem.bossHanzi}</div>
                <div className="text-xs font-bold text-[#38BDF8]">{loopItem.bossPinyin}</div>
                <div className="text-sm font-black text-[#4ADE80]">{loopItem.bossVi}</div>
                <div className="text-xs text-[#FACC15] pt-1">
                  💬 Đáp nhanh: <span className="font-hanzi font-black">{loopItem.replies[0]?.hanzi}</span> ({loopItem.replies[0]?.vi})
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {!loopRunning ? (
              <button
                type="button"
                onClick={startLoop}
                className="btn-arcade rounded-xl bg-[#4ADE80] text-slate-950 px-6 py-3 text-sm font-black cursor-pointer inline-flex items-center gap-2"
              >
                <Play className="w-4 h-4" /> Bắt đầu Tắm Nghe
              </button>
            ) : (
              <button
                type="button"
                onClick={stopLoop}
                className="btn-arcade rounded-xl bg-[#FF5757] text-white px-6 py-3 text-sm font-black cursor-pointer inline-flex items-center gap-2"
              >
                <Square className="w-4 h-4" /> Dừng lại
              </button>
            )}

            <button
              type="button"
              onClick={() => setSpeakViInLoop((v) => !v)}
              className={`rounded-xl px-4 py-3 text-xs font-black cursor-pointer border ${
                speakViInLoop
                  ? 'bg-[#1D2A4E] text-[#38BDF8] border-[#38BDF8]/50'
                  : 'bg-[#111830] text-slate-400 border-slate-700'
              }`}
            >
              {speakViInLoop ? '🔊 Có đọc nghĩa tiếng Việt' : '🔇 Chỉ hiện nghĩa Việt'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
