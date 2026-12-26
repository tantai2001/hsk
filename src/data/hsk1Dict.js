// Từ điển chuẩn HSK 1 (150+ từ vựng cốt lõi) để tra cứu tức thì offline
export const HSK1_DICT = [
  { hanzi: '爱', pinyin: 'ài', plain: 'ai', vi: 'yêu, thích' },
  { hanzi: '八', pinyin: 'bā', plain: 'ba', vi: 'số 8' },
  { hanzi: '爸爸', pinyin: 'bàba', plain: 'baba', vi: 'bố, ba' },
  { hanzi: '杯子', pinyin: 'bēizi', plain: 'beizi', vi: 'cái cốc, ly' },
  { hanzi: '北京', pinyin: 'Běijīng', plain: 'beijing', vi: 'Bắc Kinh' },
  { hanzi: '本', pinyin: 'běn', plain: 'ben', vi: 'quyển, cuốn (lượng từ cho sách)' },
  { hanzi: '不客气', pinyin: 'bú kèqi', plain: 'bu keqi', vi: 'đừng khách sáo' },
  { hanzi: '不', pinyin: 'bù', plain: 'bu', vi: 'không (phủ định hiện tại/tương lai)' },
  { hanzi: '菜', pinyin: 'cài', plain: 'cai', vi: 'món ăn, rau' },
  { hanzi: '茶', pinyin: 'chá', plain: 'cha', vi: 'trà' },
  { hanzi: '吃', pinyin: 'chī', plain: 'chi', vi: 'ăn' },
  { hanzi: '出租车', pinyin: 'chūzūchē', plain: 'chuzuche', vi: 'xe taxi' },
  { hanzi: '打电话', pinyin: 'dǎ diànhuà', plain: 'da dianhua', vi: 'gọi điện thoại' },
  { hanzi: '大', pinyin: 'dà', plain: 'da', vi: 'to, lớn' },
  { hanzi: '的', pinyin: 'de', plain: 'de', vi: 'của (trợ từ sở hữu)' },
  { hanzi: '点', pinyin: 'diǎn', plain: 'dian', vi: 'giờ (đồng hồ), một chút' },
  { hanzi: '电脑', pinyin: 'diànnǎo', plain: 'diannao', vi: 'máy tính' },
  { hanzi: '电视', pinyin: 'diànshì', plain: 'dianshi', vi: 'ti vi' },
  { hanzi: '电影', pinyin: 'diànyǐng', plain: 'dianying', vi: 'phim ảnh' },
  { hanzi: '东西', pinyin: 'dōngxi', plain: 'dongxi', vi: 'đồ vật, đồ đạc' },
  { hanzi: '都', pinyin: 'dōu', plain: 'dou', vi: 'đều, tất cả' },
  { hanzi: '读', pinyin: 'dú', plain: 'du', vi: 'đọc' },
  { hanzi: '对不起', pinyin: 'duìbuqǐ', plain: 'duibuqi', vi: 'xin lỗi' },
  { hanzi: '多', pinyin: 'duō', plain: 'duo', vi: 'nhiều' },
  { hanzi: '多少', pinyin: 'duōshao', plain: 'duoshao', vi: 'bao nhiêu' },
  { hanzi: '儿子', pinyin: 'érzi', plain: 'erzi', vi: 'con trai' },
  { hanzi: '二', pinyin: 'èr', plain: 'er', vi: 'số 2' },
  { hanzi: '饭馆', pinyin: 'fànguǎn', plain: 'fanguan', vi: 'quán ăn, nhà hàng' },
  { hanzi: '飞机', pinyin: 'fēijī', plain: 'feiji', vi: 'máy bay' },
  { hanzi: '分钟', pinyin: 'fēnzhōng', plain: 'fenzhong', vi: 'phút' },
  { hanzi: '高兴', pinyin: 'gāoxìng', plain: 'gaoxing', vi: 'vui vẻ, mừng' },
  { hanzi: '个', pinyin: 'gè', plain: 'ge', vi: 'cái, người (lượng từ phổ biến nhất)' },
  { hanzi: '工作', pinyin: 'gōngzuò', plain: 'gongzuo', vi: 'công việc, làm việc' },
  { hanzi: '狗', pinyin: 'gǒu', plain: 'gou', vi: 'con chó' },
  { hanzi: '汉语', pinyin: 'Hànyǔ', plain: 'hanyu', vi: 'tiếng Hán, tiếng Trung' },
  { hanzi: '好', pinyin: 'hǎo', plain: 'hao', vi: 'tốt, khỏe, ngon' },
  { hanzi: '号', pinyin: 'hào', plain: 'hao', vi: 'ngày (dương lịch), số' },
  { hanzi: '喝', pinyin: 'hē', plain: 'he', vi: 'uống' },
  { hanzi: '和', pinyin: 'hé', plain: 'he', vi: 'và, cùng với' },
  { hanzi: '很', pinyin: 'hěn', plain: 'hen', vi: 'rất' },
  { hanzi: '后面', pinyin: 'hòumiàn', plain: 'houmian', vi: 'phía sau' },
  { hanzi: '回', pinyin: 'huí', plain: 'hui', vi: 'về, quay lại' },
  { hanzi: '会', pinyin: 'huì', plain: 'hui', vi: 'biết (kỹ năng), sẽ' },
  { hanzi: '火车站', pinyin: 'huǒchēzhàn', plain: 'huochezhan', vi: 'ga tàu hỏa' },
  { hanzi: '几', pinyin: 'jǐ', plain: 'ji', vi: 'mấy (hỏi số lượng nhỏ < 10)' },
  { hanzi: '家', pinyin: 'jiā', plain: 'jia', vi: 'nhà, gia đình' },
  { hanzi: '叫', pinyin: 'jiào', plain: 'jiao', vi: 'tên là, gọi' },
  { hanzi: '今天', pinyin: 'jīntiān', plain: 'jintian', vi: 'hôm nay' },
  { hanzi: '九', pinyin: 'jiǔ', plain: 'jiu', vi: 'số 9' },
  { hanzi: '开', pinyin: 'kāi', plain: 'kai', vi: 'mở, lái (xe)' },
  { hanzi: '看', pinyin: 'kàn', plain: 'kan', vi: 'nhìn, xem, đọc, thăm' },
  { hanzi: '看见', pinyin: 'kànjiàn', plain: 'kanjian', vi: 'nhìn thấy' },
  { hanzi: '块', pinyin: 'kuài', plain: 'kuai', vi: 'đồng, tệ (đơn vị tiền)' },
  { hanzi: '来', pinyin: 'lái', plain: 'lai', vi: 'đến, tới' },
  { hanzi: '老师', pinyin: 'lǎoshī', plain: 'laoshi', vi: 'giáo viên, thầy/cô' },
  { hanzi: '了', pinyin: 'le', plain: 'le', vi: 'rồi (trợ từ hoàn thành/thay đổi)' },
  { hanzi: '冷', pinyin: 'lěng', plain: 'leng', vi: 'lạnh' },
  { hanzi: '里', pinyin: 'lǐ', plain: 'li', vi: 'bên trong' },
  { hanzi: '零', pinyin: 'líng', plain: 'ling', vi: 'số 0' },
  { hanzi: '六', pinyin: 'liù', plain: 'liu', vi: 'số 6' },
  { hanzi: '妈妈', pinyin: 'māma', plain: 'mama', vi: 'mẹ, má' },
  { hanzi: '吗', pinyin: 'ma', plain: 'ma', vi: 'không? (trợ từ nghi vấn cuối câu)' },
  { hanzi: '买', pinyin: 'mǎi', plain: 'mai', vi: 'mua' },
  { hanzi: '猫', pinyin: 'māo', plain: 'mao', vi: 'con mèo' },
  { hanzi: '没关系', pinyin: 'méi guānxi', plain: 'mei guanxi', vi: 'không sao đâu' },
  { hanzi: '没有', pinyin: 'méiyǒu', plain: 'meiyou', vi: 'không có, chưa' },
  { hanzi: '米饭', pinyin: 'mǐfàn', plain: 'mifan', vi: 'cơm trắng' },
  { hanzi: '明天', pinyin: 'míngtiān', plain: 'mingtian', vi: 'ngày mai' },
  { hanzi: '名字', pinyin: 'míngzi', plain: 'mingzi', vi: 'tên' },
  { hanzi: '哪', pinyin: 'nǎ', plain: 'na', vi: 'nào' },
  { hanzi: '哪儿', pinyin: 'nǎr', plain: 'nar', vi: 'ở đâu' },
  { hanzi: '那', pinyin: 'nà', plain: 'na', vi: 'kia, đó' },
  { hanzi: '呢', pinyin: 'ne', plain: 'ne', vi: 'thì sao? / đang... (cuối câu)' },
  { hanzi: '能', pinyin: 'néng', plain: 'neng', vi: 'có thể' },
  { hanzi: '你', pinyin: 'nǐ', plain: 'ni', vi: 'bạn, anh/chị' },
  { hanzi: '年', pinyin: 'nián', plain: 'nian', vi: 'năm' },
  { hanzi: '女儿', pinyin: 'nǚ\'ér', plain: 'nuer', vi: 'con gái' },
  { hanzi: '朋友', pinyin: 'péngyou', plain: 'pengyou', vi: 'bạn bè' },
  { hanzi: '漂亮', pinyin: 'piàoliang', plain: 'piaoliang', vi: 'xinh đẹp' },
  { hanzi: '苹果', pinyin: 'píngguǒ', plain: 'pingguo', vi: 'quả táo' },
  { hanzi: '七', pinyin: 'qī', plain: 'qi', vi: 'số 7' },
  { hanzi: '钱', pinyin: 'qián', plain: 'qian', vi: 'tiền' },
  { hanzi: '前面', pinyin: 'qiánmiàn', plain: 'qianmian', vi: 'phía trước' },
  { hanzi: '请', pinyin: 'qǐng', plain: 'qing', vi: 'mời, xin' },
  { hanzi: '去', pinyin: 'qù', plain: 'qu', vi: 'đi' },
  { hanzi: '热', pinyin: 'rè', plain: 're', vi: 'nóng' },
  { hanzi: '人', pinyin: 'rén', plain: 'ren', vi: 'người' },
  { hanzi: '认识', pinyin: 'rènshi', plain: 'renshi', vi: 'quen biết' },
  { hanzi: '日', pinyin: 'rì', plain: 'ri', vi: 'ngày, mặt trời' },
  { hanzi: '三', pinyin: 'sān', plain: 'san', vi: 'số 3' },
  { hanzi: '商店', pinyin: 'shāngdiàn', plain: 'shangdian', vi: 'cửa hàng' },
  { hanzi: '上', pinyin: 'shàng', plain: 'shang', vi: 'trên, lên' },
  { hanzi: '上午', pinyin: 'shàngwǔ', plain: 'shangwu', vi: 'buổi sáng' },
  { hanzi: '少', pinyin: 'shǎo', plain: 'shao', vi: 'ít' },
  { hanzi: '谁', pinyin: 'shéi', plain: 'shei', vi: 'ai' },
  { hanzi: '什么', pinyin: 'shénme', plain: 'shenme', vi: 'cái gì' },
  { hanzi: '十', pinyin: 'shí', plain: 'shi', vi: 'số 10' },
  { hanzi: '时候', pinyin: 'shíhou', plain: 'shihou', vi: 'lúc, khi' },
  { hanzi: '是', pinyin: 'shì', plain: 'shi', vi: 'là, đúng' },
  { hanzi: '书', pinyin: 'shū', plain: 'shu', vi: 'sách' },
  { hanzi: '水', pinyin: 'shuǐ', plain: 'shui', vi: 'nước' },
  { hanzi: '水果', pinyin: 'shuǐguǒ', plain: 'shuiguo', vi: 'hoa quả, trái cây' },
  { hanzi: '睡觉', pinyin: 'shuìjiào', plain: 'shuijiao', vi: 'ngủ' },
  { hanzi: '说话', pinyin: 'shuōhuà', plain: 'shuohua', vi: 'nói chuyện' },
  { hanzi: '四', pinyin: 'sì', plain: 'si', vi: 'số 4' },
  { hanzi: '岁', pinyin: 'suì', plain: 'sui', vi: 'tuổi' },
  { hanzi: '他', pinyin: 'tā', plain: 'ta', vi: 'anh ấy' },
  { hanzi: '她', pinyin: 'tā', plain: 'ta', vi: 'cô ấy' },
  { hanzi: '太', pinyin: 'tài', plain: 'tai', vi: 'quá, lắm' },
  { hanzi: '天气', pinyin: 'tiānqì', plain: 'tianqi', vi: 'thời tiết' },
  { hanzi: '听', pinyin: 'tīng', plain: 'ting', vi: 'nghe' },
  { hanzi: '同学', pinyin: 'tóngxué', plain: 'tongxue', vi: 'bạn học' },
  { hanzi: '喂', pinyin: 'wèi', plain: 'wei', vi: 'alo' },
  { hanzi: '我', pinyin: 'wǒ', plain: 'wo', vi: 'tôi' },
  { hanzi: '我们', pinyin: 'wǒmen', plain: 'women', vi: 'chúng tôi, chúng ta' },
  { hanzi: '五', pinyin: 'wǔ', plain: 'wu', vi: 'số 5' },
  { hanzi: '喜欢', pinyin: 'xǐhuan', plain: 'xihuan', vi: 'thích' },
  { hanzi: '下', pinyin: 'xià', plain: 'xia', vi: 'dưới, xuống' },
  { hanzi: '下午', pinyin: 'xiàwǔ', plain: 'xiawu', vi: 'buổi chiều' },
  { hanzi: '下雨', pinyin: 'xiàyǔ', plain: 'xiayu', vi: 'trời mưa' },
  { hanzi: '先生', pinyin: 'xiānsheng', plain: 'xiansheng', vi: 'ông, ngài, tiên sinh' },
  { hanzi: '现在', pinyin: 'xiànzài', plain: 'xianzai', vi: 'bây giờ' },
  { hanzi: '想', pinyin: 'xiǎng', plain: 'xiang', vi: 'muốn, nhớ, nghĩ' },
  { hanzi: '小', pinyin: 'xiǎo', plain: 'xiao', vi: 'nhỏ, bé' },
  { hanzi: '小姐', pinyin: 'xiǎojiě', plain: 'xiaojie', vi: 'cô, tiểu thư' },
  { hanzi: '些', pinyin: 'xiē', plain: 'xie', vi: 'vài, một ít' },
  { hanzi: '写', pinyin: 'xiě', plain: 'xie', vi: 'viết' },
  { hanzi: '谢谢', pinyin: 'xièxie', plain: 'xiexie', vi: 'cảm ơn' },
  { hanzi: '星期', pinyin: 'xīngqī', plain: 'xingqi', vi: 'tuần, thứ' },
  { hanzi: '学生', pinyin: 'xuésheng', plain: 'xuesheng', vi: 'học sinh, sinh viên' },
  { hanzi: '学习', pinyin: 'xuéxí', plain: 'xuexi', vi: 'học tập' },
  { hanzi: '学校', pinyin: 'xuéxiào', plain: 'xuexiao', vi: 'trường học' },
  { hanzi: '一', pinyin: 'yī', plain: 'yi', vi: 'số 1' },
  { hanzi: '衣服', pinyin: 'yīfu', plain: 'yifu', vi: 'quần áo' },
  { hanzi: '医生', pinyin: 'yīshēng', plain: 'yisheng', vi: 'bác sĩ' },
  { hanzi: '医院', pinyin: 'yīyuàn', plain: 'yiyuan', vi: 'bệnh viện' },
  { hanzi: '椅子', pinyin: 'yǐzi', plain: 'yizi', vi: 'cái ghế' },
  { hanzi: '有', pinyin: 'yǒu', plain: 'you', vi: 'có' },
  { hanzi: '月', pinyin: 'yuè', plain: 'yue', vi: 'tháng, mặt trăng' },
  { hanzi: '在', pinyin: 'zài', plain: 'zai', vi: 'ở, đang' },
  { hanzi: '再见', pinyin: 'zàijiàn', plain: 'zaijian', vi: 'tạm biệt' },
  { hanzi: '怎么', pinyin: 'zěnme', plain: 'zenme', vi: 'như thế nào, sao thế' },
  { hanzi: '怎么样', pinyin: 'zěnmeyàng', plain: 'zenmeyang', vi: 'thế nào?' },
  { hanzi: '这', pinyin: 'zhè', plain: 'zhe', vi: 'này, đây' },
  { hanzi: '中国', pinyin: 'Zhōngguó', plain: 'zhongguo', vi: 'Trung Quốc' },
  { hanzi: '中午', pinyin: 'zhōngwǔ', plain: 'zhongwu', vi: 'buổi trưa' },
  { hanzi: '住', pinyin: 'zhù', plain: 'zhu', vi: 'sống, ở' },
  { hanzi: '桌子', pinyin: 'zhuōzi', plain: 'zhuozi', vi: 'cái bàn' },
  { hanzi: '字', pinyin: 'zì', plain: 'zi', vi: 'chữ' },
  { hanzi: '昨天', pinyin: 'zuótiān', plain: 'zuotian', vi: 'hôm qua' },
  { hanzi: '坐', pinyin: 'zuò', plain: 'zuo', vi: 'ngồi, đi (phương tiện)' },
  { hanzi: '做', pinyin: 'zuò', plain: 'zuo', vi: 'làm' },
];

export function searchLocalDict(rawQuery) {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return [];
  const exact = [];
  const partial = [];
  for (const item of HSK1_DICT) {
    const h = item.hanzi.toLowerCase();
    const p = item.plain.toLowerCase();
    const v = item.vi.toLowerCase();
    if (h === q || p === q) {
      exact.push(item);
    } else if (h.includes(q) || p.includes(q) || v.includes(q)) {
      partial.push(item);
    }
  }
  return [...exact, ...partial].slice(0, 6);
}

export async function translateTextOnline(rawQuery) {
  const text = rawQuery.trim();
  if (!text) return null;
  const hasCJK = /[\u4e00-\u9fff]/.test(text);
  const sl = hasCJK ? 'zh-CN' : 'vi';
  const tl = hasCJK ? 'vi' : 'zh-CN';
  const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sl}&tl=${tl}&dt=t&dt=rm&q=${encodeURIComponent(text)}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  const translated = (data?.[0] || []).map((seg) => seg?.[0] || '').join('');
  // Google Translate returns transliteration in the last element of data[0] when dt=rm
  const romaji = (data?.[0] || [])
    .map((seg) => seg?.[2] || seg?.[3] || '')
    .filter(Boolean)
    .join(' ');
  return {
    hanzi: hasCJK ? text : translated,
    pinyin: romaji || '',
    vi: hasCJK ? translated : text,
    source: 'online',
  };
}
