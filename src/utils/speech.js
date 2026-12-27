// Chinese (zh-CN) Speech Synthesis (TTS) & Speech Recognition (STT)

function getChineseVoice() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  return (
    voices.find((v) => v.lang.toLowerCase().includes('zh-cn')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh')) ||
    null
  );
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
}

export function speakChinese(text, rate = 0.95) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = rate;
  const zhVoice = getChineseVoice();
  if (zhVoice) utter.voice = zhVoice;
  window.speechSynthesis.speak(utter);
}

/**
 * Speak a sequence of dialogue lines (男 / 女 / 问) with natural speaker pitch distinction.
 */
export function speakChineseSequence(lines, rate = 0.92, onEnd) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  if (!Array.isArray(lines) || lines.length === 0) return;

  const zhVoice = getChineseVoice();
  lines.forEach((line, idx) => {
    const text = typeof line === 'string' ? line : line.text;
    const speaker = typeof line === 'string' ? '' : line.speaker;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'zh-CN';
    utter.rate = rate;
    if (speaker === '男') utter.pitch = 0.85;
    else if (speaker === '女') utter.pitch = 1.15;
    else utter.pitch = 1.0;
    if (zhVoice) utter.voice = zhVoice;
    if (idx === lines.length - 1 && onEnd) {
      utter.onend = onEnd;
      utter.onerror = onEnd;
    }
    window.speechSynthesis.speak(utter);
  });
}

export function isSpeechRecognitionSupported() {
  if (typeof window === 'undefined') return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function listenChineseOnce({ onResult, onError, onEnd }) {
  const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SpeechRec) {
    onError?.('Trình duyệt này chưa hỗ trợ nhận diện giọng nói. Bro hãy dùng Chrome hoặc Cốc Cốc trên PC nhé!');
    return null;
  }
  const rec = new SpeechRec();
  rec.lang = 'zh-CN';
  rec.interimResults = false;
  rec.maxAlternatives = 3;

  rec.onresult = (event) => {
    const results = Array.from(event.results[0] || []).map((r) => r.transcript);
    onResult?.(results[0] || '', results);
  };
  rec.onerror = (e) => onError?.(e.error || 'Lỗi micro');
  rec.onend = () => onEnd?.();

  rec.start();
  return rec;
}
