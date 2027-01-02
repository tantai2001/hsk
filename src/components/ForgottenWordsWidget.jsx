import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  Volume2,
  Check,
  X,
  Plus,
  Search,
  Trash2,
  ChevronUp,
  ChevronDown,
  Sparkles,
} from 'lucide-react';
import { speakChinese } from '../utils/speech';
import { searchVocab500 } from '../utils/forgottenWordsStore';

export default function ForgottenWordsWidget({
  words = [],
  onAddWord,
  onRemoveWord,
  onClearAll,
  onPracticeForgotten,
}) {
  const [open, setOpen] = useState(false);
  const [showAddBox, setShowAddBox] = useState(false);
  const [addQuery, setAddQuery] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [toastMsg, setToastMsg] = useState('');
  const [confirmClear, setConfirmClear] = useState(false);

  const flashToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? '' : curr));
    }, 2200);
  };

  const addCandidates = useMemo(() => searchVocab500(addQuery, 8), [addQuery]);

  const filteredWords = useMemo(() => {
    const q = filterQuery.trim().toLowerCase();
    if (!q) return words;
    return words.filter(
      (w) =>
        w.hanzi.toLowerCase().includes(q) ||
        (w.pinyin || '').toLowerCase().includes(q) ||
        (w.vi || '').toLowerCase().includes(q)
    );
  }, [words, filterQuery]);

  const handleMarkRemembered = (w) => {
    onRemoveWord?.(w.hanzi);
    flashToast(`Đã nhớ "${w.hanzi}" — xóa gọn!`);
  };

  const handleAddCandidate = (w) => {
    onAddWord?.(w, 'manual');
    setAddQuery('');
    flashToast(`Đã ghim "${w.hanzi}" vào sổ hay quên`);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-2 max-w-[calc(100vw-2rem)]">
      {/* Micro toast feedback */}
      <AnimatePresence>
        {toastMsg && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.95 }}
            className="rounded-xl bg-[#4ADE80] text-slate-950 px-3 py-1.5 text-xs font-black border-2 border-[#050812] shadow-lg"
          >
            ✓ {toastMsg}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Expanded Floating Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.18 }}
            className="w-[360px] sm:w-[390px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#0D1326] border-2 border-[#FACC15]/70 shadow-[0_16px_45px_rgba(0,0,0,0.65)] overflow-hidden flex flex-col max-h-[75vh]"
          >
            {/* Header */}
            <div className="px-4 py-3 bg-gradient-to-r from-[#17203B] to-[#111830] border-b border-slate-700/80 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-[#FF5757]/20 border border-[#FF5757]/60 text-[#FF5757] flex items-center justify-center shrink-0">
                  <Brain className="w-4 h-4" />
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-black text-white leading-tight truncate">
                    Từ Hay Quên ({words.length})
                  </div>
                  <div className="text-[10px] text-slate-400 font-semibold">
                    Học thuộc rồi bấm “Nhớ rồi” là xóa ngay
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setShowAddBox((v) => !v)}
                  className={`rounded-lg px-2 py-1.5 text-[11px] font-black cursor-pointer inline-flex items-center gap-1 border transition ${
                    showAddBox
                      ? 'bg-[#FACC15] text-slate-950 border-[#FACC15]'
                      : 'bg-[#1B2647] text-slate-200 border-slate-700 hover:border-[#FACC15]'
                  }`}
                  title="Thêm từ khó thủ công"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Ghim từ
                </button>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="rounded-lg p-1.5 bg-[#1B2647] text-slate-300 hover:text-white cursor-pointer"
                  title="Thu gọn"
                >
                  <ChevronDown className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Manual Add Box */}
            <AnimatePresence>
              {showAddBox && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="border-b border-slate-800 bg-[#0A0F20] px-3.5 py-2.5 space-y-2 overflow-hidden"
                >
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={addQuery}
                      onChange={(e) => setAddQuery(e.target.value)}
                      placeholder="Gõ chữ Hán, pinyin hoặc nghĩa Việt để ghim..."
                      className="w-full rounded-xl bg-[#141D38] border border-slate-700 pl-8 pr-3 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#FACC15]"
                    />
                  </div>
                  {addQuery.trim() && (
                    <div className="max-h-36 overflow-y-auto space-y-1">
                      {addCandidates.length === 0 ? (
                        <div className="text-[11px] text-slate-500 px-1 py-1">
                          Không thấy từ khớp trong 500 từ HSK 1.
                        </div>
                      ) : (
                        addCandidates.map((w) => {
                          const exists = words.some((x) => x.hanzi === w.hanzi);
                          return (
                            <button
                              key={`${w.stt}-${w.hanzi}`}
                              type="button"
                              onClick={() => handleAddCandidate(w)}
                              className="w-full rounded-lg bg-[#16203D] hover:bg-[#1E2C52] px-2.5 py-1.5 text-left flex items-center justify-between gap-2 cursor-pointer transition"
                            >
                              <div className="min-w-0 truncate">
                                <span className="font-hanzi text-sm font-black text-[#FACC15] mr-1.5">{w.hanzi}</span>
                                <span className="text-[11px] text-sky-300 font-semibold mr-1.5">{w.pinyin}</span>
                                <span className="text-[11px] text-slate-300">{w.vi}</span>
                              </div>
                              <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#FACC15]/20 text-[#FACC15] shrink-0">
                                {exists ? '+1 lần' : '+ Ghim'}
                              </span>
                            </button>
                          );
                        })
                      )}
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Filter bar when list has > 4 items */}
            {words.length > 4 && (
              <div className="px-3.5 pt-2.5">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={filterQuery}
                    onChange={(e) => setFilterQuery(e.target.value)}
                    placeholder="Lọc nhanh trong sổ từ hay quên..."
                    className="w-full rounded-xl bg-[#131B33] border border-slate-800 pl-8 pr-7 py-1.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-[#38BDF8]"
                  />
                  {filterQuery && (
                    <button
                      type="button"
                      onClick={() => setFilterQuery('')}
                      className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Word List */}
            <div className="p-3.5 overflow-y-auto space-y-2 flex-1 min-h-[120px]">
              {filteredWords.length === 0 ? (
                <div className="rounded-xl bg-[#121A31] border border-dashed border-slate-700 p-5 text-center space-y-1.5">
                  <div className="text-2xl">🎉</div>
                  <div className="text-xs font-black text-white">
                    {words.length === 0 ? 'Sổ từ hay quên đang trống trơn!' : 'Không có từ nào khớp bộ lọc.'}
                  </div>
                  <div className="text-[11px] text-slate-400 leading-relaxed">
                    Làm sai câu nào từ sẽ tự chui vào đây, hoặc bro bấm <strong>+ Ghim từ</strong> ở trên để lưu từ khó nhớ nhé!
                  </div>
                </div>
              ) : (
                filteredWords.map((w) => (
                  <div
                    key={w.hanzi}
                    className="rounded-xl bg-[#141D38] border border-slate-700/80 hover:border-slate-500 px-3 py-2.5 flex items-center justify-between gap-2.5 transition"
                  >
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-hanzi text-lg font-black text-[#FACC15] leading-none">
                          {w.hanzi}
                        </span>
                        {w.pinyin && (
                          <span className="text-xs font-bold text-[#38BDF8]">{w.pinyin}</span>
                        )}
                        {(w.missCount || 1) > 1 && (
                          <span className="font-mono-num text-[10px] font-black px-1.5 py-0.5 rounded bg-[#FF5757]/20 text-[#FF5757]">
                            Quên {w.missCount}×
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-200 font-semibold mt-0.5 leading-snug">
                        {w.vi || 'Chưa có nghĩa'}
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => speakChinese(w.hanzi, 0.85)}
                        className="rounded-lg p-1.5 bg-[#1D2A4E] hover:bg-[#263869] text-[#38BDF8] cursor-pointer transition"
                        title="Nghe phát âm"
                      >
                        <Volume2 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleMarkRemembered(w)}
                        className="rounded-lg px-2 py-1.5 bg-[#4ADE80]/15 hover:bg-[#4ADE80] text-[#4ADE80] hover:text-slate-950 border border-[#4ADE80]/40 text-[11px] font-black cursor-pointer inline-flex items-center gap-1 transition"
                        title="Nhớ rồi, xóa khỏi danh sách!"
                      >
                        <Check className="w-3.5 h-3.5" />
                        Nhớ rồi
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Actions */}
            {words.length > 0 && (
              <div className="px-3.5 py-2.5 bg-[#0A0F20] border-t border-slate-800 flex items-center justify-between gap-2">
                {onPracticeForgotten && (
                  <button
                    type="button"
                    onClick={() => {
                      onPracticeForgotten();
                      setOpen(false);
                    }}
                    className="rounded-xl bg-[#FACC15] hover:bg-[#fde047] text-slate-950 px-3 py-1.5 text-[11px] font-black cursor-pointer inline-flex items-center gap-1.5 transition"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Xào đề ưu tiên từ này
                  </button>
                )}

                {!confirmClear ? (
                  <button
                    type="button"
                    onClick={() => setConfirmClear(true)}
                    className="rounded-xl bg-[#1A223B] hover:bg-[#FF5757]/20 text-slate-400 hover:text-[#FF5757] px-2.5 py-1.5 text-[11px] font-bold cursor-pointer inline-flex items-center gap-1 transition ml-auto"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Xóa hết
                  </button>
                ) : (
                  <div className="flex items-center gap-1.5 ml-auto">
                    <button
                      type="button"
                      onClick={() => {
                        onClearAll?.();
                        setConfirmClear(false);
                        flashToast('Đã dọn sạch sổ từ hay quên!');
                      }}
                      className="rounded-lg bg-[#FF5757] text-white px-2.5 py-1 text-[11px] font-black cursor-pointer"
                    >
                      Xác nhận xóa
                    </button>
                    <button
                      type="button"
                      onClick={() => setConfirmClear(false)}
                      className="rounded-lg bg-slate-700 text-slate-200 px-2 py-1 text-[11px] font-bold cursor-pointer"
                    >
                      Hủy
                    </button>
                  </div>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Pill */}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className={`rounded-2xl px-4 py-2.5 border-2 border-[#050812] shadow-[4px_4px_0px_#050812] cursor-pointer inline-flex items-center gap-2.5 font-black text-xs transition hover:scale-[1.02] active:scale-[0.98] ${
          open
            ? 'bg-[#FACC15] text-slate-950'
            : words.length > 0
              ? 'bg-[#17203B] text-white border-[#FF5757]/80'
              : 'bg-[#17203B] text-slate-200 border-slate-700'
        }`}
      >
        <Brain className={`w-4 h-4 ${open ? 'text-slate-950' : words.length > 0 ? 'text-[#FF5757]' : 'text-[#FACC15]'}`} />
        <span>Từ hay quên</span>
        <span
          className={`font-mono-num text-[11px] font-black px-2 py-0.5 rounded-full ${
            open
              ? 'bg-slate-950 text-[#FACC15]'
              : words.length > 0
                ? 'bg-[#FF5757] text-white'
                : 'bg-slate-800 text-slate-400'
          }`}
        >
          {words.length}
        </span>
        {open ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronUp className="w-3.5 h-3.5" />}
      </button>
    </div>
  );
}
