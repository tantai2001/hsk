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

// Rich, natural HSK 1 sentence templates keyed by vocab word (120+ varied sentences across vocab500)
const SENTENCE_TEMPLATES = [
  { key: '爱', text: '我爸爸非常爱喝中国茶。', pinyin: 'Wǒ bàba fēicháng ài hē Zhōngguó chá.', vi: 'Bố tôi rất thích uống trà Trung Quốc.' },
  { key: '爱', text: '妈妈很爱吃新鲜的水果。', pinyin: 'Māma hěn ài chī xīnxiān de shuǐguǒ.', vi: 'Mẹ rất thích ăn hoa quả tươi.' },
  { key: '爱好', text: '弟弟的爱好是唱歌和打球。', pinyin: 'Dìdi de àihào shì chànggē hé dǎqiú.', vi: 'Sở thích của em trai là hát và chơi bóng.' },
  { key: '八', text: '我们每天早上八点去学校。', pinyin: 'Wǒmen měitiān zǎoshang bā diǎn qù xuéxiào.', vi: 'Mỗi sáng 8 giờ chúng tôi đi học.' },
  { key: '爸爸', text: '爸爸今天去北京工作了。', pinyin: 'Bàba jīntiān qù Běijīng gōngzuò le.', vi: 'Bố hôm nay đi Bắc Kinh làm việc rồi.' },
  { key: '白', text: '桌子上有一个白色的杯子。', pinyin: 'Zhuōzi shàng yǒu yígè báisè de bēizi.', vi: 'Trên bàn có một cái cốc màu trắng.' },
  { key: '白天', text: '他白天在大学读书，晚上休息。', pinyin: 'Tā báitiān zài dàxué dúshū, wǎnshàng xiūxi.', vi: 'Ban ngày anh ấy học ở đại học, buổi tối nghỉ ngơi.' },
  { key: '百', text: '这件新衣服一百块钱。', pinyin: 'Zhè jiàn xīn yīfu yìbǎi kuài qián.', vi: 'Bộ quần áo mới này 100 tệ.' },
  { key: '班', text: '我们班有二十个学生。', pinyin: 'Wǒmen bān yǒu èrshí gè xuésheng.', vi: 'Lớp chúng tôi có 20 học sinh.' },
  { key: '半', text: '现在是下午三点半。', pinyin: 'Xiànzài shì xiàwǔ sān diǎn bàn.', vi: 'Bây giờ là 3 giờ rưỡi chiều.' },
  { key: '半年', text: '哥哥在中国学习汉语半年了。', pinyin: 'Gēge zài Zhōngguó xuéxí Hànyǔ bànnián le.', vi: 'Anh trai học tiếng Trung ở Trung Quốc được nửa năm rồi.' },
  { key: '半天', text: '我在车站等了半天，车还没来。', pinyin: 'Wǒ zài chēzhàn děng le bàntiān, chē hái méi lái.', vi: 'Tôi đợi ở trạm xe cả buổi mà xe vẫn chưa tới.' },
  { key: '帮', text: '请你帮我拿一下书包，好吗？', pinyin: 'Qǐng nǐ bāng wǒ ná yíxià shūbāo, hǎo ma?', vi: 'Bạn giúp tôi cầm cặp sách một chút được không?' },
  { key: '帮忙', text: '谢谢你今天来我家帮忙。', pinyin: 'Xièxie nǐ jīntiān lái wǒ jiā bāngmáng.', vi: 'Cảm ơn bạn hôm nay đến nhà tôi giúp đỡ.' },
  { key: '包子', text: '早上我吃了两个热包子。', pinyin: 'Zǎoshang wǒ chī le liǎng gè rè bāozi.', vi: 'Buổi sáng tôi ăn hai cái bánh bao nóng.' },
  { key: '杯子', text: '这个漂亮的杯子是我买的。', pinyin: 'Zhège piàoliang de bēizi shì wǒ mǎi de.', vi: 'Cái cốc đẹp này là tôi mua.' },
  { key: '北边', text: '饭店在学校的北边。', pinyin: 'Fàndiàn zài xuéxiào de běibian.', vi: 'Nhà hàng ở phía bắc trường học.' },
  { key: '北京', text: '明年我想坐飞机去北京玩儿。', pinyin: 'Míngnián wǒ xiǎng zuò fēijī qù Běijīng wánr.', vi: 'Năm sau tôi muốn đi máy bay đến Bắc Kinh chơi.' },
  { key: '本子', text: '我买了两本新本子写汉字。', pinyin: 'Wǒ mǎi le liǎng běn xīn běnzi xiě Hànzì.', vi: 'Tôi đã mua hai quyển vở mới để viết chữ Hán.' },
  { key: '比', text: '今天比昨天冷一点儿。', pinyin: 'Jīntiān bǐ zuótiān lěng yìdiǎnr.', vi: 'Hôm nay lạnh hơn hôm qua một chút.' },
  { key: '别', text: '太晚了，别看电视了，快睡觉吧。', pinyin: 'Tài wǎn le, bié kàn diànshì le, kuài shuìjiào ba.', vi: 'Muộn quá rồi, đừng xem tivi nữa, mau đi ngủ đi.' },
  { key: '别人', text: '不要随便拿别人的东西。', pinyin: 'Búyào suíbiàn ná biérén de dōngxi.', vi: 'Đừng tùy tiện lấy đồ của người khác.' },
  { key: '病', text: '弟弟生病了，今天不能去上课。', pinyin: 'Dìdi shēng bìng le, jīntiān bù néng qù shàngkè.', vi: 'Em trai bị ốm rồi, hôm nay không thể đi học.' },
  { key: '病人', text: '医生正在房间里看病人。', pinyin: 'Yīshēng zhèngzài fángjiān lǐ kàn bìngrén.', vi: 'Bác sĩ đang khám cho bệnh nhân trong phòng.' },
  { key: '不客气', text: '不客气，这是我应该做的。', pinyin: 'Bú kèqi, zhè shì wǒ yīnggāi zuò de.', vi: 'Không có gì, đây là việc tôi nên làm.' },
  { key: '不用', text: '明天休息，你不用早起床。', pinyin: 'Míngtiān xiūxi, nǐ búyòng zǎo qǐchuáng.', vi: 'Ngày mai nghỉ, bạn không cần dậy sớm.' },
  { key: '菜', text: '这家饭店的菜非常好吃。', pinyin: 'Zhè jiā fàndiàn de cài fēicháng hǎochī.', vi: 'Món ăn của nhà hàng này rất ngon.' },
  { key: '茶', text: '请坐，我给你倒一杯热茶。', pinyin: 'Qǐng zuò, wǒ gěi nǐ dào yì bēi rè chá.', vi: 'Mời ngồi, tôi rót cho bạn một ly trà nóng.' },
  { key: '常', text: '我常在图书馆看书。', pinyin: 'Wǒ cháng zài túshūguǎn kànshū.', vi: 'Tôi thường đọc sách ở thư viện.' },
  { key: '尝尝', text: '这个菜很香，你快尝尝吧！', pinyin: 'Zhège cài hěn xiāng, nǐ kuài chángchang ba!', vi: 'Món này thơm lắm, bạn mau nếm thử đi!' },
  { key: '唱歌', text: '妹妹很喜欢在房间里唱歌。', pinyin: 'Mèimei hěn xǐhuan zài fángjiān lǐ chànggē.', vi: 'Em gái rất thích hát trong phòng.' },
  { key: '车', text: '爸爸每天开车去医院上班。', pinyin: 'Bàba měitiān kāichē qù yīyuàn shàngbān.', vi: 'Bố mỗi ngày lái xe đến bệnh viện đi làm.' },
  { key: '车票', text: '我已经买好去北京的车票了。', pinyin: 'Wǒ yǐjīng mǎi hǎo qù Běijīng de chēpiào le.', vi: 'Tôi đã mua xong vé xe đi Bắc Kinh rồi.' },
  { key: '车站', text: '请问，从这里怎么去车站？', pinyin: 'Qǐngwèn, cóng zhèlǐ zěnme qù chēzhàn?', vi: 'Xin hỏi, từ đây đi đến trạm xe như thế nào?' },
  { key: '吃饭', text: '中午十二点我们一起去吃饭。', pinyin: 'Zhōngwǔ shí-èr diǎn wǒmen yìqǐ qù chīfàn.', vi: '12 giờ trưa chúng ta cùng đi ăn cơm.' },
  { key: '出去', text: '外面下雨了，先别出去玩儿。', pinyin: 'Wàimiàn xiàyǔ le, xiān bié chūqù wánr.', vi: 'Ngoài trời mưa rồi, khoan hãy ra ngoài chơi.' },
  { key: '穿', text: '今天很冷，你要多穿一点儿衣服。', pinyin: 'Jīntiān hěn lěng, nǐ yào duō chuān yìdiǎnr yīfu.', vi: 'Hôm nay rất lạnh, bạn phải mặc thêm chút quần áo.' },
  { key: '床', text: '我的书包放在床上了。', pinyin: 'Wǒ de shūbāo fàng zài chuáng shàng le.', vi: 'Cặp sách của tôi đặt trên giường rồi.' },
  { key: '打车', text: '这里离医院很远，我们打车去吧。', pinyin: 'Zhèlǐ lí yīyuàn hěn yuǎn, wǒmen dǎchē qù ba.', vi: 'Đây cách bệnh viện rất xa, chúng ta bắt taxi đi nhé.' },
  { key: '打电话', text: '晚上我给妈妈打电话。', pinyin: 'Wǎnshàng wǒ gěi māma dǎ diànhuà.', vi: 'Buổi tối tôi gọi điện thoại cho mẹ.' },
  { key: '打开', text: '请打开课本，我们读课文。', pinyin: 'Qǐng dǎkāi kèběn, wǒmen dú kèwén.', vi: 'Mời mở sách giáo khoa ra, chúng ta đọc bài khóa.' },
  { key: '打球', text: '下午放学后我们去打球吧。', pinyin: 'Xiàwǔ fàngxué hòu wǒmen qù dǎqiú ba.', vi: 'Chiều tan học xong chúng ta đi chơi bóng nhé.' },
  { key: '大学', text: '哥哥在北京的一所大学学习。', pinyin: 'Gēge zài Běijīng de yì suǒ dàxué xuéxí.', vi: 'Anh trai học ở một trường đại học tại Bắc Kinh.' },
  { key: '大学生', text: '我姐姐是一名大学生。', pinyin: 'Wǒ jiějie shì yì míng dàxuéshēng.', vi: 'Chị gái tôi là một sinh viên đại học.' },
  { key: '等', text: '请等我五分钟，我马上就来。', pinyin: 'Qǐng děng wǒ wǔ fēnzhōng, wǒ mǎshàng jiù lái.', vi: 'Xin đợi tôi 5 phút, tôi đến ngay đây.' },
  { key: '地方', text: '北京是一个很漂亮的地方。', pinyin: 'Běijīng shì yígè hěn piàoliang de dìfang.', vi: 'Bắc Kinh là một nơi rất đẹp.' },
  { key: '地图', text: '我买了一张中国地图。', pinyin: 'Wǒ mǎi le yì zhāng Zhōngguó dìtú.', vi: 'Tôi đã mua một tấm bản đồ Trung Quốc.' },
  { key: '弟弟', text: '我弟弟今年八岁，是小学生。', pinyin: 'Wǒ dìdi jīnnián bā suì, shì xiǎoxuéshēng.', vi: 'Em trai tôi năm nay 8 tuổi, là học sinh tiểu học.' },
  { key: '电话', text: '你的电话号码是多少？', pinyin: 'Nǐ de diànhuà hàomǎ shì duōshao?', vi: 'Số điện thoại của bạn là bao nhiêu?' },
  { key: '电脑', text: '爸爸每天用电脑工作。', pinyin: 'Bàba měitiān yòng diànnǎo gōngzuò.', vi: 'Bố mỗi ngày dùng máy tính làm việc.' },
  { key: '电视', text: '爷爷喜欢在客厅看电视。', pinyin: 'Yéye xǐhuan zài kètīng kàn diànshì.', vi: 'Ông nội thích xem tivi ở phòng khách.' },
  { key: '电影', text: '这个中国电影非常有意思。', pinyin: 'Zhège Zhōngguó diànyǐng fēicháng yǒu yìsi.', vi: 'Bộ phim Trung Quốc này rất thú vị.' },
  { key: '电影院', text: '星期天我们去电影院看电影。', pinyin: 'Xīngqītiān wǒmen qù diànyǐngyuàn kàn diànyǐng.', vi: 'Chủ Nhật chúng tôi đi rạp chiếu phim xem phim.' },
  { key: '东边', text: '书店在商场的东边。', pinyin: 'Shūdiàn zài shāngchǎng de dōngbian.', vi: 'Hiệu sách ở phía đông trung tâm thương mại.' },
  { key: '东西', text: '车上有很多东西，我来帮你拿。', pinyin: 'Chē shàng yǒu hěn duō dōngxi, wǒ lái bāng nǐ ná.', vi: 'Trên xe có rất nhiều đồ, tôi ra giúp bạn cầm.' },
  { key: '读书', text: '妹妹每天晚上都认真读书。', pinyin: 'Mèimei měitiān wǎnshàng dōu rènzhēn dúshū.', vi: 'Em gái mỗi tối đều chăm chỉ đọc sách.' },
  { key: '对不起', text: '对不起，我今天来晚了。', pinyin: 'Duìbuqǐ, wǒ jīntiān lái wǎn le.', vi: 'Xin lỗi, hôm nay tôi đến muộn rồi.' },
  { key: '多少', text: '请问，这个杯子多少钱？', pinyin: 'Qǐngwèn, zhège bēizi duōshao qián?', vi: 'Xin hỏi, cái cốc này bao nhiêu tiền?' },
  { key: '饿', text: '我非常饿，我想马上去吃饭。', pinyin: 'Wǒ fēicháng è, wǒ xiǎng mǎshàng qù chīfàn.', vi: 'Tôi đói lắm rồi, tôi muốn đi ăn cơm ngay.' },
  { key: '儿子', text: '她儿子今年五岁，很聪明。', pinyin: 'Tā érzi jīnnián wǔ suì, hěn cōngming.', vi: 'Con trai cô ấy năm nay 5 tuổi, rất thông minh.' },
  { key: '饭店', text: '前面那家饭店很有名。', pinyin: 'Qiánmiàn nà jiā fàndiàn hěn yǒumíng.', vi: 'Nhà hàng phía trước kia rất nổi tiếng.' },
  { key: '房间', text: '他的房间又大又干净。', pinyin: 'Tā de fángjiān yòu dà yòu gānjìng.', vi: 'Phòng của anh ấy vừa rộng vừa sạch sẽ.' },
  { key: '房子', text: '他们家买了一套新房子。', pinyin: 'Tāmen jiā mǎi le yí tào xīn fángzi.', vi: 'Nhà họ đã mua một căn nhà mới.' },
  { key: '飞机', text: '坐飞机去北京只要两个小时。', pinyin: 'Zuò fēijī qù Běijīng zhǐyào liǎng gè xiǎoshí.', vi: 'Đi máy bay đến Bắc Kinh chỉ mất hai tiếng đồng hồ.' },
  { key: '干净', text: '妈妈把桌子擦得很干净。', pinyin: 'Māma bǎ zhuōzi cā de hěn gānjìng.', vi: 'Mẹ lau cái bàn rất sạch sẽ.' },
  { key: '高兴', text: '认识你我非常高兴！', pinyin: 'Rènshi nǐ wǒ fēicháng gāoxìng!', vi: 'Rất vui được làm quen với bạn!' },
  { key: '哥哥', text: '我哥哥比我高一点儿。', pinyin: 'Wǒ gēge bǐ wǒ gāo yìdiǎnr.', vi: 'Anh trai tôi cao hơn tôi một chút.' },
  { key: '工作', text: '你爸爸在哪里工作？', pinyin: 'Nǐ bàba zài nǎlǐ gōngzuò?', vi: 'Bố bạn làm việc ở đâu?' },
  { key: '贵', text: '这件衣服太贵了，便宜一点儿吧。', pinyin: 'Zhè jiàn yīfu tài guì le, piányi yìdiǎnr ba.', vi: 'Bộ quần áo này đắt quá, rẻ hơn một chút đi.' },
  { key: '孩子', text: '公园里有很多孩子在玩儿。', pinyin: 'Gōngyuán lǐ yǒu hěn duō háizi zài wánr.', vi: 'Trong công viên có rất nhiều trẻ em đang chơi.' },
  { key: '汉语', text: '我觉得学习汉语很有意思。', pinyin: 'Wǒ juéde xuéxí Hànyǔ hěn yǒu yìsi.', vi: 'Tôi cảm thấy học tiếng Trung rất thú vị.' },
  { key: '喝', text: '我渴了，想喝一杯冰水。', pinyin: 'Wǒ kě le, xiǎng hē yì bēi bīngshuǐ.', vi: 'Tôi khát rồi, muốn uống một ly nước đá.' },
  { key: '花', text: '桌子上放着一束漂亮的花。', pinyin: 'Zhuōzi shàng fàngzhe yí shù piàoliang de huā.', vi: 'Trên bàn có đặt một bó hoa đẹp.' },
  { key: '回家', text: '晚上六点我坐公交车回家。', pinyin: 'Wǎnshàng liù diǎn wǒ zuò gōngjiāochē huíjiā.', vi: '6 giờ tối tôi đi xe buýt về nhà.' },
  { key: '火车', text: '明天上午九点我们坐火车去上海。', pinyin: 'Míngtiān shàngwǔ jiǔ diǎn wǒmen zuò huǒchē qù Shànghǎi.', vi: '9 giờ sáng mai chúng tôi đi tàu hỏa đến Thượng Hải.' },
  { key: '机场', text: '爸爸开车送朋友去机场了。', pinyin: 'Bàba kāichē sòng péngyou qù jīchǎng le.', vi: 'Bố lái xe tiễn bạn ra sân bay rồi.' },
  { key: '鸡蛋', text: '我早饭吃了一个鸡蛋和一块面包。', pinyin: 'Wǒ zǎofàn chī le yígè jīdàn hé yí kuài miànbāo.', vi: 'Bữa sáng tôi ăn một quả trứng gà và một miếng bánh mì.' },
  { key: '姐姐', text: '姐姐在商店买了一件白衣服。', pinyin: 'Jiějie zài shāngdiàn mǎi le yí jiàn bái yīfu.', vi: 'Chị gái mua một chiếc áo trắng ở cửa hàng.' },
  { key: '考试', text: '下星期一我们有汉语考试。', pinyin: 'Xià xīngqīyī wǒmen yǒu Hànyǔ kǎoshì.', vi: 'Thứ Hai tuần sau chúng tôi có kỳ thi tiếng Trung.' },
  { key: '渴', text: '外面太热了，我走得很渴。', pinyin: 'Wàimiàn tài rè le, wǒ zǒu de hěn kě.', vi: 'Bên ngoài nóng quá, tôi đi bộ thấy rất khát.' },
  { key: '课本', text: '请大家把汉语课本放在桌子上。', pinyin: 'Qǐng dàjiā bǎ Hànyǔ kèběn fàng zài zhuōzi shàng.', vi: 'Mời mọi người đặt sách giáo khoa tiếng Trung lên bàn.' },
  { key: '老师', text: '王老师教我们写汉字和说汉语。', pinyin: 'Wáng lǎoshī jiāo wǒmen xiě Hànzì hé shuō Hànyǔ.', vi: 'Thầy Vương dạy chúng tôi viết chữ Hán và nói tiếng Trung.' },
  { key: '累', text: '今天工作了一整天，我非常累。', pinyin: 'Jīntiān gōngzuò le yì zhěng tiān, wǒ fēicháng lèi.', vi: 'Hôm nay làm việc cả ngày, tôi rất mệt.' },
  { key: '冷', text: '北京的冬天非常冷，还会下雪。', pinyin: 'Běijīng de dōngtiān fēicháng lěng, hái huì xiàxuě.', vi: 'Mùa đông Bắc Kinh rất lạnh, còn có tuyết rơi nữa.' },
  { key: '妈妈', text: '妈妈做的中国菜最好吃。', pinyin: 'Māma zuò de Zhōngguó cài zuì hǎochī.', vi: 'Món ăn Trung Quốc mẹ nấu là ngon nhất.' },
  { key: '买', text: '我想去水果店买一点儿水果。', pinyin: 'Wǒ xiǎng qù shuǐguǒdiàn mǎi yìdiǎnr shuǐguǒ.', vi: 'Tôi muốn đi tiệm trái cây mua một ít hoa quả.' },
  { key: '妹妹', text: '妹妹在房间里画画儿呢。', pinyin: 'Mèimei zài fángjiān lǐ huàhuàr ne.', vi: 'Em gái đang vẽ tranh trong phòng đấy.' },
  { key: '门', text: '风太大了，请把门关上吧。', pinyin: 'Fēng tài dà le, qǐng bǎ mén guānshang ba.', vi: 'Gió to quá, làm ơn đóng cửa lại đi.' },
  { key: '门票', text: '这个公园的门票二十块钱一张。', pinyin: 'Zhège gōngyuán de ménpiào èrshí kuài qián yì zhāng.', vi: 'Vé vào cổng công viên này 20 tệ một vé.' },
  { key: '米饭', text: '我不吃面条儿，我要一碗米饭。', pinyin: 'Wǒ bù chī miàntiáor, wǒ yào yì wǎn mǐfàn.', vi: 'Tôi không ăn mì, tôi lấy một bát cơm.' },
  { key: '面包', text: '这家商店卖的面包又软又香。', pinyin: 'Zhè jiā shāngdiàn mài de miànbāo yòu ruǎn yòu xiāng.', vi: 'Bánh mì cửa hàng này bán vừa mềm vừa thơm.' },
  { key: '面条儿', text: '中午我吃了一碗牛肉面条儿。', pinyin: 'Zhōngwǔ wǒ chī le yì wǎn niúròu miàntiáor.', vi: 'Buổi trưa tôi ăn một bát mì thịt bò.' },
  { key: '牛奶', text: '弟弟每天早上都喝一杯热牛奶。', pinyin: 'Dìdi měitiān zǎoshang dōu hē yì bēi rè niúnǎi.', vi: 'Em trai mỗi sáng đều uống một ly sữa nóng.' },
  { key: '女儿', text: '她的女儿在大学学音乐。', pinyin: 'Tā de nǚ’ér zài dàxué xué yīnyuè.', vi: 'Con gái cô ấy học âm nhạc ở đại học.' },
  { key: '朋友', text: '周末我常和朋友一起看电影。', pinyin: 'Zhōumò wǒ cháng hé péngyou yìqǐ kàn diànyǐng.', vi: 'Cuối tuần tôi thường đi xem phim cùng bạn bè.' },
  { key: '漂亮', text: '你今天穿的这件衣服真漂亮！', pinyin: 'Nǐ jīntiān chuān de zhè jiàn yīfu zhēn piàoliang!', vi: 'Bộ quần áo bạn mặc hôm nay thật đẹp!' },
  { key: '钱', text: '我忘了带钱，可以用手机付吗？', pinyin: 'Wǒ wàng le dài qián, kěyǐ yòng shǒujī fù ma?', vi: 'Tôi quên mang tiền rồi, có thể trả bằng điện thoại không?' },
  { key: '热', text: '夏天天气太热了，我不想出去。', pinyin: 'Xiàtiān tiānqì tài rè le, wǒ bù xiǎng chūqù.', vi: 'Mùa hè thời tiết nóng quá, tôi không muốn ra ngoài.' },
  { key: '商场', text: '星期六妈妈带我去大商场买衣服。', pinyin: 'Xīngqīliù māma dài wǒ qù dà shāngchǎng mǎi yīfu.', vi: 'Thứ Bảy mẹ dẫn tôi đi trung tâm thương mại lớn mua quần áo.' },
  { key: '商店', text: '学校旁边有一个小商店。', pinyin: 'Xuéxiào pángbiān yǒu yígè xiǎo shāngdiàn.', vi: 'Bên cạnh trường học có một cửa hàng nhỏ.' },
  { key: '上课', text: '八点了，同学们快进教室上课吧。', pinyin: 'Bā diǎn le, tóngxuémen kuài jìn jiàoshì shàngkè ba.', vi: '8 giờ rồi, các bạn mau vào lớp học đi.' },
  { key: '手机', text: '晚上睡觉前不要看太久手机。', pinyin: 'Wǎnshàng shuìjiào qián búyào kàn tài jiǔ shǒujī.', vi: 'Trước khi đi ngủ buổi tối đừng xem điện thoại quá lâu.' },
  { key: '书', text: '桌子上放着三本汉语书。', pinyin: 'Zhuōzi shàng fàngzhe sān běn Hànyǔ shū.', vi: 'Trên bàn đặt ba quyển sách tiếng Trung.' },
  { key: '书包', text: '你的新书包是什么颜色的？', pinyin: 'Nǐ de xīn shūbāo shì shénme yánsè de?', vi: 'Cặp sách mới của bạn màu gì thế?' },
  { key: '书店', text: '下午我想去书店买一本词典。', pinyin: 'Xiàwǔ wǒ xiǎng qù shūdiàn mǎi yì běn cídiǎn.', vi: 'Buổi chiều tôi muốn đi hiệu sách mua một quyển từ điển.' },
  { key: '水', text: '天气很干，你要多喝一点儿水。', pinyin: 'Tiānqì hěn gān, nǐ yào duō hē yìdiǎnr shuǐ.', vi: 'Thời tiết rất khô, bạn nên uống thêm chút nước.' },
  { key: '水果', text: '爸爸买了很多新鲜的水果回家。', pinyin: 'Bàba mǎi le hěn duō xīnxiān de shuǐguǒ huíjiā.', vi: 'Bố mua rất nhiều trái cây tươi mang về nhà.' },
  { key: '睡觉', text: '晚上十点半我就上床睡觉了。', pinyin: 'Wǎnshàng shí diǎn bàn wǒ jiù shàngchuáng shuìjiào le.', vi: '10 giờ rưỡi tối là tôi đã lên giường đi ngủ rồi.' },
  { key: '天气', text: '今天的天气非常好，不冷也不热。', pinyin: 'Jīntiān de tiānqì fēicháng hǎo, bù lěng yě bú rè.', vi: 'Thời tiết hôm nay rất đẹp, không lạnh cũng không nóng.' },
  { key: '图书馆', text: '放学后我喜欢在图书馆复习功课。', pinyin: 'Fàngxué hòu wǒ xǐhuan zài túshūguǎn fùxí gōngkè.', vi: 'Sau khi tan học tôi thích ôn bài ở thư viện.' },
  { key: '晚饭', text: '今天晚饭我们全家在饭店吃。', pinyin: 'Jīntiān wǎnfàn wǒmen quánjiā zài fàndiàn chī.', vi: 'Bữa tối hôm nay cả nhà chúng tôi ăn ở nhà hàng.' },
  { key: '洗手间', text: '请问，洗手间在左边还是右边？', pinyin: 'Qǐngwèn, xǐshǒujiān zài zuǒbian háishi yòubian?', vi: 'Xin hỏi, nhà vệ sinh ở bên trái hay bên phải?' },
  { key: '下雨', text: '外面下雨了，你出门记得带伞。', pinyin: 'Wàimiàn xiàyǔ le, nǐ chūmén jìde dài sǎn.', vi: 'Ngoài trời đang mưa, bạn ra ngoài nhớ mang ô nhé.' },
  { key: '写', text: '我每天晚上练习写二十个汉字。', pinyin: 'Wǒ měitiān wǎnshàng liànxí xiě èrshí gè Hànzì.', vi: 'Mỗi tối tôi luyện viết 20 chữ Hán.' },
  { key: '休息', text: '你工作了三个小时了，快休息一下吧。', pinyin: 'Nǐ gōngzuò le sān gè xiǎoshí le, kuài xiūxi yíxià ba.', vi: 'Bạn đã làm việc 3 tiếng rồi, mau nghỉ ngơi một chút đi.' },
  { key: '学生', text: '我们学校有很多外国学生。', pinyin: 'Wǒmen xuéxiào yǒu hěn duō wàiguó xuésheng.', vi: 'Trường chúng tôi có rất nhiều du học sinh nước ngoài.' },
  { key: '学校', text: '我家离学校很近，走路只要十分钟。', pinyin: 'Wǒ jiā lí xuéxiào hěn jìn, zǒulù zhǐyào shí fēnzhōng.', vi: 'Nhà tôi rất gần trường, đi bộ chỉ mất 10 phút.' },
  { key: '衣服', text: '这件蓝色的衣服非常合身。', pinyin: 'Zhè jiàn lánsè de yīfu fēicháng héshēn.', vi: 'Chiếc áo màu xanh dương này rất vừa vặn.' },
  { key: '医生', text: '医生说我多喝水、多休息就会好。', pinyin: 'Yīshēng shuō wǒ duō hē shuǐ, duō xiūxi jiù huì hǎo.', vi: 'Bác sĩ nói tôi uống nhiều nước, nghỉ ngơi nhiều là sẽ khỏi.' },
  { key: '医院', text: '前面的路口往右走就是医院。', pinyin: 'Qiánmiàn de lùkǒu wǎng yòu zǒu jiùshì yīyuàn.', vi: 'Ngã tư phía trước rẽ phải là tới bệnh viện.' },
  { key: '早饭', text: '不管多忙，每天都要吃早饭。', pinyin: 'Bùguǎn duō máng, měitiān dōu yào chī zǎofàn.', vi: 'Dù bận đến đâu, mỗi ngày đều phải ăn sáng.' },
  { key: '中国', text: '我以后想去中国旅游和学习。', pinyin: 'Wǒ yǐhòu xiǎng qù Zhōngguó lǚyóu hé xuéxí.', vi: 'Sau này tôi muốn đến Trung Quốc du lịch và học tập.' },
  { key: '桌子', text: '请把杯子放在那张桌子上。', pinyin: 'Qǐng bǎ bēizi fàng zài nà zhāng zhuōzi shàng.', vi: 'Xin hãy đặt chiếc cốc lên cái bàn kia.' },
  { key: '走路', text: '天气很好，我们走路去公园吧。', pinyin: 'Tiānqì hěn hǎo, wǒmen zǒulù qù gōngyuán ba.', vi: 'Thời tiết đẹp quá, chúng ta đi bộ đến công viên đi.' },
];

// Deterministic PRNG so each exam has consistent questions per seed
function seededPick(arr, seed) {
  let s = seed >>> 0;
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Varied dialogue templates for Listening Part 3 so questions feel fresh and conversational
function makeVariedDialogue(w, idx) {
  const templates = [
    {
      lines: [
        { speaker: '男', text: `请问，“${w.hanzi}”在汉语里是什么意思？`, pinyin: `Qǐngwèn, “${w.pinyin}” zài Hànyǔ lǐ shì shénme yìsi?` },
        { speaker: '女', text: `这个词的意思是“${w.vi}”。`, pinyin: `Zhège cí de yìsi shì “${w.vi}”.` },
      ],
      question: `Từ "${w.hanzi}" (${w.pinyin}) có nghĩa là gì?`,
    },
    {
      lines: [
        { speaker: '女', text: `老师今天教了一个新词：“${w.hanzi}”。`, pinyin: `Lǎoshī jīntiān jiāo le yígè xīncí: “${w.pinyin}”.` },
        { speaker: '男', text: `我知道！就是“${w.vi}”，对不对？`, pinyin: `Wǒ zhīdào! Jiùshì “${w.vi}”, duìbuduì?` },
      ],
      question: `Theo đoạn hội thoại, "${w.hanzi}" có nghĩa là gì?`,
    },
    {
      lines: [
        { speaker: '男', text: `这个汉字“${w.hanzi}”我老是忘，怎么读？`, pinyin: `Zhège Hànzì “${w.pinyin}” wǒ lǎoshì wàng, zěnme dú?` },
        { speaker: '女', text: `读作 ${w.pinyin}，意思是“${w.vi}”。`, pinyin: `Dúzuò ${w.pinyin}, yìsi shì “${w.vi}”.` },
      ],
      question: `Nghĩa tiếng Việt đúng của "${w.hanzi}" là gì?`,
    },
    {
      lines: [
        { speaker: '女', text: `你记住了吗？“${w.hanzi}”是${w.pos}。`, pinyin: `Nǐ jìzhù le ma? “${w.pinyin}” shì ${w.pos}.` },
        { speaker: '男', text: `记住了，它就是“${w.vi}”的意思！`, pinyin: `Jìzhù le, tā jiùshì “${w.vi}” de yìsi!` },
      ],
      question: `Chọn nghĩa đúng của từ "${w.hanzi}" (${w.pos}):`,
    },
    {
      lines: [
        { speaker: '男', text: `我刚在书上看到“${w.hanzi}”这个词。`, pinyin: `Wǒ gāng zài shū shàng kàndào “${w.pinyin}” zhège cí.` },
        { speaker: '女', text: `很常用呀，意思是“${w.vi}”。`, pinyin: `Hěn chángyòng ya, yìsi shì “${w.vi}”.` },
      ],
      question: `Từ "${w.hanzi}" trong sách có nghĩa là gì?`,
    },
  ];
  return templates[idx % templates.length];
}

function buildExamFromPools({
  id,
  code,
  title,
  subtitle,
  level,
  milestoneWords,
  accent,
  seed,
  primaryWords,
  fallbackPool,
  priorityHanziSet = new Set(),
  isMixedSalad = false,
}) {
  // Interleave forgotten/weak words with random pool words so every shuffle feels genuinely fresh
  // instead of clumping all forgotten words at Câu 1-5 & Câu 11-15.
  const baseShuffled = seededPick(primaryWords, seed + 23);
  let prioritizedWords = baseShuffled;
  if (priorityHanziSet.size > 0) {
    const prioWords = seededPick(
      primaryWords.filter((w) => priorityHanziSet.has(w.hanzi)),
      seed + 2
    );
    const nonPrioWords = seededPick(
      primaryWords.filter((w) => !priorityHanziSet.has(w.hanzi)),
      seed + 3
    );
    // Mix up to 2 priority words per 5-question block, then shuffle each 5-word block
    const mixed = [];
    let pi = 0;
    let ni = 0;
    while (mixed.length < Math.max(20, primaryWords.length) && (pi < prioWords.length || ni < nonPrioWords.length)) {
      const block = [];
      for (let k = 0; k < 2 && pi < prioWords.length; k += 1) {
        block.push(prioWords[pi]);
        pi += 1;
      }
      while (block.length < 5 && ni < nonPrioWords.length) {
        block.push(nonPrioWords[ni]);
        ni += 1;
      }
      mixed.push(...seededPick(block, seed + mixed.length * 19 + 7));
    }
    prioritizedWords = mixed.length ? mixed : baseShuffled;
  }

  const emojiWords = prioritizedWords.filter((w) => WORD_EMOJI[w.hanzi]);
  const fallbackEmojiPool = fallbackPool.filter((w) => WORD_EMOJI[w.hanzi]);
  const rawP1Pool = emojiWords.length >= 10
    ? emojiWords
    : [...emojiWords, ...fallbackEmojiPool.filter((w) => !emojiWords.some((e) => e.hanzi === w.hanzi))];
  const p1Pool = seededPick(rawP1Pool, seed + 41);

  // Listening Part 1 (1-5 T/F)
  const lPart1 = Array.from({ length: 5 }, (_, i) => {
    const w = p1Pool[i % p1Pool.length];
    const isTrue = (i + seed) % 2 === 0;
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
      vocabWord: w,
      explain: isTrue
        ? `${w.hanzi} (${w.pinyin}) nghĩa là "${w.vi}" — Khớp với hình.`
        : `Audio đọc "${other.hanzi}" (${other.vi}), còn hình là "${w.vi}" (${w.hanzi}) — Sai.`,
    };
  });

  // Reading Part 1 (21-25 T/F)
  const rPart1 = Array.from({ length: 5 }, (_, i) => {
    const w = p1Pool[(i + 5) % p1Pool.length];
    const isTrue = (i + seed + 1) % 2 === 0;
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
      vocabWord: w,
      explain: isTrue
        ? `${w.hanzi} (${w.pinyin}) = ${w.vi} — Đúng.`
        : `${other.hanzi} là "${other.vi}", không phải "${w.vi}" (${w.hanzi}) — Sai.`,
    };
  });

  // Sentence pool: interleave priority sentences + in-pool sentences + remaining sentences so each shuffle is distinct
  const primaryHanziSet = new Set(primaryWords.map((w) => w.hanzi));
  const superPrioritySentences = priorityHanziSet.size
    ? seededPick(SENTENCE_TEMPLATES.filter((s) => priorityHanziSet.has(s.key)), seed + 5)
    : [];
  const inPoolSentences = seededPick(
    SENTENCE_TEMPLATES.filter((s) => primaryHanziSet.has(s.key) && !priorityHanziSet.has(s.key)),
    seed + 7
  );
  const restSentences = seededPick(
    SENTENCE_TEMPLATES.filter((s) => !primaryHanziSet.has(s.key)),
    seed + 11
  );
  // Mix up to 2 priority sentences into the first 10 in-pool sentences and shuffle them
  const leadChunk = seededPick(
    [...superPrioritySentences.slice(0, 3), ...inPoolSentences.slice(0, 12)],
    seed + 29
  );
  const allSentences = [
    ...leadChunk,
    ...superPrioritySentences.slice(3),
    ...inPoolSentences.slice(12),
    ...restSentences,
  ];

  const lookupVocab = (hanzi) => vocab500.find((v) => v.hanzi === hanzi) || null;

  // Listening Part 2 (6-10 MC)
  const lPart2 = Array.from({ length: 5 }, (_, i) => {
    const target = allSentences[i % allSentences.length];
    const distractors = seededPick(
      allSentences.filter((s) => s.text !== target.text && s.vi !== target.vi),
      seed + i * 13 + 3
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
      vocabWord: lookupVocab(target.key),
      explain: `${target.text} (${target.pinyin}) = "${target.vi}".`,
    };
  });

  // Listening Part 3 (11-15 Dialogue: word meaning & usage in context)
  const lPart3 = Array.from({ length: 5 }, (_, i) => {
    const w = prioritizedWords[i % prioritizedWords.length];
    const wrong = seededPick(
      fallbackPool.filter((x) => x.hanzi !== w.hanzi && x.vi !== w.vi),
      seed + i * 17 + 9
    ).slice(0, 3);
    const dlg = makeVariedDialogue(w, i + seed);
    return {
      id: `${id}-l${11 + i}`,
      num: 11 + i,
      type: 'dialogue',
      lines: dlg.lines,
      question: dlg.question,
      options: [w.vi, ...wrong.map((x) => x.vi)],
      answer: 0,
      vocabWord: w,
      explain: `${w.hanzi} (${w.pinyin}) — ${w.pos}: ${w.vi}.`,
    };
  });

  // Listening Part 4 (16-20 Dialogue Q)
  const lPart4 = Array.from({ length: 5 }, (_, i) => {
    const s = allSentences[(i + 5) % allSentences.length];
    const distractors = seededPick(
      allSentences.filter((x) => x.text !== s.text && x.vi !== s.vi),
      seed + i * 31 + 5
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
      vocabWord: lookupVocab(s.key),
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
      vocabWord: lookupVocab(item.key),
      explain: `${item.text} = "${item.vi}".`,
    })),
  };

  // Reading Part 3 (31-35 Match vocab word to meaning/POS A-E)
  const rp3Words = prioritizedWords.slice(5, 10);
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
      vocabWord: w,
      explain: `${w.hanzi} (${w.pinyin}) = ${w.vi} (${w.pos}).`,
    })),
  };

  // Reading Part 4 (36-40 Fill in the blank A-F)
  // Pick 5 sentences with distinct keys so bank A-E has no duplicate words
  const rp4Pool = [];
  const usedRp4Keys = new Set();
  for (let idx = 15; idx < allSentences.length && rp4Pool.length < 5; idx += 1) {
    const s = allSentences[idx];
    if (!usedRp4Keys.has(s.key) && s.text.includes(s.key)) {
      usedRp4Keys.add(s.key);
      rp4Pool.push(s);
    }
  }
  const extraDistractor =
    prioritizedWords.find((w) => !usedRp4Keys.has(w.hanzi)) ||
    fallbackPool.find((w) => !usedRp4Keys.has(w.hanzi)) ||
    prioritizedWords[0];

  const fKeys = ['A', 'B', 'C', 'D', 'E', 'F'];
  const rp4Words = rp4Pool.map((s) => lookupVocab(s.key) || { hanzi: s.key, pinyin: '' });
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
      vocabWord: lookupVocab(s.key),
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
    isMixedSalad,
    durationMinutes: 35,
    passingScore: 120,
    listening: { part1: lPart1, part2: lPart2, part3: lPart3, part4: lPart4 },
    reading: { part1: rPart1, part2: rPart2, part3: rPart3, part4: rPart4 },
  };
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
  const fallbackPool = vocab500.slice(0, Math.max(milestoneWords, endIdx));

  return buildExamFromPools({
    id,
    code,
    title,
    subtitle,
    level,
    milestoneWords,
    accent,
    seed,
    primaryWords: stageWords,
    fallbackPool,
  });
}

const SALAD_ACCENTS = [
  '#FACC15', '#4ADE80', '#38BDF8', '#C084FC',
  '#FB923C', '#2DD4BF', '#F472B6', '#A78BFA',
  '#FBBF24', '#34D399', '#60A5FA', '#FB7185',
];

/**
 * Build a cumulative "Trộn Gỏi" exam pulling from ALL words 1..poolCount,
 * optionally boosting the user's forgotten words so they get extra practice!
 */
export function buildMixedSaladExam({
  index = 1,
  poolCount = 100,
  seed = 777,
  priorityHanziList = [],
  isCustomShuffle = false,
  batchNumber = 1,
}) {
  const clampedPool = Math.max(20, Math.min(vocab500.length, poolCount));
  const cumulativeWords = vocab500.slice(0, clampedPool);
  const accent = SALAD_ACCENTS[(index - 1) % SALAD_ACCENTS.length];
  const prioritySet = new Set(priorityHanziList);
  const hasPriority = prioritySet.size > 0;

  return {
    ...buildExamFromPools({
      id: isCustomShuffle ? `mixed-salad-live-${seed}` : `mixed-salad-slot-${index}`,
      code: isCustomShuffle ? 'GỎI-LIVE' : `GỎI-${String(index).padStart(2, '0')}`,
      title: isCustomShuffle
        ? `Đề Trộn Gỏi Ngẫu Nhiên #${seed % 1000}`
        : `Đề Trộn Gỏi #${index} (${clampedPool} từ đã gom)`,
      subtitle: hasPriority
        ? `Gom ${clampedPool} từ + Cài xen ${prioritySet.size} từ hay quên • 40 câu đa ngữ cảnh`
        : `Gom toàn bộ từ 1–${clampedPool} • Trộn câu văn phong phú • 40 câu chuẩn HSK 1`,
      level: `Gom ${clampedPool} từ${batchNumber > 1 ? ` • Đợt #${batchNumber}` : ''}`,
      milestoneWords: clampedPool,
      accent,
      seed,
      primaryWords: cumulativeWords,
      fallbackPool: cumulativeWords,
      priorityHanziSet: prioritySet,
      isMixedSalad: true,
    }),
    batchNumber,
  };
}

/**
 * Build a full dozen (12) of varied cumulative "Trộn Gỏi" exams from 1..poolCount.
 */
export function buildDozenMixedExams(poolCount = 100, seedOffset = 0, priorityHanziList = []) {
  const clampedPool = Math.max(20, Math.min(vocab500.length, poolCount));
  return Array.from({ length: 12 }, (_, idx) =>
    buildMixedSaladExam({
      index: idx + 1,
      poolCount: clampedPool,
      seed: 9001 + idx * 137 + seedOffset * 1997,
      priorityHanziList,
      batchNumber: seedOffset + 1,
    })
  );
}
