// Chinese (zh-CN) Speech Synthesis (TTS) & Speech Recognition (STT)

export function speakChinese(text, rate = 0.95) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'zh-CN';
  utter.rate = rate;

  const voices = window.speechSynthesis.getVoices();
  const zhVoice =
    voices.find((v) => v.lang.toLowerCase().includes('zh-cn')) ||
    voices.find((v) => v.lang.toLowerCase().startsWith('zh'));
  if (zhVoice) utter.voice = zhVoice;

  window.speechSynthesis.speak(utter);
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
