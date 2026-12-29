import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  Zap,
  RotateCcw,
  Volume2,
  VolumeX,
  SkipForward,
  Sparkles,
  Film,
  X,
} from 'lucide-react';
import clipsManifest from 'virtual:clips-manifest';
import { playKiTransformSound, stopKiSound } from '../utils/kiSound';

/**
 * Draw jagged anime Ki lightning bolt on Canvas 2D
 */
function drawLightningBolt(ctx, x1, y1, x2, y2, color, segments = 7, spread = 24) {
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  for (let i = 1; i < segments; i++) {
    const t = i / segments;
    const nx = x1 + (x2 - x1) * t + (Math.random() - 0.5) * spread;
    const ny = y1 + (y2 - y1) * t + (Math.random() - 0.5) * spread;
    ctx.lineTo(nx, ny);
  }
  ctx.lineTo(x2, y2);

  // Colored outer glow
  ctx.strokeStyle = color;
  ctx.lineWidth = 4.5;
  ctx.shadowColor = color;
  ctx.shadowBlur = 18;
  ctx.stroke();

  // Bright white inner core
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.6;
  ctx.shadowBlur = 4;
  ctx.stroke();
  ctx.restore();
}

export default function TransformationCutscene({
  isOpen,
  fromForm,
  toForm,
  soundEnabled = true,
  onToggleSound,
  onClose,
}) {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);
  const startTimeRef = useRef(0);
  const confettiFiredRef = useRef(false);

  const baseUrl = import.meta.env.BASE_URL || '/';
  const customClipEntry = toForm ? clipsManifest?.[toForm.id] || null : null;
  const customClip = customClipEntry
    ? { url: `${baseUrl}clips/${customClipEntry.file}`, kind: customClipEntry.kind }
    : null;

  // 'custom_clip' | 'charge' | 'burst' | 'reveal'
  const [phase, setPhase] = useState('charge');
  const [displayPower, setDisplayPower] = useState(fromForm?.powerBase || 18000);
  const [replayNonce, setReplayNonce] = useState(0);

  const isUltraEgo = toForm?.id === 'ultra_ego';

  const handleClose = useCallback(() => {
    stopKiSound();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    onClose?.();
  }, [onClose]);

  const handleReplay = useCallback(() => {
    confettiFiredRef.current = false;
    setReplayNonce((n) => n + 1);
  }, []);

  // ESC key closes cutscene cleanly
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') handleClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, handleClose]);

  // Initialize cutscene playback & Web Audio synth immediately on open or replay
  useEffect(() => {
    if (!isOpen || !toForm) return;

    confettiFiredRef.current = false;
    setDisplayPower(fromForm?.powerBase || 18000);

    if (customClip) {
      setPhase('custom_clip');
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
        colors: [toForm.color, toForm.auraGlow, '#FFFFFF'],
      });
      return () => stopKiSound();
    }

    startTimeRef.current = performance.now();
    setPhase('charge');
    if (soundEnabled) {
      playKiTransformSound(toForm.id);
    }

    return () => {
      stopKiSound();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, toForm?.id, replayNonce]);

  // Sync mute button dynamically if user mutes mid-cutscene
  useEffect(() => {
    if (!soundEnabled) {
      stopKiSound();
    }
  }, [soundEnabled]);

  // 60fps HTML5 Canvas Anime Ki Power-Up Engine (runs continuously without resetting across phase changes)
  useEffect(() => {
    if (!isOpen || !toForm || customClip) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ensure valid start timestamp before first animation frame
    if (!startTimeRef.current) {
      startTimeRef.current = performance.now();
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    const onResize = () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    // Seed rising Ki particles
    const particles = Array.from({ length: 110 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 1.4,
      vy: -(2.5 + Math.random() * 8),
      size: 1.5 + Math.random() * 4,
      alpha: 0.35 + Math.random() * 0.65,
      isBright: Math.random() > 0.72,
    }));

    // Seed anime impact speed-lines
    const speedLines = Array.from({ length: 56 }, (_, i) => ({
      angle: (i / 56) * Math.PI * 2 + Math.random() * 0.08,
      innerR: 110 + Math.random() * 90,
      length: 180 + Math.random() * 340,
      width: 1 + Math.random() * 2.5,
    }));

    const startP = fromForm?.powerBase || 18000;
    const targetP = toForm.powerBase || 150000;
    const primaryColor = toForm.color || '#FACC15';
    const auraColor = toForm.auraGlow || '#2563EB';
    let lastPhase = 'charge';

    const render = (now) => {
      const elapsed = prefersReducedMotion ? 2400 : Math.max(0, now - startTimeRef.current);
      const cx = w / 2;
      const cy = h / 2 - 20;

      // Phase state transitions
      let currentPhase = 'charge';
      if (elapsed >= 2250) currentPhase = 'reveal';
      else if (elapsed >= 1600) currentPhase = 'burst';

      if (currentPhase !== lastPhase) {
        lastPhase = currentPhase;
        setPhase(currentPhase);
        if (currentPhase === 'burst' && !confettiFiredRef.current) {
          confettiFiredRef.current = true;
          confetti({
            particleCount: 75,
            angle: 60,
            spread: 65,
            origin: { x: 0.1, y: 0.65 },
            colors: [primaryColor, auraColor, '#FFFFFF'],
          });
          confetti({
            particleCount: 75,
            angle: 120,
            spread: 65,
            origin: { x: 0.9, y: 0.65 },
            colors: [primaryColor, auraColor, '#FFFFFF'],
          });
        }
      }

      // Update live spinning power counter
      if (elapsed < 1650) {
        const progress = Math.min(1, elapsed / 1600);
        const eased = progress * progress * (3 - 2 * progress);
        const jitter = Math.floor(Math.random() * 1800);
        setDisplayPower(Math.min(targetP, Math.floor(startP + (targetP - startP) * eased + jitter)));
      } else if (elapsed < 2450) {
        setDisplayPower(targetP);
      }

      // Clear with slight trail persistence for kinetic anime feel
      ctx.fillStyle = currentPhase === 'burst' ? 'rgba(7, 11, 25, 0.35)' : 'rgba(7, 11, 25, 0.55)';
      ctx.fillRect(0, 0, w, h);

      // 1. Central Ki Energy Pillar & Radial Halo
      const chargeT = Math.min(1, elapsed / 1600);
      const haloRadius =
        currentPhase === 'charge'
          ? 160 + chargeT * 240 + Math.sin(elapsed * 0.03) * 20
          : currentPhase === 'burst'
            ? 440 + (elapsed - 1600) * 0.8
            : 270 + Math.sin(elapsed * 0.006) * 18;

      const radGrad = ctx.createRadialGradient(cx, cy, 20, cx, cy, haloRadius);
      radGrad.addColorStop(0, `${primaryColor}AA`);
      radGrad.addColorStop(0.42, `${auraColor}66`);
      radGrad.addColorStop(1, 'rgba(7, 11, 25, 0)');
      ctx.fillStyle = radGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, haloRadius, 0, Math.PI * 2);
      ctx.fill();

      // Vertical Ki Pillar Beam during charge
      if (currentPhase === 'charge' || currentPhase === 'burst') {
        const beamW = currentPhase === 'charge' ? 110 + chargeT * 190 : 380;
        const beamGrad = ctx.createLinearGradient(cx - beamW / 2, 0, cx + beamW / 2, 0);
        beamGrad.addColorStop(0, 'transparent');
        beamGrad.addColorStop(0.3, `${auraColor}44`);
        beamGrad.addColorStop(0.5, `${primaryColor}99`);
        beamGrad.addColorStop(0.7, `${auraColor}44`);
        beamGrad.addColorStop(1, 'transparent');
        ctx.fillStyle = beamGrad;
        ctx.fillRect(cx - beamW / 2, 0, beamW, h);
      }

      // 2. Rising Ki Flame Particles & Energy Streaks
      const speedMult = currentPhase === 'charge' ? 1 + chargeT * 3.4 : currentPhase === 'burst' ? 4.2 : 1.1;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy * speedMult;
        if (p.y < -40) {
          p.y = h + 20;
          p.x =
            currentPhase === 'charge'
              ? cx + (Math.random() - 0.5) * Math.min(w, 460)
              : Math.random() * w;
        }
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.isBright ? '#FFFFFF' : Math.random() > 0.5 ? primaryColor : auraColor;
        ctx.shadowColor = primaryColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.ellipse(p.x, p.y, p.size * 0.65, p.size * (1.8 + speedMult * 1.4), 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // 3. Procedural Anime Ki Lightning Arcs
      const boltChance = currentPhase === 'charge' ? 0.35 + chargeT * 0.45 : currentPhase === 'burst' ? 0.8 : 0.14;
      if (Math.random() < boltChance) {
        const boltCount = currentPhase === 'burst' ? 4 : currentPhase === 'charge' ? 2 : 1;
        for (let b = 0; b < boltCount; b++) {
          const angle = Math.random() * Math.PI * 2;
          const rStart = 70 + Math.random() * 55;
          const rEnd = 200 + Math.random() * 190;
          drawLightningBolt(
            ctx,
            cx + Math.cos(angle) * rStart,
            cy + Math.sin(angle) * rStart,
            cx + Math.cos(angle + (Math.random() - 0.5) * 0.5) * rEnd,
            cy + Math.sin(angle + (Math.random() - 0.5) * 0.5) * rEnd,
            isUltraEgo ? '#E879F9' : primaryColor,
            7,
            28
          );
        }
      }

      // 4. Anime Speed Lines & Expanding Shockwave Rings during Charge Peak & Burst
      if (elapsed > 950 && elapsed < 2450) {
        ctx.save();
        const lineAlpha =
          currentPhase === 'burst'
            ? 0.65
            : Math.min(0.45, ((elapsed - 950) / 650) * 0.45);
        ctx.strokeStyle = primaryColor;
        ctx.globalAlpha = lineAlpha;
        for (const sl of speedLines) {
          const jitterR = sl.innerR + Math.sin(elapsed * 0.05 + sl.angle * 5) * 28;
          ctx.lineWidth = sl.width;
          ctx.beginPath();
          ctx.moveTo(cx + Math.cos(sl.angle) * jitterR, cy + Math.sin(sl.angle) * jitterR);
          ctx.lineTo(
            cx + Math.cos(sl.angle) * (jitterR + sl.length),
            cy + Math.sin(sl.angle) * (jitterR + sl.length)
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      if (currentPhase === 'burst') {
        const burstProgress = Math.min(1, (elapsed - 1600) / 650);
        [0, 0.18].forEach((offset) => {
          const t = Math.max(0, Math.min(1, (burstProgress - offset) / (1 - offset)));
          if (t <= 0) return;
          const r = 60 + t * Math.max(w, h) * 0.72;
          ctx.save();
          ctx.strokeStyle = offset === 0 ? '#FFFFFF' : primaryColor;
          ctx.lineWidth = Math.max(1, (1 - t) * 22);
          ctx.globalAlpha = (1 - t) * 0.92;
          ctx.shadowColor = primaryColor;
          ctx.shadowBlur = 24;
          ctx.beginPath();
          ctx.arc(cx, cy, r, 0, Math.PI * 2);
          ctx.stroke();
          ctx.restore();
        });
      }

      rafRef.current = requestAnimationFrame(render);
    };

    rafRef.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', onResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, toForm?.id, fromForm?.id, Boolean(customClip), isUltraEgo, replayNonce]);

  if (!isOpen || !toForm) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[80] flex items-center justify-center bg-[#050814]/95 overflow-hidden select-none"
        role="dialog"
        aria-modal="true"
        aria-label={`Biến hình Vegeta ${toForm.title}`}
      >
        {/* Fullscreen 60fps Ki Canvas (active when no custom clip override) */}
        {!customClip && (
          <canvas
            ref={canvasRef}
            className="pointer-events-none absolute inset-0 w-full h-full"
          />
        )}

        {/* Blinding White-Colored Flash Peak at Burst Moment */}
        <AnimatePresence>
          {phase === 'burst' && (
            <motion.div
              key={`flash-${replayNonce}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.95, 0.45, 0] }}
              transition={{ duration: 0.65, times: [0, 0.25, 0.55, 1] }}
              className="pointer-events-none absolute inset-0 z-30"
              style={{
                background: `radial-gradient(circle, #FFFFFF 0%, ${toForm.color} 60%, ${toForm.auraGlow} 100%)`,
              }}
            />
          )}
        </AnimatePresence>

        {/* Top Bar Controls (Sound Toggle + Skip/Close) */}
        <div className="absolute top-4 right-4 z-40 flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleSound}
            className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#0F172E]/90 border border-slate-700 text-slate-200 px-3 py-2 text-xs font-black cursor-pointer hover:bg-[#16203D]"
            title={soundEnabled ? 'Tắt tiếng gồng Ki' : 'Bật tiếng gồng Ki'}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#FACC15]" />
            ) : (
              <VolumeX className="w-4 h-4 text-slate-400" />
            )}
            {soundEnabled ? 'Âm thanh: BẬT' : 'Âm thanh: TẮT'}
          </button>

          {phase === 'charge' ? (
            <button
              type="button"
              onClick={() => {
                startTimeRef.current = performance.now() - 2300;
                setPhase('reveal');
                setDisplayPower(toForm.powerBase);
                stopKiSound();
              }}
              className="btn-arcade inline-flex items-center gap-1.5 rounded-xl bg-[#16203D]/90 text-slate-200 px-3.5 py-2 text-xs font-black cursor-pointer"
            >
              <SkipForward className="w-4 h-4" />
              Bỏ qua
            </button>
          ) : (
            <button
              type="button"
              onClick={handleClose}
              className="btn-arcade rounded-xl bg-[#16203D]/90 text-slate-200 p-2 cursor-pointer hover:text-white"
              aria-label="Đóng cutscene"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* CENTER STAGE */}
        <div className="relative z-20 w-full max-w-2xl px-5 flex flex-col items-center text-center">
          {/* CUSTOM USER CLIP MODE (when public/clips/<formId>.mp4 or .gif is present) */}
          {phase === 'custom_clip' && customClip && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full space-y-5 flex flex-col items-center"
            >
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-black border"
                style={{
                  backgroundColor: `${toForm.color}22`,
                  borderColor: toForm.color,
                  color: toForm.color,
                }}
              >
                <Film className="w-3.5 h-3.5" />
                CLIP ANIME BIẾN HÌNH • {toForm.badge}
              </span>

              <div
                className="relative w-full max-w-xl aspect-video rounded-3xl overflow-hidden border-2 bg-black"
                style={{
                  borderColor: toForm.color,
                  boxShadow: `0 0 50px ${toForm.auraGlow}77`,
                }}
              >
                {customClip.kind === 'video' ? (
                  <video
                    src={customClip.url}
                    autoPlay
                    playsInline
                    loop
                    muted={!soundEnabled}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src={customClip.url}
                    alt={`Biến hình ${toForm.title}`}
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <h2
                className="text-3xl sm:text-4xl font-black tracking-tight uppercase"
                style={{ color: toForm.color, textShadow: `0 0 24px ${toForm.auraGlow}` }}
              >
                {toForm.title}
              </h2>
              <p className="text-sm text-slate-200 max-w-lg">“{toForm.transformQuote}”</p>

              <button
                type="button"
                onClick={handleClose}
                className="btn-arcade rounded-2xl px-7 py-3.5 text-sm font-black text-slate-950 cursor-pointer inline-flex items-center gap-2"
                style={{ backgroundColor: toForm.color }}
              >
                <Zap className="w-4 h-4" />
                Tiếp tục chiến đấu!
              </button>
            </motion.div>
          )}

          {/* BUILT-IN 60FPS ANIME CUTSCENE: CHARGE -> BURST -> REVEAL */}
          {phase !== 'custom_clip' && (
            <>
              {/* Live Scouter Power Level HUD */}
              <motion.div
                animate={
                  phase === 'charge'
                    ? { scale: [1, 1.06, 0.98, 1.08, 1] }
                    : { scale: 1 }
                }
                transition={{ repeat: phase === 'charge' ? Infinity : 0, duration: 0.28 }}
                className="mb-5 inline-flex items-center gap-2.5 rounded-full bg-black/75 border-2 px-4 py-1.5 font-mono-num text-xs sm:text-sm font-black tracking-wider"
                style={{
                  borderColor: phase === 'charge' ? '#EF4444' : toForm.color,
                  color: phase === 'charge' ? '#FCA5A5' : toForm.color,
                  boxShadow: `0 0 20px ${phase === 'charge' ? '#EF444466' : `${toForm.auraGlow}66`}`,
                }}
              >
                <Zap className="w-4 h-4" />
                <span>
                  {phase === 'charge'
                    ? `GỒNG KI • POWER LEVEL: ${displayPower.toLocaleString('en-US')}`
                    : `POWER LEVEL: ${toForm.powerBase.toLocaleString('en-US')}+`}
                </span>
              </motion.div>

              {/* Center Vegeta Portrait Frame with Camera Shake on Charge & Hero Pop on Reveal */}
              <motion.div
                key={`portrait-${phase === 'reveal' ? 'new' : 'old'}-${replayNonce}`}
                initial={
                  phase === 'reveal'
                    ? { scale: 1.55, opacity: 0, filter: 'brightness(2.8)' }
                    : { scale: 0.92, opacity: 0.9 }
                }
                animate={
                  phase === 'charge'
                    ? {
                        x: [0, -7, 8, -9, 6, -5, 7, 0],
                        y: [0, 5, -6, 4, -7, 6, -4, 0],
                        scale: [1, 1.04, 1.08, 1.12],
                        filter: ['brightness(1)', 'brightness(1.35)', 'brightness(1.8)'],
                      }
                    : phase === 'burst'
                      ? { scale: 1.25, filter: 'brightness(3)' }
                      : { scale: 1, opacity: 1, filter: 'brightness(1.06)' }
                }
                transition={
                  phase === 'charge'
                    ? { repeat: Infinity, duration: 0.35 }
                    : { type: 'spring', stiffness: 220, damping: 18 }
                }
                className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-3xl overflow-hidden border-[3px] bg-[#070B19]"
                style={{
                  borderColor: toForm.color,
                  boxShadow: `0 0 65px ${toForm.auraGlow}BB, 0 0 24px ${toForm.color}99`,
                }}
              >
                <img
                  src={`${baseUrl}${phase === 'reveal' ? toForm.image : (fromForm?.image || 'vegeta-base.jpg')}`}
                  alt={phase === 'reveal' ? toForm.title : (fromForm?.title || 'Vegeta')}
                  className="w-full h-full object-cover object-top"
                  draggable={false}
                />

                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    boxShadow: `inset 0 0 38px ${toForm.auraGlow}88`,
                  }}
                />
              </motion.div>

              {/* Charge Callout vs Reveal Title & Actions */}
              {phase === 'charge' || phase === 'burst' ? (
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ repeat: Infinity, duration: 0.45 }}
                  className="mt-6 space-y-1.5"
                >
                  <div
                    className="text-xl sm:text-2xl font-black uppercase tracking-widest italic"
                    style={{ color: toForm.color, textShadow: `0 0 20px ${toForm.auraGlow}` }}
                  >
                    {isUltraEgo
                      ? 'HAAAA!! THỨC TỈNH SỨC MẠNH THẦN HỦY DIỆT...'
                      : 'HAAAA!! ĐANG GỒNG KI PHÁ VỠ GIỚI HẠN...'}
                  </div>
                  <div className="text-xs font-mono-num font-bold text-slate-400">
                    {fromForm?.shortLabel || 'Base'} ➔ {toForm.badge} ({toForm.minWords} từ HSK 1)
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.12, type: 'spring', stiffness: 260, damping: 22 }}
                  className="mt-6 space-y-4"
                >
                  <div className="space-y-1">
                    <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-widest text-slate-300">
                      <Sparkles className="w-4 h-4" style={{ color: toForm.color }} />
                      ĐÃ ĐỘT PHÁ CẢNH GIỚI MỚI
                    </div>
                    <h2
                      className="text-3xl sm:text-4xl font-black uppercase italic tracking-tight"
                      style={{
                        color: toForm.color,
                        textShadow: `0 0 28px ${toForm.auraGlow}`,
                      }}
                    >
                      {toForm.title}
                    </h2>
                  </div>

                  <p className="text-sm sm:text-base font-semibold text-slate-200 max-w-lg mx-auto leading-relaxed">
                    “{toForm.transformQuote}”
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={handleReplay}
                      className="btn-arcade rounded-xl bg-[#16203D] hover:bg-[#1E2B52] text-slate-100 px-5 py-3 text-xs font-black cursor-pointer inline-flex items-center gap-2"
                    >
                      <RotateCcw className="w-4 h-4" />
                      Gồng Ki lại!
                    </button>

                    <button
                      type="button"
                      onClick={handleClose}
                      className="btn-arcade rounded-xl px-7 py-3 text-sm font-black text-slate-950 cursor-pointer inline-flex items-center gap-2"
                      style={{ backgroundColor: toForm.color }}
                    >
                      <Zap className="w-4 h-4" />
                      Tiếp tục chiến đấu!
                    </button>
                  </div>
                </motion.div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
