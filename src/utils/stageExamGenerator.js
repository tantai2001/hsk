import vocab500 from '../data/vocab500.json';

// Emoji map for concrete words in vocab500 to power Part 1 (Listening & Reading T/F)
const WORD_EMOJI = {
  爱: '❤️', 爸爸: '👨', 白: '⬜', 班: '🏫', 帮: '🤝', 包子: '🥟', 杯子: '🥤', 北京: '🏯',
  本子: '📓', 病: '🤒', 菜: '🥗', 茶: '🍵', 唱歌: '🎤', 车: '🚗', 车票: '🎫', 车站: '🚌',
  吃饭: '🍚', 穿: '👕', 床: '🛏️', 打电话: '📞', 打球: '🏀', 大学: '🎓', 地图: '🗺️',
  弟弟: '👦', 电脑: '💻', 电视: '📺', 电影: '🎬', 电影院: '🍿', 东西: '📦', 读书: '📖',
  饿: '🤤', 儿子: '🧒', 饭店: '🍽️', 房间: '🛋️', 房子: '🏠', 飞机: '✈️', 风: '💨',
  干净: '✨', 高兴: '😄', 哥哥: '🧑', 歌: '🎵', 工人: '👷', 贵: '💰', 孩子: '👶',
  汉语: '🇨🇳', 喝: '🥤', 花: '🌸', 回家: '🏡', 火车: '🚂', 机场: '🛫', 鸡蛋: '🥚',
  姐姐: '👩', 考试: '📝', 渴: '💧', 课本: '📘', 老人: '👴', 老师: '👩‍🏫', 累: '😫',
  冷: '🥶', 妈妈: '👩', 买: '🛍️', 妹妹: '👧', 门: '🚪', 门票: '🎟️', 米饭: '🍚',
  面包: '🍞', 面条儿: '🍜', 男朋友: '💑', 牛奶: '🥛', 女儿: '👧', 朋友: '👯', 漂亮: '✨',
  跑: '🏃', 汽车: '🚙', 钱: '💵', 钱包: '👛', 球: '⚽', 热: '🥵', 肉: '🥩',
  山: '⛰️', 商场: '🏬', 商店: '🏪', 上课: '🧑‍🎓', 手机: '📱', 书: '📚', 书包: '🎒',
  书店: '📖', 树: '🌳', 水: '💧', 水果: '🍎', 睡觉: '😴', 太阳: '☀️', 天气: '⛅',
  图书馆: '🏛️', 晚饭: '🍲', 晚上: '🌙', 洗手间: '🚻', 下雨: '🌧️', 小孩儿: '🧒',
  写: '✍️', 新年: '🧧', 休息: '🛋️', 学生: '🎒', 学校: '🏫', 爷爷: '👴', 衣服: '👔',
  医生: '🩺', 医院: '🏥', 右边: '➡️', 雨: '🌧️', 早饭: '🥐', 早上: '🌅', 中国: '🇨🇳',
  桌子: '🪑', 走路: '🚶', 左边: '⬅️', 坐: '🪑',
};

// Reusable sentence templates keyed by vocab word so generated questions are always natural HSK1 Chinese
const SENTENCE_TEMPLATES = [
  { key: '爱', text: '我爸爸非常爱喝中国茶。', pinyin: 'Wǒ bàba fēicháng ài hē Zhōngguó chá.', vi: 'Bố tôi rất thích uống trà Trung Quốc.' },
  { key: '爱好', text: '弟弟的爱好是唱歌和打球。', pinyin: 'Dìdi de àihào shì chànggē hé dǎqiú.', vi: 'Sở thích của em trai là hát và chơi bóng.' },
  { key: '八', text: '我们每天早上八点去学校。', pinyin: 'Wǒmen měitiān zǎoshang bā diǎn qù xuéxiào.', vi: 'Mỗi sáng 8 giờ chúng tôi đi học.' },
  { key: '爸爸', text: '爸爸今天去北京工作了。', pinyin: 'Bàba jīntiān qù Běijīng gōngzuò le.', vi: 'Bố hôm nay đi Bắc Kinh làm việc rồi.' },
  { key: '白', text: '桌子上有一个白色的杯子。', pinyin: 'Zhuōzi shàng yǒu yígè báisè de bēizi.', vi: 'Trên bàn có một cái cốc màu trắng.' },
  { key: '白天', text: '他白天在大学读书，晚上休息。', pinyin: 'Tā báitiān zài dàxué dúshū, wǎnshàng xiūxi.', vi: 'Ban ngày anh ấy học ở đại học, buổi tối nghỉ ngơi.' },
  { key: '百', text: '这件新衣服一百块钱。', pinyin: 'Zhè jiàn xīn yīfu yìbǎi kuài qián.', vi: 'Bộ quần áo mới này 100 tệ.' },
  { key: '班', text: '我们班有二十个学生。', pinyin: 'Wǒmen bān yǒu èrshí gè xuésheng.', vi: 'Lớp chúng tôi có 20 học sinh.' },
  { key: '半', text: '现在是下午三点半。', pinyin: 'Xiànzài shì xiàwǔ sān diǎn bàn.', vi: 'Bây giờ là 3 giờ rưỡi chiều.' },
  { key: '半天', text: '我在车站等了半天，车还没来。', pinyin: 'Wǒ zài chēzhàn děng le bàntiān, chē hái méi lái.', vi: 'Tôi đợi ở trạm xe cả buổi mà xe vẫn chưa tới.' },
  { key: '帮忙', text: '谢谢你今天来我家帮忙。', pinyin: 'Xièxie nǐ jīntiān lái wǒ jiā bāngmáng.', vi: 'Cảm ơn bạn hôm nay đến nhà tôi giúp đỡ.' },
  { key: '包子', text: '早上我吃了两个热包子。', pinyin: 'Zǎoshang wǒ chī le liǎng gè rè bāozi.', vi: 'Buổi sáng tôi ăn hai cái bánh bao nóng.' },
  { key: '杯子', text: '这个漂亮的杯子是我买的。', pinyin: 'Zhège piàoliang de bēizi shì wǒ mǎi de.', vi: 'Cái cốc đẹp này là tôi mua.' },
  { key: '北边', text: '饭店在学校的北边。', pinyin: 'Fàndiàn zài xuéxiào de běibian.', vi: 'Nhà hàng ở phía bắc trường học.' },
  { key: '北京', text: '明年我想坐飞机去北京玩儿。', pinyin: 'Míngnián wǒ xiǎng zuò fēijī qù Běijīng wánr.', vi: 'Năm sau tôi muốn đi máy bay đến Bắc Kinh chơi.' },
  { key: '本子', text: '我买了两本新本子写汉字。', pinyin: 'Wǒ mǎi le liǎng běn xīn běnzi xiě Hànzì.', vi: 'Tôi đã mua hai quyển vở mới để viết chữ Hán.' },
  { key: '别', text: '太晚了，别看电视了，快睡觉吧。', pinyin: 'Tài wǎn le, bié kàn diànshì le, kuài shuìjiào ba.', vi: 'Muộn quá rồi, đừng xem tivi nữa, mau đi ngủ đi.' },
  { key: '别人', text: '不要随便拿别人的东西。', pinyin: 'Búyào suíbiàn ná biérén de dōngxi.', vi: 'Đừng tùy tiện lấy đồ của người khác.' },
  { key: '病', text: '弟弟生病了，今天不能去上课。', pinyin: 'Dìdi shēng bìng le, jīntiān bù néng qù shàngkè.', vi: 'Em trai bị ốm rồi, hôm nay không thể đi học.' },
  { key: '不客气', text: '不客气，这是我应该做的。', pinyin: 'Bú kèqi, zhè shì wǒ yīnggāi zuò de.', vi: 'Không có gì, đây là việc tôi nên làm.' },
  { key: '菜', text: '这家饭店的菜非常好吃。', pinyin: 'Zhè jiā fàndiàn de cài fēicháng hǎochī.', vi: 'Món ăn của nhà hàng này rất ngon.' },
  { key: '茶', text: '请坐，我给你倒一杯热茶。', pinyin: 'Qǐng zuò, wǒ gěi nǐ dào yì bēi rè chá.', vi: 'Mời ngồi, tôi rót cho bạn một ly trà nóng.' },
  { key: '常', text: '我常在图书馆看书。', pinyin: 'Wǒ cháng zài túshūguǎn kànshū.', vi: 'Tôi thường đọc sách ở thư viện.' },
  { key: '尝尝', text: '这个菜很香，你快尝尝吧！', pinyin: 'Zhège cài hěn xiāng, nǐ kuài chángchang ba!', vi: 'Món này thơm lắm, bạn mau nếm thử đi!' },
  { key: '唱歌', text: '妹妹很喜欢在房间里唱歌。', pinyin: 'Mèimei hěn xǐhuan zài fángjiān lǐ chànggē.', vi: 'Em gái rất thích hát trong phòng.' },
  { key: '车票', text: '我已经买好去北京的车票了。', pinyin: 'Wǒ yǐjīng mǎi hǎo qù Běijīng de chēpiào le.', vi: 'Tôi đã mua xong vé xe đi Bắc Kinh rồi.' },
  { key: '车站', text: '请问，从这里怎么去车站？', pinyin: 'Qǐngwèn, cóng zhèlǐ zěnme qù chēzhàn?', vi: 'Xin hỏi, từ đây đi đến trạm xe như thế nào?' },
  { key: '吃饭', text: '中午十二点我们一起去吃饭。', pinyin: 'Zhōngwǔ shí-èr diǎn wǒmen yìqǐ qù chīfàn.', vi: '12 giờ trưa chúng ta cùng đi ăn cơm.' },
  { key: '穿', text: '今天很冷，你要多穿一点儿衣服。', pinyin: 'Jīntiān hěn lěng, nǐ yào duō chuān yìdiǎnr yīfu.', vi: 'Hôm nay rất lạnh, bạn phải mặc thêm chút quần áo.' },
  { key: '床', text: '我的书包放在床上了。', pinyin: 'Wǒ de shūbāo fàng zài chuáng shàng le.', vi: 'Cặp sách của tôi đặt trên giường rồi.' },
  { key: '打车', text: '这里离医院很远，我们打车去吧。', pinyin: 'Zhèlǐ lí yīyuàn hěn yuǎn, wǒmen dǎchē qù ba.', vi: 'Đây cách bệnh viện rất xa, chúng ta bắt taxi đi nhé.' },
  { key: '打电话', text: '晚上我给妈妈打电话。', pinyin: 'Wǎnshàng wǒ gěi māma dǎ diànhuà.', vi: 'Buổi tối tôi gọi điện thoại cho mẹ.' },
  { key: '打开', text: '请打开课本，我们读课文。', pinyin: 'Qǐng dǎkāi kèběn, wǒmen dú kèwén.', vi: 'Mời mở sách giáo khoa ra, chúng ta đọc bài khóa.' },
  { key: '打球', text: '下午放学后我们去打球吧。', pinyin: 'Xiàwǔ fàngxué hòu wǒmen qù dǎqiú ba.', vi: 'Chiều tan học xong chúng ta đi chơi bóng nhé.' },
  { key: '大学', text: '哥哥在北京的一所大学学习。', pinyin: 'Gēge zài Běijīng de yì suǒ dàxué xuéxí.', vi: 'Anh trai học ở một trường đại học tại Bắc Kinh.' },
  { key: '地图', text: '我买了一张中国地图。', pinyin: 'Wǒ mǎi le yì zhāng Zhōngguó dìtú.', vi: 'Tôi đã mua một tấm bản đồ Trung Quốc.' },
  { key: '弟弟', text: '我弟弟今年八岁，是小学生。', pinyin: 'Wǒ dìdi jīnnián bā suì, shì xiǎoxuéshēng.', vi: 'Em trai tôi năm nay 8 tuổi, là học sinh tiểu học.' },
  { key: '电脑', text: '爸爸每天用电脑工作。', pinyin: 'Bàba měitiān yòng diànnǎo gōngzuò.', vi: 'Bố mỗi ngày dùng máy tính làm việc.' },
  { key: '电视', text: '爷爷喜欢在客厅看电视。', pinyin: 'Yéye xǐhuan zài kètīng kàn diànshì.', vi: 'Ông nội thích xem tivi ở phòng khách.' },
  { key: '电影院', text: '星期天我们去电影院看电影。', pinyin: 'Xīngqītiān wǒmen qù diànyǐngyuàn kàn diànyǐng.', vi: 'Chủ Nhật chúng tôi đi rạp chiếu phim xem phim.' },
  { key: '东边', text: '书店在商场的东边。', pinyin: 'Shūdiàn zài shāngchǎng de dōngbian.', vi: 'Hiệu sách ở phía đông trung tâm thương mại.' },
  { key: '东西', text: '车上有很多东西，我来帮你拿。', pinyin: 'Chē shàng yǒu hěn duō dōngxi, wǒ lái bāng nǐ ná.', vi: 'Trên xe có rất nhiều đồ, tôi ra giúp bạn cầm.' },
  { key: '读书', text: '妹妹每天晚上都认真读书。', pinyin: 'Mèimei měitiān wǎnshàng dōu rènzhēn dúshū.', vi: 'Em gái mỗi tối đều chăm chỉ đọc sách.' },
  { key: '对不起', text: '对不起，我今天来晚了。', pinyin: 'Duìbuqǐ, wǒ jīntiān lái wǎn le.', vi: 'Xin lỗi, hôm nay tôi đến muộn rồi.' },
  { key: '多少', text: '请问，这个杯子多少钱？', pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?', vi: 'Xin hỏi, cái cốc này bao nhiêu tiền?' },
  { key: '饿', text: '我非常饿，我想马上去吃饭。', pinyin: 'Wǒ fēicháng è, wǒ xiǎng mǎshàng qù chīfàn.', vi: 'Tôi đói lắm rồi, tôi muốn đi ăn cơm ngay.' },
  { key: '儿子', text: '她儿子今年五岁，很聪明。', pinyin: 'Tā érzi jīnnián wǔ suì, hěn cōngming.', vi: 'Con trai cô ấy năm nay 5 tuổi, rất thông minh.' },
  { key: '饭店', text: '前面那家饭店很有名。', pinyin: 'Qiánmiàn nà jiā fàndiàn hěn yǒumíng.', vi: 'Nhà hàng phía trước kia rất nổi tiếng.' },
];

// Deterministic PRNG so each exam has consistent questions per seed
function seededPick(arr, seed) {
  let s = seed;
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function buildStagePracticeExam({
  id,
  code,
  title,
  subtitle,
  level,
  milestoneWords,
  stageStart,
  stageEnd,
  accent,
  seed,
}) {
  const startIdx = (stageStart - 1) * 10;
  const endIdx = stageEnd * 10;
  const stageWords = vocab500.slice(startIdx, endIdx);
  const emojiWords = stageWords.filter((w) => WORD_EMOJI[w.hanzi]);
  const fallbackEmojiPool = vocab500.slice(0, milestoneWords).filter((w) => WORD_EMOJI[w.hanzi]);
  const p1Pool = seededPick(emojiWords.length >= 10 ? emojiWords : fallbackEmojiPool, seed + 1);

  // Listening Part 1 (1-5 T/F)
  const lPart1 = Array.from({ length: 5 }, (_, i) => {
    const w = p1Pool[i % p1Pool.length];
    const isTrue = i % 2 === 0;
    const other = p1Pool[(i + 5) % p1Pool.length];
    return {
      id: `${id}-l${i + 1}`,
      num: i + 1,
      type: 'tf',
      emoji: WORD_EMOJI[w.hanzi],
      scene: w.vi,
      audioText: isTrue ? w.hanzi : other.hanzi,
      pinyin: isTrue ? w.pinyin : other.pinyin,
      answer: isTrue,
      explain: isTrue
        ? `${w.hanzi} (${w.pinyin}) nghĩa là "${w.vi}" — Khớp với hình.`
        : `Audio đọc "${other.hanzi}" (${other.vi}), còn hình là "${w.vi}" (${w.hanzi}) — Sai.`,
    };
  });

  // Reading Part 1 (21-25 T/F)
  const rPart1 = Array.from({ length: 5 }, (_, i) => {
    const w = p1Pool[(i + 5) % p1Pool.length];
    const isTrue = i % 2 === 1;
    const other = p1Pool[(i + 2) % p1Pool.length];
    return {
      id: `${id}-r${21 + i}`,
      num: 21 + i,
      type: 'tf',
      emoji: WORD_EMOJI[w.hanzi],
      scene: w.vi,
      hanzi: isTrue ? w.hanzi : other.hanzi,
      pinyin: isTrue ? w.pinyin : other.pinyin,
      answer: isTrue,
      explain: isTrue
        ? `${w.hanzi} (${w.pinyin}) = ${w.vi} — Đúng.`
        : `${other.hanzi} là "${other.vi}", không phải "${w.vi}" (${w.hanzi}) — Sai.`,
    };
  });

  // Sentence pool prioritized for this stage
  const stageHanziSet = new Set(stageWords.map((w) => w.hanzi));
  const prioritizedSentences = SENTENCE_TEMPLATES.filter((s) => stageHanziSet.has(s.key));
  const allSentences = seededPick(
    [...prioritizedSentences, ...SENTENCE_TEMPLATES.filter((s) => !stageHanziSet.has(s.key))],
    seed + 7
  );

  // Listening Part 2 (6-10 MC)
  const lPart2 = Array.from({ length: 5 }, (_, i) => {
    const target = allSentences[i];
    const distractors = seededPick(
      allSentences.filter((s) => s.key !== target.key),
      seed + i * 13
    ).slice(0, 3);
    const options = [target.vi, ...distractors.map((d) => d.vi)];
    return {
      id: `${id}-l${6 + i}`,
      num: 6 + i,
      type: 'mc',
      audioText: target.text,
      pinyin: target.pinyin,
      options,
      answer: 0,
      explain: `${target.text} (${target.pinyin}) = "${target.vi}".`,
    };
  });

  // Listening Part 3 (11-15 Dialogue: word meaning & usage in context)
  const mcStageWords = seededPick(stageWords, seed + 23);
  const lPart3 = Array.from({ length: 5 }, (_, i) => {
    const w = mcStageWords[i % mcStageWords.length];
    const wrong = seededPick(
      vocab500.filter((x) => x.hanzi !== w.hanzi),
      seed + i * 17
    ).slice(0, 3);
    return {
      id: `${id}-l${11 + i}`,
      num: 11 + i,
      type: 'dialogue',
      lines: [
        { speaker: '男', text: `请问，“${w.hanzi}”是什么意思？`, pinyin: `Qǐngwèn, “${w.pinyin}” shì shénme yìsi?` },
        { speaker: '女', text: `它的意思是“${w.vi}”。`, pinyin: `Tā de yìsi shì “${w.vi}”.` },
      ],
      question: `Từ "${w.hanzi}" (${w.pinyin}) có nghĩa là gì?`,
      options: [w.vi, ...wrong.map((x) => x.vi)],
      answer: 0,
      explain: `${w.hanzi} (${w.pinyin}) — ${w.pos}: ${w.vi}.`,
    };
  });

  // Listening Part 4 (16-20 Dialogue Q)
  const lPart4 = Array.from({ length: 5 }, (_, i) => {
    const s = allSentences[(i + 5) % allSentences.length];
    const distractors = seededPick(
      allSentences.filter((x) => x.key !== s.key),
      seed + i * 31
    ).slice(0, 3);
    return {
      id: `${id}-l${16 + i}`,
      num: 16 + i,
      type: 'dialogue_q',
      lines: [
        { speaker: '男', text: s.text, pinyin: s.pinyin },
        { speaker: '女', text: '我知道了，谢谢你！', pinyin: 'Wǒ zhīdào le, xièxie nǐ!' },
        { speaker: '问', text: '男的刚才说什么？', pinyin: 'Nán de gāngcái shuō shénme?' },
      ],
      question: 'Người nam vừa nói nội dung nào sau đây?',
      options: [s.vi, ...distractors.map((d) => d.vi)],
      answer: 0,
      explain: `Người nam nói: "${s.text}" → ${s.vi}.`,
    };
  });

  // Reading Part 2 (26-30 Match sentence to Vietnamese meaning A-E)
  const rp2Items = allSentences.slice(10, 15);
  const keys = ['A', 'B', 'C', 'D', 'E'];
  const rp2Emojis = ['💬', '📌', '🌟', '📝', '🎯'];
  const rPart2 = {
    instruction: 'Đọc 5 câu (26–30) và ghép với nghĩa tiếng Việt phù hợp nhất trong bảng A–E.',
    bank: rp2Items.map((item, idx) => ({
      key: keys[idx],
      emoji: rp2Emojis[idx],
      text: item.vi,
    })),
    questions: rp2Items.map((item, idx) => ({
      id: `${id}-r${26 + idx}`,
      num: 26 + idx,
      hanzi: item.text,
      pinyin: item.pinyin,
      answerKey: keys[idx],
      explain: `${item.text} = "${item.vi}".`,
    })),
  };

  // Reading Part 3 (31-35 Match stage word to sentence/context A-E)
  const rp3Words = mcStageWords.slice(5, 10);
  const rPart3 = {
    instruction: 'Ghép 5 từ vựng (31–35) với nghĩa/từ loại tương ứng trong bảng A–E.',
    bank: rp3Words.map((w, idx) => ({
      key: keys[idx],
      hanzi: w.vi,
      pinyin: w.pos,
    })),
    questions: rp3Words.map((w, idx) => ({
      id: `${id}-r${31 + idx}`,
      num: 31 + idx,
      hanzi: w.hanzi,
      pinyin: w.pinyin,
      answerKey: keys[idx],
      explain: `${w.hanzi} (${w.pinyin}) = ${w.vi} (${w.pos}).`,
    })),
  };

  // Reading Part 4 (36-40 Fill in the blank A-F)
  const rp4Pool = allSentences.slice(15, 20);
  const extraDistractor = mcStageWords[10 % mcStageWords.length];
  const fKeys = ['A', 'B', 'C', 'D', 'E', 'F'];
  const rp4Words = rp4Pool.map((s) => {
    const found = vocab500.find((v) => v.hanzi === s.key);
    return found || { hanzi: s.key, pinyin: '' };
  });
  const rPart4Bank = [
    ...rp4Words.map((w, idx) => ({ key: fKeys[idx], hanzi: w.hanzi, pinyin: w.pinyin })),
    { key: 'F', hanzi: extraDistractor.hanzi, pinyin: extraDistractor.pinyin },
  ];
  const rPart4 = {
    instruction: 'Chọn từ thích hợp nhất trong ngân hàng từ (A–F) để điền vào chỗ trống (Câu 36–40). Có 1 từ dư.',
    bank: rPart4Bank,
    questions: rp4Pool.map((s, idx) => ({
      id: `${id}-r${36 + idx}`,
      num: 36 + idx,
      hanzi: s.text.replace(s.key, '（   ）'),
      pinyin: s.pinyin,
      answerKey: fKeys[idx],
      explain: `Đáp án đúng là "${s.key}" → "${s.vi}".`,
    })),
  };

  return {
    id,
    code,
    title,
    subtitle,
    level,
    milestoneWords,
    accent,
    durationMinutes: 35,
    passingScore: 120,
    listening: { part1: lPart1, part2: lPart2, part3: lPart3, part4: lPart4 },
    reading: { part1: rPart1, part2: rPart2, part3: rPart3, part4: rPart4 },
  };
}
