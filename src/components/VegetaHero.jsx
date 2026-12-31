import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Zap,
  Shield,
  Settings2,
  Flame,
  Lock,
  Unlock,
  X,
  AlertTriangle,
  Sparkles,
  Volume2,
  VolumeX,
  Film,
  Headphones,
} from 'lucide-react';
import {
  SAIYAN_RANKS,
  getSaiyanRank,
  SRS_OVERDUE_LOCK_THRESHOLD,
} from '../utils/trainingEngine';
import TransformationCutscene from './TransformationCutscene';

/**
 * Interactive 3D Parallax Vegeta Showcase Card supporting all 6 Evolution Forms
 * (Base -> SSJ -> SSG -> SSB -> SSBE -> Ultra Ego)
 */
function Vegeta3DShowcase({ activeForm, isLockedPreview, isTransforming }) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [14, -14]), {
    stiffness: 260,
    damping: 22,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-16, 16]), {
    stiffness: 260,
    damping: 22,
  });
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [15, 85]), {
    stiffness: 220,
    damping: 24,
  });
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [15, 85]), {
    stiffness: 220,
    damping: 24,
  });

  const auraColor = activeForm.auraGlow || '#2563EB';
  const imgSrc = `${import.meta.env.BASE_URL}${activeForm.image}`;

  const handleMouseMove = (e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      className="relative w-44 h-44 sm:w-52 sm:h-52 shrink-0 select-none"
      style={{ perspective: 900 }}
    >
      {/* Pulsing Ki Aura Halo behind Vegeta */}
      <div
        className="pointer-events-none absolute -inset-3 rounded-3xl blur-2xl animate-ki-pulse"
        style={{
          background: `radial-gradient(circle, ${auraColor}66 0%, ${activeForm.color}22 55%, transparent 78%)`,
        }}
      />

      {/* Rising Ki Sparks (positioned away from bottom badges) */}
      <span
        className="pointer-events-none absolute bottom-10 left-3 z-20 w-1.5 h-1.5 rounded-full animate-ki-float"
        style={{ backgroundColor: activeForm.color, animationDelay: '0s' }}
      />
      <span
        className="pointer-events-none absolute bottom-12 right-3 z-20 w-2 h-2 rounded-full animate-ki-float"
        style={{ backgroundColor: auraColor, animationDelay: '0.85s' }}
      />
      <span
        className="pointer-events-none absolute bottom-10 left-1/2 z-20 w-1.5 h-1.5 rounded-full animate-ki-float"
        style={{ backgroundColor: '#FFFFFF', animationDelay: '1.6s' }}
      />

      {/* Interactive 3D Tilt Frame */}
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
          borderColor: `${activeForm.color}88`,
          boxShadow: `0 18px 40px rgba(0,0,0,0.85), 0 0 28px ${auraColor}44`,
        }}
        animate={isTransforming ? { scale: [1, 1.09, 1] } : undefined}
        whileHover={{ scale: 1.04 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="relative z-10 w-full h-full rounded-2xl overflow-hidden border-2 bg-[#070B19] cursor-pointer"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeForm.id}
            src={imgSrc}
            alt={`Vegeta 3D — ${activeForm.title}`}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1.02 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.28 }}
            className="w-full h-full object-cover object-top"
            style={{
              filter: isLockedPreview
                ? 'brightness(0.18) contrast(1.4) saturate(0.4) blur(1px)'
                : 'contrast(1.06) saturate(1.08)',
            }}
            draggable={false}
          />
        </AnimatePresence>

        {/* Transformation Flash Burst */}
        <AnimatePresence>
          {isTransforming && (
            <motion.div
              initial={{ opacity: 0.95 }}
              animate={{ opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="pointer-events-none absolute inset-0 z-30"
              style={{ backgroundColor: activeForm.color }}
            />
          )}
        </AnimatePresence>

        {/* Locked Silhouette Overlay when peeking future forms */}
        {isLockedPreview && (
          <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center p-3 text-center bg-black/35">
            <div
              className="rounded-xl p-2 border mb-1.5"
              style={{
                backgroundColor: `${activeForm.color}22`,
                borderColor: `${activeForm.color}88`,
                color: activeForm.color,
              }}
            >
              <Lock className="w-5 h-5" />
            </div>
            <div className="text-[11px] font-black text-white uppercase tracking-wide">
              {activeForm.badge}
            </div>
            <div className="text-[10px] font-bold text-slate-300 mt-0.5">
              Mở ở {activeForm.minWords} từ
            </div>
          </div>
        )}

        {/* Soft bottom vignette so it blends cleanly */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070B19]/80 via-transparent to-transparent" />

        {/* Dynamic mouse-tracking holographic glare */}
        <motion.div
          className="pointer-events-none absolute inset-0 opacity-35 mix-blend-screen"
          style={{
            background: useTransform(
              [glareX, glareY],
              ([x, y]) =>
                `radial-gradient(circle at ${x}% ${y}%, ${activeForm.color}88 0%, ${auraColor}30 35%, transparent 70%)`
            ),
          }}
        />

        {/* Subtle Scouter HUD corner brackets */}
        <div
          className="pointer-events-none absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 rounded-tl-sm"
          style={{ borderColor: `${activeForm.color}CC` }}
        />
        <div
          className="pointer-events-none absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 rounded-tr-sm"
          style={{ borderColor: `${activeForm.color}CC` }}
        />
        <div className="pointer-events-none absolute bottom-2 inset-x-2 flex items-center justify-between text-[10px] font-mono-num font-black tracking-wider">
          <span
            className="px-1.5 py-0.5 rounded bg-black/75 border"
            style={{ color: activeForm.color, borderColor: `${activeForm.color}55` }}
          >
            {activeForm.badge}
          </span>
          <span className="px-1.5 py-0.5 rounded bg-black/75 text-[#34D399] border border-[#34D399]/40">
            3D
          </span>
        </div>
      </motion.div>
    </div>
  );
}

export default function VegetaHero({
  masteredCount,
  overdueCount,
  settings,
  onUpdateSettings,
  onOpenQuickSRS,
  quote,
  onQuoteChange,
}) {
  const [showSettings, setShowSettings] = useState(false);
  const rank = getSaiyanRank(masteredCount);
  const [selectedFormIdx, setSelectedFormIdx] = useState(rank.rankIndex);
  const [isTransforming, setIsTransforming] = useState(false);
  const [cutsceneState, setCutsceneState] = useState(null); // { fromForm, toForm }
  const prevRankIdxRef = useRef(rank.rankIndex);

  const launchCutsceneForIdx = (targetIdx) => {
    const safeTarget = Math.max(1, Math.min(SAIYAN_RANKS.length - 1, targetIdx));
    const fromForm = SAIYAN_RANKS[safeTarget - 1] || SAIYAN_RANKS[0];
    const toForm = SAIYAN_RANKS[safeTarget];
    setShowSettings(false);
    setCutsceneState({ fromForm, toForm });
  };

  // Trigger full-screen transformation cutscene + hero flash whenever user unlocks a higher Vegeta form
  useEffect(() => {
    if (rank.rankIndex > prevRankIdxRef.current) {
      const prevForm = SAIYAN_RANKS[prevRankIdxRef.current] || SAIYAN_RANKS[0];
      setSelectedFormIdx(rank.rankIndex);
      setIsTransforming(true);
      setCutsceneState({ fromForm: prevForm, toForm: rank });
      onQuoteChange?.(rank.transformQuote);
      confetti({
        particleCount: 85,
        spread: 85,
        origin: { y: 0.45 },
        colors: [rank.color, rank.auraGlow, '#FFFFFF'],
      });
      const t = setTimeout(() => setIsTransforming(false), 750);
      prevRankIdxRef.current = rank.rankIndex;
      return () => clearTimeout(t);
    }
    prevRankIdxRef.current = rank.rankIndex;
  }, [rank.rankIndex, rank.color, rank.auraGlow, rank, onQuoteChange]);

  const displayedForm = SAIYAN_RANKS[selectedFormIdx] || rank;
  const isLockedPreview = selectedFormIdx > rank.rankIndex;

  const pct = Math.min(100, Math.round((masteredCount / 500) * 100));
  const isGravityLocked = overdueCount >= SRS_OVERDUE_LOCK_THRESHOLD;

  return (
    <motion.section
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 260, damping: 24 }}
      className="relative overflow-hidden rounded-3xl card-saiyan p-5 sm:p-6"
    >
      {/* Subtle Gravity Chamber Grid + Scouter Scanline */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #38BDF8 1px, transparent 1px), linear-gradient(to bottom, #38BDF8 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div className="pointer-events-none absolute inset-x-0 h-20 bg-gradient-to-b from-transparent via-[#38BDF8]/10 to-transparent animate-scouter-scan" />

      <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
        {/* Left: Title, Vegeta Speech Bubble, Power Level Bar, 6-Tier Evolution Bar */}
        <div className="flex-1 w-full space-y-4">
          <div className="flex flex-wrap items-center gap-2.5">
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-black tracking-wide border"
              style={{
                backgroundColor: `${rank.color}20`,
                borderColor: `${rank.color}66`,
                color: rank.color,
              }}
            >
              <Zap className="w-3.5 h-3.5" />
              {rank.badge} • {rank.title}
            </span>

            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#10B981]/15 border border-[#10B981]/40 text-[#34D399] px-3 py-1 font-mono-num text-xs font-extrabold">
              POWER LEVEL: {rank.powerLevel.toLocaleString('en-US')}
            </span>

            {isGravityLocked && (
              <motion.button
                type="button"
                onClick={onOpenQuickSRS}
                animate={{ scale: [1, 1.04, 1] }}
                transition={{ repeat: Infinity, duration: 1.8 }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#EF4444]/20 border border-[#EF4444]/60 text-[#FCA5A5] px-3 py-1 text-xs font-black cursor-pointer hover:bg-[#EF4444]/30"
              >
                <AlertTriangle className="w-3.5 h-3.5 text-[#EF4444]" />
                Trọng lực 100G: {overdueCount} từ cần ôn gấp!
              </motion.button>
            )}
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Phòng Trọng Lực HSK 1 — Tiến Hóa Tới Ultra Ego
            </h1>
            <p className="mt-1.5 text-sm text-slate-300 max-w-2xl leading-relaxed flex items-start gap-2">
              <Flame className="w-4 h-4 text-[#FACC15] shrink-0 mt-0.5" />
              <span>“{quote}”</span>
            </p>
          </div>

          {/* Animated Scouter Power Bar (X / 500 Words) */}
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="text-slate-300">
                Tiến độ 500 từ HSK 1:{' '}
                <strong className="font-mono-num text-[#FACC15] text-sm">{masteredCount} / 500</strong> từ đã thuộc
              </span>
              {rank.nextRank ? (
                <span className="text-xs font-extrabold" style={{ color: rank.nextRank.color }}>
                  Còn {rank.wordsToNext} từ → Biến hình {rank.nextRank.shortLabel}!
                </span>
              ) : (
                <span className="text-xs font-black text-[#C084FC]">
                  MAX LEVEL — ULTRA EGO ĐÃ THỨC TỈNH!
                </span>
              )}
            </div>

            <div className="relative h-3.5 w-full rounded-full bg-[#070B19] border border-slate-700/80 overflow-hidden p-0.5">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${Math.max(2, pct)}%` }}
                transition={{ type: 'spring', stiffness: 120, damping: 20 }}
                className="h-full rounded-full relative"
                style={{
                  background: `linear-gradient(90deg, #2563EB 0%, ${rank.color} 65%, #C084FC 100%)`,
                  boxShadow: `0 0 14px ${rank.auraGlow}`,
                }}
              />
              {/* Evolution ticks at 100, 200, 300, 400 */}
              {[20, 40, 60, 80].map((mark) => (
                <div
                  key={mark}
                  className="absolute top-0 bottom-0 w-0.5 bg-white/30"
                  style={{ left: `${mark}%` }}
                  title={`Mốc biến hình (${mark * 5} từ)`}
                />
              ))}
            </div>

            {/* 6-Form Interactive Evolution Selector */}
            <div className="pt-1.5 flex flex-wrap items-center gap-1.5">
              {SAIYAN_RANKS.map((form, idx) => {
                const unlocked = idx <= rank.rankIndex;
                const isSelected = idx === selectedFormIdx;
                return (
                  <button
                    key={form.id}
                    type="button"
                    onClick={() => setSelectedFormIdx(idx)}
                    className={`rounded-lg px-2.5 py-1 text-[11px] font-black transition cursor-pointer inline-flex items-center gap-1 border ${
                      isSelected
                        ? 'text-slate-950 shadow-sm'
                        : unlocked
                          ? 'bg-[#0B132B] text-slate-200 border-slate-700 hover:border-slate-500'
                          : 'bg-[#070B19]/80 text-slate-500 border-slate-800/80 hover:text-slate-300'
                    }`}
                    style={
                      isSelected
                        ? { backgroundColor: form.color, borderColor: form.color }
                        : undefined
                    }
                    title={
                      unlocked
                        ? `Đã mở khóa: ${form.title}`
                        : `Khóa — Đạt ${form.minWords} từ để mở khóa ${form.title}`
                    }
                  >
                    {!unlocked && <Lock className="w-3 h-3 opacity-75" />}
                    <span>{form.shortLabel}</span>
                    <span className="font-mono-num text-[9px] opacity-75">
                      {form.minWords === 0 ? '0' : form.minWords}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-400 pt-0.5">
              <span>Đề HSK 1 Thật mở ở: 100 từ (Đề 1) • 250 từ (Đề 2) • 400 từ (Đề 3)</span>
              <span className="inline-flex items-center gap-1 text-slate-300 font-bold">
                <Shield className="w-3.5 h-3.5 text-[#FACC15]" />
                {settings.strictMode === 'steel' ? 'Chế độ Thép (100%)' : 'Chế độ Thường (80%)'}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Interactive 3D Vegeta Card + Settings/SRS Controls */}
        <div className="flex flex-col sm:flex-row lg:flex-row items-center gap-4">
          <Vegeta3DShowcase
            activeForm={displayedForm}
            isLockedPreview={isLockedPreview}
            isTransforming={isTransforming}
          />

          <div className="flex sm:flex-col gap-2">
            <button
              type="button"
              onClick={() => launchCutsceneForIdx(selectedFormIdx > 0 ? selectedFormIdx : 1)}
              className="btn-arcade inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#A855F7] to-[#2563EB] hover:brightness-110 text-white px-3.5 py-2.5 text-xs font-black cursor-pointer"
              title="Xem cảnh Vegeta gồng Ki biến hình toàn màn hình"
            >
              <Zap className="w-4 h-4 text-[#FACC15]" />
              Gồng Ki ({selectedFormIdx > 0 ? SAIYAN_RANKS[selectedFormIdx].shortLabel : 'SSJ'})
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateSettings({ ...settings, noAudioMode: !settings.noAudioMode })
              }
              className={`btn-arcade inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-black cursor-pointer ${
                settings.noAudioMode
                  ? 'bg-[#FACC15] text-slate-950 ring-2 ring-[#FACC15]/50'
                  : 'bg-[#16203D] hover:bg-[#1E2B52] text-slate-200'
              }`}
              title="Bật khi quên tai nghe: thay bài Nghe bằng đọc Pinyin và tắt tiếng hiệu ứng"
            >
              {settings.noAudioMode ? (
                <VolumeX className="w-4 h-4" />
              ) : (
                <Headphones className="w-4 h-4 text-[#38BDF8]" />
              )}
              {settings.noAudioMode ? 'Không tai nghe: BẬT' : 'Không tai nghe'}
            </button>

            <button
              type="button"
              onClick={() => setShowSettings(true)}
              className="btn-arcade inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#16203D] hover:bg-[#1E2B52] text-slate-100 px-3.5 py-2.5 text-xs font-black cursor-pointer"
            >
              <Settings2 className="w-4 h-4 text-[#FACC15]" />
              Cài đặt
            </button>

            <button
              type="button"
              onClick={onOpenQuickSRS}
              className={`btn-arcade inline-flex items-center justify-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-black cursor-pointer ${
                overdueCount > 0
                  ? 'bg-[#FACC15] text-slate-950'
                  : 'bg-[#16203D] text-slate-200 hover:bg-[#1E2B52]'
              }`}
            >
              <Sparkles className="w-4 h-4" />
              Ôn SRS ({overdueCount})
            </button>
          </div>
        </div>
      </div>

      {/* Settings Modal */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 backdrop-blur-sm p-4"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-2xl card-saiyan p-6 space-y-5"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-black text-white flex items-center gap-2">
                  <Settings2 className="w-5 h-5 text-[#FACC15]" />
                  Thiết Lập Phòng Trọng Lực
                </h2>
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Strictness Toggle */}
              <div className="space-y-2.5">
                <div className="text-xs font-extrabold text-slate-300">
                  Độ gắt bài Kiểm Tra Qua Màn (Mastery Gate)
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, strictMode: 'steel' })}
                    className={`btn-arcade rounded-xl p-3 text-left cursor-pointer ${
                      settings.strictMode === 'steel'
                        ? 'bg-[#FACC15] text-slate-950'
                        : 'bg-[#0B132B] text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-black flex items-center gap-1.5">
                      <Shield className="w-4 h-4" />
                      Chế độ Thép (100%)
                    </div>
                    <div
                      className={`text-[11px] mt-1 ${
                        settings.strictMode === 'steel' ? 'text-slate-900 font-bold' : 'text-slate-400'
                      }`}
                    >
                      Sai từ nào bắt sửa & test lại ngay cho tới khi đúng 100%.
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => onUpdateSettings({ ...settings, strictMode: 'normal' })}
                    className={`btn-arcade rounded-xl p-3 text-left cursor-pointer ${
                      settings.strictMode === 'normal'
                        ? 'bg-[#38BDF8] text-slate-950'
                        : 'bg-[#0B132B] text-slate-300'
                    }`}
                  >
                    <div className="text-xs font-black">Chế độ Thường (80%)</div>
                    <div
                      className={`text-[11px] mt-1 ${
                        settings.strictMode === 'normal' ? 'text-slate-900 font-bold' : 'text-slate-400'
                      }`}
                    >
                      Đạt từ 80% là qua chặng, từ sai tự động đưa vào sổ SRS.
                    </div>
                  </button>
                </div>
              </div>

              {/* Official Exam Lock Toggle */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-slate-300">
                  Khóa Đề HSK 1 Thật theo mốc từ (100 / 250 / 400 từ)
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateSettings({ ...settings, enforceExamLock: !settings.enforceExamLock })
                  }
                  className={`w-full btn-arcade rounded-xl px-4 py-3 flex items-center justify-between text-xs font-black cursor-pointer ${
                    settings.enforceExamLock
                      ? 'bg-[#10B981]/20 text-[#34D399] border-[#10B981]/50'
                      : 'bg-[#0B132B] text-slate-300'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {settings.enforceExamLock ? (
                      <Lock className="w-4 h-4" />
                    ) : (
                      <Unlock className="w-4 h-4 text-amber-400" />
                    )}
                    {settings.enforceExamLock
                      ? 'Đang BẬT: Ép đủ từ mới mở khóa Đề Thật'
                      : 'Đang TẮT: Cho phép xem trước mọi Đề Thật'}
                  </span>
                  <span className="font-mono-num">
                    {settings.enforceExamLock ? 'ON' : 'OFF'}
                  </span>
                </button>
              </div>

              {/* Cutscene Sound & Transformation Theater Preview */}
              <div className="space-y-2.5 pt-2 border-t border-slate-800">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-extrabold text-slate-300 flex items-center gap-1.5">
                    <Film className="w-4 h-4 text-[#C084FC]" />
                    Phòng Chiếu Biến Hình (Test Cutscene)
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateSettings({ ...settings, soundEnabled: !(settings.soundEnabled !== false) })
                    }
                    className="inline-flex items-center gap-1 rounded-lg bg-[#0B132B] border border-slate-700 px-2.5 py-1 text-[11px] font-black text-slate-200 cursor-pointer hover:border-slate-500"
                  >
                    {settings.soundEnabled !== false ? (
                      <Volume2 className="w-3.5 h-3.5 text-[#FACC15]" />
                    ) : (
                      <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                    )}
                    {settings.soundEnabled !== false ? 'Tiếng Ki: BẬT' : 'Tiếng Ki: TẮT'}
                  </button>
                </div>

                <div className="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
                  {SAIYAN_RANKS.slice(1).map((form, i) => (
                    <button
                      key={form.id}
                      type="button"
                      onClick={() => launchCutsceneForIdx(i + 1)}
                      className="btn-arcade rounded-lg py-2 px-1.5 text-[11px] font-black text-slate-950 cursor-pointer text-center"
                      style={{ backgroundColor: form.color }}
                    >
                      {form.shortLabel}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Đã tích hợp sẵn âm thanh gồng Ki Dragon Ball thật (5 file MP3 cho SSJ → Ultra Ego). Muốn thay bằng clip video thật, thả{' '}
                  <code className="text-slate-200">ssj.mp4</code> … <code className="text-slate-200">ultra_ego.mp4</code> (hoặc{' '}
                  <code className="text-slate-200">.gif</code>) vào <code className="text-slate-200">public/clips/</code> là web tự nhận!
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Fullscreen Anime Ki Power-Up Cutscene Overlay (Built-in 60fps Canvas OR Auto-Detected MP4/GIF) */}
      <TransformationCutscene
        isOpen={Boolean(cutsceneState)}
        fromForm={cutsceneState?.fromForm}
        toForm={cutsceneState?.toForm}
        soundEnabled={settings.soundEnabled !== false && !settings.noAudioMode}
        onToggleSound={() =>
          onUpdateSettings({ ...settings, soundEnabled: !(settings.soundEnabled !== false) })
        }
        onClose={() => setCutsceneState(null)}
      />
    </motion.section>
  );
}
