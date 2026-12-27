import { HSK1_3_0_EXAMS } from './exams30.js';

const HSK1_CORE_EXAMS = [
  {
    "id": "exam-1",
    "title": "Đề 1: Chào hỏi, Tên tuổi & Gia đình",
    "level": "HSK 1 • Cơ bản",
    "accent": "#FFE600",
    "listening": [
      {
        "id": "e1-l1",
        "audioText": "你好，我叫大卫。",
        "pinyin": "Nǐ hǎo, wǒ jiào Dàwèi.",
        "options": [
          "Tạm biệt, hẹn gặp lại ngày mai.",
          "Xin chào, tôi tên là Đại Vệ.",
          "Tôi là giáo viên tiếng Trung.",
          "Cảm ơn bạn rất nhiều."
        ],
        "answer": 1,
        "explain": "你好 (Nǐ hǎo) = Xin chào; 我叫... (Wǒ jiào...) = Tôi tên là..."
      },
      {
        "id": "e1-l2",
        "audioText": "她是我妈妈，她是医生。",
        "pinyin": "Tā shì wǒ māma, tā shì yīshēng.",
        "options": [
          "Bố tôi là giáo viên.",
          "Chị gái tôi là học sinh.",
          "Em trai tôi ở nhà.",
          "Mẹ tôi là bác sĩ."
        ],
        "answer": 3,
        "explain": "妈妈 (māma) = Mẹ; 医生 (yīshēng) = Bác sĩ."
      },
      {
        "id": "e1-l3",
        "audioText": "请问，你是中国人吗？",
        "pinyin": "Qǐngwèn, nǐ shì Zhōngguórén ma?",
        "options": [
          "Xin hỏi, bạn là người Trung Quốc phải không?",
          "Xin hỏi, dạo này sức khỏe của bạn có tốt không?",
          "Xin hỏi, chiều nay bạn định đi đến chỗ nào vậy?",
          "Xin hỏi, năm nay em trai của bạn mấy tuổi rồi?"
        ],
        "answer": 0,
        "explain": "请问 (Qǐngwèn) = Xin hỏi; 中国人 (Zhōngguórén) = Người Trung Quốc; 吗 (ma) = không?."
      },
      {
        "id": "e1-l4",
        "audioText": "我家有四口人。",
        "pinyin": "Wǒ jiā yǒu sì kǒu rén.",
        "options": [
          "Nhà tôi có 3 người.",
          "Nhà tôi có 5 người.",
          "Nhà tôi có 4 người.",
          "Tôi sống một mình."
        ],
        "answer": 2,
        "explain": "四口人 (sì kǒu rén) = 4 người (口 là lượng từ dùng cho thành viên gia đình)."
      }
    ],
    "speaking": [
      {
        "id": "e1-s1",
        "hanzi": "你好，很高兴认识你",
        "pinyin": "Nǐ hǎo, hěn gāoxìng rènshi nǐ",
        "meaning": "Xin chào, rất vui được làm quen với bạn",
        "keywords": [
          "你好",
          "高兴",
          "认识"
        ]
      },
      {
        "id": "e1-s2",
        "hanzi": "我是越南人，我学习汉语",
        "pinyin": "Wǒ shì Yuènánrén, wǒ xuéxí Hànyǔ",
        "meaning": "Tôi là người Việt Nam, tôi học tiếng Hán",
        "keywords": [
          "越南",
          "学习",
          "汉语"
        ]
      },
      {
        "id": "e1-s3",
        "hanzi": "谢谢你，不客气",
        "pinyin": "Xièxie nǐ, bú kèqi",
        "meaning": "Cảm ơn bạn, đừng khách sáo",
        "keywords": [
          "谢谢",
          "不客气"
        ]
      }
    ],
    "reading": [
      {
        "id": "e1-r1",
        "prompt": "Chọn nghĩa đúng của câu: 「我不是老师，我是学生。」",
        "pinyin": "Wǒ bú shì lǎoshī, wǒ shì xuésheng.",
        "options": [
          "Tôi là giáo viên dạy tiếng Hán, không phải học sinh.",
          "Bạn là học sinh mới của lớp tiếng Hán phải không?",
          "Tôi không phải giáo viên, tôi là học sinh.",
          "Giáo viên tiếng Trung ở trường tôi rất tốt bụng."
        ],
        "answer": 2,
        "explain": "不是 (bú shì) = không phải; 老师 (lǎoshī) = giáo viên; 学生 (xuésheng) = học sinh."
      },
      {
        "id": "e1-r2",
        "prompt": "Điền từ thích hợp: 「他叫什么___？」 (Anh ấy tên là gì?)",
        "pinyin": "Tā jiào shénme ___?",
        "options": [
          "名字 (míngzi)",
          "朋友 (péngyou)",
          "医院 (yīyuàn)",
          "苹果 (píngguǒ)"
        ],
        "answer": 0,
        "explain": "叫什么名字 (jiào shénme míngzi) = tên là gì?"
      },
      {
        "id": "e1-r3",
        "prompt": "Đọc đoạn: 「我爸爸今年五十岁，我哥哥二十二岁。」 — Bố bao nhiêu tuổi?",
        "pinyin": "Wǒ bàba jīnnián wǔshí suì, wǒ gēge èrshí-èr suì.",
        "options": [
          "22 tuổi",
          "40 tuổi",
          "55 tuổi",
          "50 tuổi"
        ],
        "answer": 3,
        "explain": "爸爸今年五十岁 = Bố năm nay 50 (五十) tuổi."
      }
    ],
    "writing": [
      {
        "id": "e1-w1",
        "type": "arrange",
        "meaning": "Tôi rất yêu bố mẹ tôi.",
        "words": [
          "爸爸妈妈",
          "我",
          "爱",
          "很"
        ],
        "answer": "我很爱爸爸妈妈",
        "pinyin": "Wǒ hěn ài bàba māma.",
        "explain": "Cấu trúc: Chủ ngữ (我) + Phó từ mức độ (很) + Động từ (爱) + Tân ngữ (爸爸妈妈)."
      },
      {
        "id": "e1-w2",
        "type": "arrange",
        "meaning": "Cô ấy là bạn tốt của tôi.",
        "words": [
          "好朋友",
          "是",
          "她",
          "我的"
        ],
        "answer": "她是我的好朋友",
        "pinyin": "Tā shì wǒ de hǎo péngyou.",
        "explain": "Cấu trúc: 她 + 是 + 我的 + 好朋友."
      },
      {
        "id": "e1-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Tôi tên là...\" (chỉ cần 2 chữ: Tôi gọi/tên)",
        "placeholder": "VD: 我叫 hoặc wo jiao",
        "accepted": [
          "我叫",
          "wojiao",
          "wǒjiào",
          "wo jiao"
        ],
        "displayAnswer": "我叫 (wǒ jiào)",
        "explain": "Để giới thiệu tên trong HSK 1, ta dùng 我叫 + Tên."
      }
    ]
  },
  {
    "id": "exam-2",
    "title": "Đề 2: Thời gian, Ngày tháng & Mua sắm",
    "level": "HSK 1 • Thực chiến",
    "accent": "#38BDF8",
    "listening": [
      {
        "id": "e2-l1",
        "audioText": "现在几点了？现在八点十分。",
        "pinyin": "Xiànzài jǐ diǎn le? Xiànzài bā diǎn shí fēn.",
        "options": [
          "Bây giờ là 10 giờ 8 phút.",
          "Bây giờ là 8 giờ 10 phút.",
          "Bây giờ là 7 giờ rưỡi.",
          "Ngày mai 8 giờ đi làm."
        ],
        "answer": 1,
        "explain": "八点十分 (bā diǎn shí fēn) = 8 giờ 10 phút."
      },
      {
        "id": "e2-l2",
        "audioText": "这个杯子多少钱？二十五块。",
        "pinyin": "Zhège bēizi duōshao qián? Èrshíwǔ kuài.",
        "options": [
          "Cái cốc này giá 15 tệ.",
          "Quyển sách này giá 25 tệ.",
          "Quả táo này giá 5 tệ.",
          "Cái cốc này giá 25 tệ."
        ],
        "answer": 3,
        "explain": "杯子 (bēizi) = cái cốc; 多少钱 (duōshao qián) = bao nhiêu tiền; 二十五块 = 25 tệ."
      },
      {
        "id": "e2-l3",
        "audioText": "今天是星期五，明天我不工作。",
        "pinyin": "Jīntiān shì Xīngqīwǔ, míngtiān wǒ bù gōngzuò.",
        "options": [
          "Hôm nay là thứ Hai, ngày mai tôi phải đến công ty sớm.",
          "Hôm nay là thứ Sáu, ngày mai tôi không làm việc.",
          "Hôm nay là Chủ Nhật, ngày mai tôi ở nhà nghỉ ngơi thôi.",
          "Hôm qua là thứ Năm, tôi đã đi siêu thị mua sắm đồ ăn."
        ],
        "answer": 1,
        "explain": "星期五 (Xīngqīwǔ) = Thứ Sáu; 不工作 (bù gōngzuò) = không làm việc."
      }
    ],
    "speaking": [
      {
        "id": "e2-s1",
        "hanzi": "这个苹果多少钱",
        "pinyin": "Zhège píngguǒ duōshao qián",
        "meaning": "Quả táo này bao nhiêu tiền?",
        "keywords": [
          "苹果",
          "多少",
          "钱"
        ]
      },
      {
        "id": "e2-s2",
        "hanzi": "我每天早上六点起床",
        "pinyin": "Wǒ měitiān zǎoshang liù diǎn qǐchuáng",
        "meaning": "Mỗi sáng tôi dậy lúc 6 giờ",
        "keywords": [
          "每天",
          "早上",
          "六点"
        ]
      }
    ],
    "reading": [
      {
        "id": "e2-r1",
        "prompt": "Chọn đáp án đúng: 「我想买一件新衣服。」",
        "pinyin": "Wǒ xiǎng mǎi yí jiàn xīn yīfu.",
        "options": [
          "Tôi muốn bán chiếc điện thoại cũ.",
          "Tôi đang xem phim ở nhà.",
          "Tôi muốn mua một bộ quần áo mới.",
          "Quần áo này đắt quá."
        ],
        "answer": 2,
        "explain": "想买 (xiǎng mǎi) = muốn mua; 新衣服 (xīn yīfu) = quần áo mới."
      },
      {
        "id": "e2-r2",
        "prompt": "Điền từ: 「昨天是十月十号，___是十月十一号。」",
        "pinyin": "Zuótiān shì shí yuè shí hào, ___ shì shí yuè shíyī hào.",
        "options": [
          "今天 (jīntiān)",
          "明年 (míngnián)",
          "上午 (shàngwǔ)",
          "一点 (yìdiǎn)"
        ],
        "answer": 0,
        "explain": "昨天 (Hôm qua) là 10/10, vậy 今天 (Hôm nay) là 11/10."
      }
    ],
    "writing": [
      {
        "id": "e2-w1",
        "type": "arrange",
        "meaning": "Ngày mai tôi đi cửa hàng mua sách.",
        "words": [
          "去商店",
          "买书",
          "我",
          "明天"
        ],
        "answer": "明天我去商店买书",
        "pinyin": "Míngtiān wǒ qù shāngdiàn mǎi shū.",
        "explain": "Thời gian (明天) có thể đứng đầu câu -> Chủ ngữ (我) -> Đi đâu (去商店) -> Làm gì (买书)."
      },
      {
        "id": "e2-w2",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Bao nhiêu tiền?\"",
        "placeholder": "VD: 多少钱 hoặc duoshao qian",
        "accepted": [
          "多少钱",
          "duoshaoqian",
          "duōshaoqián",
          "duoshao qian"
        ],
        "displayAnswer": "多少钱 (duōshao qián)",
        "explain": "Cụm hỏi giá kinh điển khi đi mua sắm ở Trung Quốc: 多少钱!"
      }
    ]
  },
  {
    "id": "exam-3",
    "title": "Đề 3: Ăn uống, Thời tiết & Đi lại",
    "level": "HSK 1 • Tổng hợp",
    "accent": "#4ADE80",
    "listening": [
      {
        "id": "e3-l1",
        "audioText": "今天天气太热了，我们喝茶吧。",
        "pinyin": "Jīntiān tiānqì tài rè le, wǒmen hē chá ba.",
        "options": [
          "Hôm nay trời nóng quá, chúng ta uống trà đi.",
          "Hôm nay trời lạnh quá, chúng ta vào quán ăn cơm nhé.",
          "Ngày mai trời sẽ mưa to lắm, chúng ta ở nhà xem phim.",
          "Thời tiết hôm nay rất mát mẻ, tôi muốn uống cà phê."
        ],
        "answer": 0,
        "explain": "天气太热了 (tiānqì tài rè le) = thời tiết nóng quá; 喝茶 (hē chá) = uống trà."
      },
      {
        "id": "e3-l2",
        "audioText": "我坐出租车去火车站。",
        "pinyin": "Wǒ zuò chūzūchē qù huǒchēzhàn.",
        "options": [
          "Tôi đi bộ đến trường học.",
          "Tôi ngồi máy bay đi Bắc Kinh.",
          "Tôi đi taxi đến ga tàu hỏa.",
          "Tôi lái xe đi làm."
        ],
        "answer": 2,
        "explain": "坐出租车 (zuò chūzūchē) = đi xe taxi; 火车站 (huǒchēzhàn) = ga tàu hỏa."
      },
      {
        "id": "e3-l3",
        "audioText": "桌子上有一台电脑和两本书。",
        "pinyin": "Zhuōzi shàng yǒu yì tái diànnǎo hé liǎng běn shū.",
        "options": [
          "Dưới cái ghế kia có 1 con mèo nhỏ và 2 cái cốc.",
          "Trên bàn có 1 cái máy tính và 2 quyển sách.",
          "Trong phòng học có 2 cái bàn lớn và 3 cái ghế.",
          "Tôi đang dùng chiếc máy tính mới để làm việc."
        ],
        "answer": 1,
        "explain": "桌子上 (trên bàn) + 一台电脑 (1 máy tính) + 两本书 (2 quyển sách)."
      }
    ],
    "speaking": [
      {
        "id": "e3-s1",
        "hanzi": "我想吃中国菜",
        "pinyin": "Wǒ xiǎng chī Zhōngguócài",
        "meaning": "Tôi muốn ăn món Trung Quốc",
        "keywords": [
          "想",
          "吃",
          "中国菜"
        ]
      },
      {
        "id": "e3-s2",
        "hanzi": "请问，火车站在哪儿",
        "pinyin": "Qǐngwèn, huǒchēzhàn zài nǎr",
        "meaning": "Xin hỏi, ga tàu hỏa ở đâu?",
        "keywords": [
          "火车站",
          "在哪"
        ]
      }
    ],
    "reading": [
      {
        "id": "e3-r1",
        "prompt": "Chọn câu trả lời hợp lý cho: 「你会写汉字吗？」 (Bạn biết viết chữ Hán không?)",
        "pinyin": "Nǐ huì xiě Hànzì ma?",
        "options": [
          "今天星期三，我们去学校学习。 (Hôm nay thứ Tư, chúng tôi đi học.)",
          "这个苹果十块钱，不太贵。 (Quả táo này 10 tệ, không đắt lắm.)",
          "我在医院工作，她是我的同学。 (Tôi làm ở bệnh viện, cô ấy là bạn học.)",
          "我会写，但是不太好。 (Tôi biết viết, nhưng chưa đẹp lắm.)"
        ],
        "answer": 3,
        "explain": "Câu hỏi dùng 会...吗 (biết làm gì không) -> trả lời bằng 会 / 不会."
      },
      {
        "id": "e3-r2",
        "prompt": "Từ nào chỉ phương tiện giao thông?",
        "pinyin": "Chọn từ đúng:",
        "options": [
          "水果 (shuǐguǒ)",
          "飞机 (fēijī)",
          "天气 (tiānqì)",
          "睡觉 (shuìjiào)"
        ],
        "answer": 1,
        "explain": "飞机 (fēijī) = Máy bay."
      }
    ],
    "writing": [
      {
        "id": "e3-w1",
        "type": "arrange",
        "meaning": "Tôi thích ăn cơm rang và uống nước.",
        "words": [
          "喝水",
          "喜欢",
          "吃米饭",
          "我",
          "和"
        ],
        "answer": "我喜欢吃米饭和喝水",
        "pinyin": "Wǒ xǐhuan chī mǐfàn hé hē shuǐ.",
        "explain": "Chủ ngữ (我) + 喜欢 + Hành động 1 (吃米饭) + 和 + Hành động 2 (喝水)."
      },
      {
        "id": "e3-w2",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Không sao / Đừng bận tâm\" (Méi guānxi)",
        "placeholder": "VD: 没关系 hoặc mei guanxi",
        "accepted": [
          "没关系",
          "meiguanxi",
          "méiguānxi",
          "mei guanxi"
        ],
        "displayAnswer": "没关系 (méi guānxi)",
        "explain": "没关系 (méi guānxi) là câu giao tiếp cực kỳ phổ biến khi ai đó xin lỗi."
      }
    ]
  },
  {
    "id": "exam-4",
    "title": "Đề 4: Trường học, Học tập & Công việc",
    "level": "HSK 1 • Mở rộng",
    "accent": "#C084FC",
    "listening": [
      {
        "id": "e4-l1",
        "audioText": "我在学校学习汉语。",
        "pinyin": "Wǒ zài xuéxiào xuéxí Hànyǔ.",
        "options": [
          "Tôi làm bác sĩ ở bệnh viện gần nhà.",
          "Tôi đang đọc sách tiếng Trung ở nhà.",
          "Tôi đến cửa hàng mua vài quyển sách.",
          "Tôi học tiếng Hán ở trường học."
        ],
        "answer": 3,
        "explain": "在学校 (zài xuéxiào) = ở trường học; 学习汉语 (xuéxí Hànyǔ) = học tiếng Hán."
      },
      {
        "id": "e4-l2",
        "audioText": "我的同学都会说一点儿汉语。",
        "pinyin": "Wǒ de tóngxué dōu huì shuō yìdiǎnr Hànyǔ.",
        "options": [
          "Bạn học của tôi đều biết nói một chút tiếng Hán.",
          "Bạn học của tôi đều không biết nói một chút tiếng Hán nào.",
          "Giáo viên tiếng Hán của chúng tôi là người Trung Quốc.",
          "Mỗi ngày tôi đều muốn luyện viết chữ Hán cùng bạn học."
        ],
        "answer": 0,
        "explain": "同学 (tóngxué) = bạn học; 都 (dōu) = đều; 会说一点儿 = biết nói một chút."
      },
      {
        "id": "e4-l3",
        "audioText": "李老师在看书，王医生在医院工作。",
        "pinyin": "Lǐ lǎoshī zài kànshū, Wáng yīshēng zài yīyuàn gōngzuò.",
        "options": [
          "Cô Lý đang xem tivi ở nhà, còn bác sĩ Vương đang ngủ trưa rồi.",
          "Bác sĩ Lý đang nghỉ ngơi ở nhà, còn thầy Vương đi ra ga tàu.",
          "Thầy/Cô Lý đang đọc sách, bác sĩ Vương làm việc ở bệnh viện.",
          "Thầy Lý và bác sĩ Vương đều là bạn học cùng trường đại học."
        ],
        "answer": 2,
        "explain": "在看书 (zài kànshū) = đang đọc sách; 在医院工作 = làm việc ở bệnh viện."
      },
      {
        "id": "e4-l4",
        "audioText": "下午三点我去医院看我的同学。",
        "pinyin": "Xiàwǔ sān diǎn wǒ qù yīyuàn kàn wǒ de tóngxué.",
        "options": [
          "3 giờ sáng tôi dậy sớm để chuẩn bị đi học ở trường.",
          "5 giờ chiều bạn học sẽ đến nhà tôi cùng ăn cơm tối.",
          "3 giờ chiều tôi đến bệnh viện thăm bạn học.",
          "Hôm qua tôi đã đến bệnh viện gần trường để khám bệnh."
        ],
        "answer": 2,
        "explain": "下午三点 (xiàwǔ sān diǎn) = 3 giờ chiều; 看 (kàn) trong ngữ cảnh này là thăm nom."
      }
    ],
    "speaking": [
      {
        "id": "e4-s1",
        "hanzi": "我会说汉语，也会写汉字",
        "pinyin": "Wǒ huì shuō Hànyǔ, yě huì xiě Hànzì",
        "meaning": "Tôi biết nói tiếng Hán, cũng biết viết chữ Hán",
        "keywords": [
          "会",
          "汉语",
          "汉字"
        ]
      },
      {
        "id": "e4-s2",
        "hanzi": "请问，你的同学在哪儿工作",
        "pinyin": "Qǐngwèn, nǐ de tóngxué zài nǎr gōngzuò",
        "meaning": "Xin hỏi, bạn học của bạn làm việc ở đâu?",
        "keywords": [
          "同学",
          "哪儿",
          "工作"
        ]
      },
      {
        "id": "e4-s3",
        "hanzi": "我喜欢在学校看书学习",
        "pinyin": "Wǒ xǐhuan zài xuéxiào kànshū xuéxí",
        "meaning": "Tôi thích đọc sách và học tập ở trường",
        "keywords": [
          "喜欢",
          "学校",
          "学习"
        ]
      }
    ],
    "reading": [
      {
        "id": "e4-r1",
        "prompt": "Chọn nghĩa đúng của câu: 「他认识很多中国朋友，但是他不会读汉字。」",
        "pinyin": "Tā rènshi hěn duō Zhōngguó péngyou, dànshì tā bú huì dú Hànzì.",
        "options": [
          "Anh ấy quen nhiều bạn Trung Quốc, nhưng không biết đọc chữ Hán.",
          "Anh ấy không quen nhiều bạn Trung Quốc, nhưng đọc chữ Hán rất giỏi.",
          "Anh ấy biết đọc rất nhiều chữ Hán, nhưng lại không quen bạn nào.",
          "Bạn Trung Quốc của anh ấy là giáo viên dạy tiếng Hán ở trường đại học."
        ],
        "answer": 0,
        "explain": "认识 (rènshi) = quen biết; 不会读 (bú huì dú) = không biết đọc."
      },
      {
        "id": "e4-r2",
        "prompt": "Điền từ thích hợp: 「我和大卫___是北京的学生。」 (Tôi và Đại Vệ đều là học sinh Bắc Kinh.)",
        "pinyin": "Wǒ hé Dàwèi ___ shì Běijīng de xuésheng.",
        "options": [
          "很 (hěn)",
          "太 (tài)",
          "几 (jǐ)",
          "都 (dōu)"
        ],
        "answer": 3,
        "explain": "Khi chủ ngữ có từ 2 đối tượng trở lên (我和大卫), dùng phó từ 都 (đều) đặt trước động từ 是."
      },
      {
        "id": "e4-r3",
        "prompt": "Chọn câu trả lời khớp với câu hỏi: 「你在医院工作吗？」",
        "pinyin": "Nǐ zài yīyuàn gōngzuò ma?",
        "options": [
          "我今年二十岁，我是大学一年级学生。 (Tôi 20 tuổi, sinh viên năm nhất.)",
          "不是，我在学校工作。 (Không phải, tôi làm việc ở trường học.)",
          "现在已经十点半了，我要去睡觉了。 (Bây giờ 10 rưỡi rồi, tôi đi ngủ đây.)",
          "我要买三个大苹果和两个新杯子。 (Tôi muốn mua 3 quả táo và 2 cái cốc.)"
        ],
        "answer": 1,
        "explain": "Câu hỏi có/không về nơi làm việc -> trả lời 不是 + nơi làm việc đúng."
      }
    ],
    "writing": [
      {
        "id": "e4-w1",
        "type": "arrange",
        "meaning": "Tôi biết nói một chút tiếng Hán.",
        "words": [
          "一点儿",
          "汉语",
          "会",
          "我",
          "说"
        ],
        "answer": "我会说一点儿汉语",
        "pinyin": "Wǒ huì shuō yìdiǎnr Hànyǔ.",
        "explain": "Chủ ngữ (我) + Động từ năng nguyện (会) + Động từ (说) + 一点儿 + Tân ngữ (汉语)."
      },
      {
        "id": "e4-w2",
        "type": "arrange",
        "meaning": "Bố tôi làm việc ở bệnh viện.",
        "words": [
          "工作",
          "在",
          "爸爸",
          "医院",
          "我"
        ],
        "answer": "我爸爸在医院工作",
        "pinyin": "Wǒ bàba zài yīyuàn gōngzuò.",
        "explain": "Trong tiếng Trung, cụm địa điểm (在医院) luôn đứng TRƯỚC động từ hành động (工作)."
      },
      {
        "id": "e4-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Học sinh\"",
        "placeholder": "VD: 学生 hoặc xuesheng",
        "accepted": [
          "学生",
          "xuesheng",
          "xuésheng"
        ],
        "displayAnswer": "学生 (xuésheng)",
        "explain": "学生 (xuésheng) = học sinh / sinh viên."
      }
    ]
  },
  {
    "id": "exam-5",
    "title": "Đề 5: Nhà cửa, Vị trí & Đồ vật",
    "level": "HSK 1 • Không gian",
    "accent": "#FB7185",
    "listening": [
      {
        "id": "e5-l1",
        "audioText": "小猫在椅子下面睡觉呢。",
        "pinyin": "Xiǎo māo zài yǐzi xiàmiàn shuìjiào ne.",
        "options": [
          "Con chó nhỏ đang chạy trên bàn.",
          "Con mèo đang ăn cơm trong phòng.",
          "Tôi đang ngồi trên ghế xem tivi.",
          "Con mèo nhỏ đang ngủ dưới cái ghế."
        ],
        "answer": 3,
        "explain": "椅子下面 (yǐzi xiàmiàn) = dưới ghế; 睡觉 (shuìjiào) = ngủ."
      },
      {
        "id": "e5-l2",
        "audioText": "我的电脑在桌子上面，不在里面。",
        "pinyin": "Wǒ de diànnǎo zài zhuōzi shàngmiàn, bú zài lǐmiàn.",
        "options": [
          "Chiếc máy tính của tôi đang để trong ngăn bàn làm việc.",
          "Máy tính của tôi ở trên bàn, không phải ở bên trong.",
          "Quyển sách tiếng Hán của tôi đang nằm ở dưới gầm bàn.",
          "Chiều nay tôi muốn đi siêu thị mua một cái máy tính mới."
        ],
        "answer": 1,
        "explain": "上面 (shàngmiàn) = bên trên; 里面 (lǐmiàn) = bên trong."
      },
      {
        "id": "e5-l3",
        "audioText": "学校后面有一个饭馆。",
        "pinyin": "Xuéxiào hòumiàn yǒu yí gè fànguǎn.",
        "options": [
          "Phía trước bệnh viện có một cửa hàng.",
          "Bên trong trường học có ga tàu hỏa.",
          "Phía sau trường học có một quán ăn.",
          "Quán ăn ở bên cạnh nhà tôi."
        ],
        "answer": 2,
        "explain": "后面 (hòumiàn) = phía sau; 饭馆 (fànguǎn) = quán ăn / nhà hàng."
      },
      {
        "id": "e5-l4",
        "audioText": "桌子上有一个杯子，那是谁的？",
        "pinyin": "Zhuōzi shàng yǒu yí gè bēizi, nà shì shéi de?",
        "options": [
          "Trên bàn có một cái cốc, cái đó của ai vậy?",
          "Dưới gầm bàn có hai quyển sách mới, không biết của ai.",
          "Cái cốc màu trắng đặt trên bàn kia là của tôi mua đấy.",
          "Xin hỏi cái cốc lớn đặt ở trên bàn này giá bao nhiêu tiền?"
        ],
        "answer": 0,
        "explain": "谁的 (shéi de) = của ai."
      }
    ],
    "speaking": [
      {
        "id": "e5-s1",
        "hanzi": "我的小猫在桌子下面",
        "pinyin": "Wǒ de xiǎo māo zài zhuōzi xiàmiàn",
        "meaning": "Con mèo nhỏ của tôi ở dưới bàn",
        "keywords": [
          "小猫",
          "桌子",
          "下面"
        ]
      },
      {
        "id": "e5-s2",
        "hanzi": "医院在学校前面",
        "pinyin": "Yīyuàn zài xuéxiào qiánmiàn",
        "meaning": "Bệnh viện ở phía trước trường học",
        "keywords": [
          "医院",
          "学校",
          "前面"
        ]
      },
      {
        "id": "e5-s3",
        "hanzi": "家里有电视，没有电脑",
        "pinyin": "Jiā lǐ yǒu diànshì, méiyǒu diànnǎo",
        "meaning": "Trong nhà có tivi, không có máy tính",
        "keywords": [
          "电视",
          "没有",
          "电脑"
        ]
      }
    ],
    "reading": [
      {
        "id": "e5-r1",
        "prompt": "Đọc câu: 「椅子上有一本书，桌子下面有一只小狗。」 — Con chó nhỏ ở đâu?",
        "pinyin": "Yǐzi shàng yǒu yì běn shū, zhuōzi xiàmiàn yǒu yì zhī xiǎo gǒu.",
        "options": [
          "Dưới bàn",
          "Trên ghế",
          "Trong quán ăn",
          "Trước trường học"
        ],
        "answer": 0,
        "explain": "桌子下面有一只小狗 = Dưới bàn có một con chó nhỏ."
      },
      {
        "id": "e5-r2",
        "prompt": "Điền từ để hỏi vị trí: 「请问，饭馆在___？」 (Xin hỏi, quán ăn ở đâu?)",
        "pinyin": "Qǐngwèn, fànguǎn zài ___?",
        "options": [
          "谁 (shéi)",
          "几 (jǐ)",
          "哪儿 (nǎr)",
          "怎么 (zěnme)"
        ],
        "answer": 2,
        "explain": "哪儿 (nǎr) = đâu / ở đâu."
      },
      {
        "id": "e5-r3",
        "prompt": "Chọn từ phủ định đúng cho 有: 「我家里___小狗。」 (Nhà tôi không có chó nhỏ.)",
        "pinyin": "Wǒ jiā lǐ ___ xiǎo gǒu.",
        "options": [
          "不有 (bùyǒu)",
          "没有 (méiyǒu)",
          "不是 (búshì)",
          "没关系 (méiguānxi)"
        ],
        "answer": 1,
        "explain": "Phủ định của 有 (có) BẮT BUỘC dùng 没有, tuyệt đối không dùng 不有."
      }
    ],
    "writing": [
      {
        "id": "e5-w1",
        "type": "arrange",
        "meaning": "Quyển sách ở trên bàn.",
        "words": [
          "上面",
          "在",
          "书",
          "桌子"
        ],
        "answer": "书在桌子上面",
        "pinyin": "Shū zài zhuōzi shàngmiàn.",
        "explain": "Đồ vật (书) + 在 + Điểm mốc (桌子) + Phương vị từ (上面)."
      },
      {
        "id": "e5-w2",
        "type": "arrange",
        "meaning": "Phía sau trường học có một quán ăn.",
        "words": [
          "一个",
          "学校",
          "饭馆",
          "有",
          "后面"
        ],
        "answer": "学校后面有一个饭馆",
        "pinyin": "Xuéxiào hòumiàn yǒu yí gè fànguǎn.",
        "explain": "Vị trí (学校后面) + 有 + Số lượng & Danh từ (一个饭馆)."
      },
      {
        "id": "e5-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Ở đâu?\" (Zài nǎr)",
        "placeholder": "VD: 在哪儿 hoặc zai nar",
        "accepted": [
          "在哪儿",
          "zainar",
          "zàinǎr",
          "zai nar",
          "在哪里",
          "zainali",
          "zai nali"
        ],
        "displayAnswer": "在哪儿 (zài nǎr)",
        "explain": "在哪儿 (zài nǎr) là cụm hỏi đường, hỏi vị trí phổ biến nhất trong HSK 1."
      }
    ]
  },
  {
    "id": "exam-6",
    "title": "Đề 6: Giao tiếp, Điện thoại & Lịch hẹn",
    "level": "HSK 1 • Phản xạ",
    "accent": "#F59E0B",
    "listening": [
      {
        "id": "e6-l1",
        "audioText": "喂，请问张老师在家吗？他不在，他去北京了。",
        "pinyin": "Wèi, qǐngwèn Zhāng lǎoshī zài jiā ma? Tā bú zài, tā qù Běijīng le.",
        "options": [
          "Thầy Trương đang nghỉ ngơi ở nhà, không đi làm hôm nay.",
          "Thầy Trương đang khám bệnh ở bệnh viện cùng với gia đình.",
          "Thầy Trương đang gọi điện thoại cho bạn học ở Bắc Kinh.",
          "Thầy Trương không có ở nhà, thầy đi Bắc Kinh rồi."
        ],
        "answer": 3,
        "explain": "喂 (Wèi) = Alo; 他不在，他去北京了 = Thầy ấy không ở nhà, đi Bắc Kinh rồi."
      },
      {
        "id": "e6-l2",
        "audioText": "对不起，今天我不能和你去看电影了。",
        "pinyin": "Duìbuqǐ, jīntiān wǒ bù néng hé nǐ qù kàn diànyǐng le.",
        "options": [
          "Cảm ơn bạn rất nhiều vì hôm nay đã mời tôi đi ăn cơm tối.",
          "Xin lỗi, hôm nay tôi không thể đi xem phim với bạn được.",
          "Ngày mai chúng ta cùng nhau đi rạp chiếu phim xem phim nhé.",
          "Bộ phim Trung Quốc chiếu hôm nay ở rạp rất hay và thú vị."
        ],
        "answer": 1,
        "explain": "不能 (bù néng) = không thể; 和你 (hé nǐ) = cùng bạn; 看电影 (kàn diànyǐng) = xem phim."
      },
      {
        "id": "e6-l3",
        "audioText": "昨天北京的天气怎么样？下大雨了，很冷。",
        "pinyin": "Zuótiān Běijīng de tiānqì zěnmeyàng? Xià dàyǔ le, hěn lěng.",
        "options": [
          "Hôm qua Bắc Kinh trời nắng nóng.",
          "Ngày mai Bắc Kinh sẽ không mưa.",
          "Thời tiết hôm nay rất đẹp.",
          "Hôm qua Bắc Kinh mưa to, rất lạnh."
        ],
        "answer": 3,
        "explain": "怎么样 (zěnmeyàng) = thế nào; 下大雨 (xià dàyǔ) = mưa to; 很冷 (hěn lěng) = rất lạnh."
      },
      {
        "id": "e6-l4",
        "audioText": "请坐，喝杯茶吧！",
        "pinyin": "Qǐng zuò, hē bēi chá ba!",
        "options": [
          "Mời ngồi, uống tách trà đi!",
          "Mời đứng dậy, đi làm thôi!",
          "Xin hỏi mấy giờ rồi?",
          "Tôi không thích uống trà."
        ],
        "answer": 0,
        "explain": "请坐 (Qǐng zuò) = Mời ngồi; 喝杯茶吧 = Uống tách trà nhé/đi!"
      }
    ],
    "speaking": [
      {
        "id": "e6-s1",
        "hanzi": "喂，你现在在哪儿呢",
        "pinyin": "Wèi, nǐ xiànzài zài nǎr ne",
        "meaning": "Alo, bây giờ bạn đang ở đâu thế?",
        "keywords": [
          "喂",
          "现在",
          "哪儿"
        ]
      },
      {
        "id": "e6-s2",
        "hanzi": "对不起，我今天不能去",
        "pinyin": "Duìbuqǐ, wǒ jīntiān bù néng qù",
        "meaning": "Xin lỗi, hôm nay tôi không thể đi được",
        "keywords": [
          "对不起",
          "今天",
          "不能"
        ]
      },
      {
        "id": "e6-s3",
        "hanzi": "今天的天气怎么样",
        "pinyin": "Jīntiān de tiānqì zěnmeyàng",
        "meaning": "Thời tiết hôm nay thế nào?",
        "keywords": [
          "今天",
          "天气",
          "怎么样"
        ]
      }
    ],
    "reading": [
      {
        "id": "e6-r1",
        "prompt": "Chọn câu đáp tự nhiên nhất cho: 「对不起，我昨天没给你打电话。」",
        "pinyin": "Duìbuqǐ, wǒ zuótiān méi gěi nǐ dǎ diànhuà.",
        "options": [
          "不客气！ (Đừng khách sáo!)",
          "十块钱！ (10 tệ!)",
          "没关系！ (Không sao đâu!)",
          "再见！ (Tạm biệt!)"
        ],
        "answer": 2,
        "explain": "Đáp lại lời xin lỗi (对不起) dùng 没关系; còn đáp lại cảm ơn (谢谢) mới dùng 不客气."
      },
      {
        "id": "e6-r2",
        "prompt": "Điền từ hỏi cách thức: 「这个汉字___读？」 (Chữ Hán này đọc như thế nào?)",
        "pinyin": "Zhège Hànzì ___ dú?",
        "options": [
          "多少 (duōshao)",
          "谁 (shéi)",
          "怎么 (zěnme)",
          "哪 (nǎ)"
        ],
        "answer": 2,
        "explain": "怎么 + Động từ = làm gì đó như thế nào (怎么读 = đọc thế nào)."
      },
      {
        "id": "e6-r3",
        "prompt": "Điền từ hỏi nhận xét: 「那个饭馆的菜___？」「很好吃！」",
        "pinyin": "Nàge fànguǎn de cài ___? Hěn hǎochī!",
        "options": [
          "怎么样 (zěnmeyàng)",
          "几点钟 (jǐ diǎnzhōng)",
          "几岁了 (jǐ suì le)",
          "什么样 (shénmeyàng)"
        ],
        "answer": 0,
        "explain": "怎么样 đặt ở cuối câu để hỏi tình trạng/cảm nhận (Món ăn quán đó thế nào?)."
      }
    ],
    "writing": [
      {
        "id": "e6-w1",
        "type": "arrange",
        "meaning": "Tối nay tôi muốn đi xem phim cùng bạn.",
        "words": [
          "去看电影",
          "今天晚上",
          "和你",
          "我",
          "想"
        ],
        "answer": "今天晚上我想和你去看电影",
        "pinyin": "Jīntiān wǎnshang wǒ xiǎng hé nǐ qù kàn diànyǐng.",
        "explain": "Thời gian (今天晚上) + Chủ ngữ (我) + 想 + 和你 + Hành động (去看电影)."
      },
      {
        "id": "e6-w2",
        "type": "arrange",
        "meaning": "Ngày mai tôi không thể đến nhà bạn.",
        "words": [
          "不能",
          "明天",
          "去你家",
          "我"
        ],
        "answer": "明天我不能去你家",
        "pinyin": "Míngtiān wǒ bù néng qù nǐ jiā.",
        "explain": "Thời gian (明天) + Chủ ngữ (我) + 不能 + Động từ (去你家)."
      },
      {
        "id": "e6-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Xin lỗi\"",
        "placeholder": "VD: 对不起 hoặc duibuqi",
        "accepted": [
          "对不起",
          "duibuqi",
          "duìbuqǐ",
          "dui bu qi"
        ],
        "displayAnswer": "对不起 (duìbuqǐ)",
        "explain": "对不起 (duìbuqǐ) = Xin lỗi."
      }
    ]
  },
  {
    "id": "exam-7",
    "title": "Đề 7: Thi thử Tổng hợp HSK 1 (Mock Test)",
    "level": "HSK 1 • Chuẩn đề thi",
    "accent": "#2DD4BF",
    "listening": [
      {
        "id": "e7-l1",
        "audioText": "我女儿今年七岁了，她很喜欢吃水果。",
        "pinyin": "Wǒ nǚ'ér jīnnián qī suì le, tā hěn xǐhuan chī shuǐguǒ.",
        "options": [
          "Con trai tôi năm nay 10 tuổi, bé rất thích uống nước hoa quả.",
          "Em gái tôi đang đi cửa hàng gần nhà để mua hoa quả tươi.",
          "Con gái tôi năm nay 7 tuổi nhưng không thích ăn táo chút nào.",
          "Con gái tôi năm nay 7 tuổi, bé rất thích ăn hoa quả."
        ],
        "answer": 3,
        "explain": "女儿 (nǚ'ér) = con gái; 七岁 (qī suì) = 7 tuổi; 水果 (shuǐguǒ) = hoa quả."
      },
      {
        "id": "e7-l2",
        "audioText": "他没去商店，他在医院看医生呢。",
        "pinyin": "Tā méi qù shāngdiàn, tā zài yīyuàn kàn yīshēng ne.",
        "options": [
          "Anh ấy đã đi đến cửa hàng lớn ở trung tâm để mua bộ quần áo mới.",
          "Anh ấy không đi cửa hàng, anh ấy đang đi khám bác sĩ ở bệnh viện.",
          "Anh ấy làm bác sĩ ở bệnh viện này đã được hơn năm năm nay rồi.",
          "Anh ấy đang đứng ở ngoài cổng gọi điện thoại cho bác sĩ của mình."
        ],
        "answer": 1,
        "explain": "没去 (méi qù) = không/chưa đi; 看医生 (kàn yīshēng) = đi khám bác sĩ."
      },
      {
        "id": "e7-l3",
        "audioText": "我们十点半坐飞机去北京。",
        "pinyin": "Wǒmen shí diǎn bàn zuò fēijī qù Běijīng.",
        "options": [
          "10 giờ 15 phút chúng tôi lên tàu hỏa để trở về quê thăm nhà.",
          "9 giờ rưỡi sáng máy bay từ Bắc Kinh sẽ hạ cánh xuống sân bay.",
          "10 giờ sáng chúng tôi bắt xe taxi ra sân bay đón người bạn cũ.",
          "10 giờ rưỡi chúng tôi đi máy bay đến Bắc Kinh."
        ],
        "answer": 3,
        "explain": "十点半 (shí diǎn bàn) = 10 giờ rưỡi; 坐飞机 (zuò fēijī) = đi máy bay."
      },
      {
        "id": "e7-l4",
        "audioText": "李先生买了一件衣服和三个杯子。",
        "pinyin": "Lǐ xiānsheng mǎi le yí jiàn yīfu hé sān gè bēizi.",
        "options": [
          "Ông Lý đã mua 3 bộ quần áo và 1 cái cốc.",
          "Ông Lý đã mua 1 bộ quần áo và 3 cái cốc.",
          "Cô Lý muốn bán 3 cái cốc mới.",
          "Ông Lý quên mang tiền khi đi mua sắm."
        ],
        "answer": 1,
        "explain": "一件衣服 (1 bộ quần áo) + 三个杯子 (3 cái cốc)."
      },
      {
        "id": "e7-l5",
        "audioText": "昨天没下雨，今天下午下雨了。",
        "pinyin": "Zuótiān méi xiàyǔ, jīntiān xiàwǔ xiàyǔ le.",
        "options": [
          "Hôm qua trời mưa rất to, nhưng hôm nay trời đã nắng đẹp rồi.",
          "Cả ngày hôm qua và buổi sáng hôm nay trời đều có mưa rất to.",
          "Hôm qua không mưa, chiều nay trời mưa rồi.",
          "Dự báo thời tiết nói ngày mai trời sẽ mưa to suốt cả ngày."
        ],
        "answer": 2,
        "explain": "昨天没下雨 (hôm qua không mưa); 今天下午下雨了 (chiều nay mưa rồi)."
      }
    ],
    "speaking": [
      {
        "id": "e7-s1",
        "hanzi": "我星期六上午十点去看电影",
        "pinyin": "Wǒ Xīngqīliù shàngwǔ shí diǎn qù kàn diànyǐng",
        "meaning": "10 giờ sáng thứ Bảy tôi đi xem phim",
        "keywords": [
          "星期六",
          "十点",
          "看电影"
        ]
      },
      {
        "id": "e7-s2",
        "hanzi": "先生，请问您想买什么东西",
        "pinyin": "Xiānsheng, qǐngwèn nín xiǎng mǎi shénme dōngxi",
        "meaning": "Thưa ngài, xin hỏi ngài muốn mua đồ gì ạ?",
        "keywords": [
          "先生",
          "买",
          "东西"
        ]
      },
      {
        "id": "e7-s3",
        "hanzi": "这儿的水果很好吃，我想买三个苹果",
        "pinyin": "Zhèr de shuǐguǒ hěn hǎochī, wǒ xiǎng mǎi sān gè píngguǒ",
        "meaning": "Hoa quả ở đây rất ngon, tôi muốn mua 3 quả táo",
        "keywords": [
          "水果",
          "想买",
          "苹果"
        ]
      }
    ],
    "reading": [
      {
        "id": "e7-r1",
        "prompt": "Chọn lượng từ đúng: 「我买了三___汉语书。」 (Tôi đã mua 3 quyển sách tiếng Hán.)",
        "pinyin": "Wǒ mǎi le sān ___ Hànyǔ shū.",
        "options": [
          "本 (běn)",
          "口 (kǒu)",
          "件 (jiàn)",
          "岁 (suì)"
        ],
        "answer": 0,
        "explain": "本 (běn) dùng cho sách vở; 口 dùng cho thành viên gia đình; 件 dùng cho quần áo; 岁 dùng cho tuổi."
      },
      {
        "id": "e7-r2",
        "prompt": "Điền từ phủ định quá khứ: 「昨天他___去学校，他在家睡觉了。」",
        "pinyin": "Zuótiān tā ___ qù xuéxiào, tā zài jiā shuìjiào le.",
        "options": [
          "没 (méi)",
          "不 (bù)",
          "很 (hěn)",
          "都 (dōu)"
        ],
        "answer": 0,
        "explain": "Phủ định hành động đã không xảy ra trong quá khứ (昨天 = hôm qua) dùng 没 (không dùng 不)."
      },
      {
        "id": "e7-r3",
        "prompt": "Đọc đoạn: 「王小姐是我的同学，她今年二十岁，她爸爸是医生，妈妈是老师。」 — Mẹ cô Vương làm nghề gì?",
        "pinyin": "Wáng xiǎojiě shì wǒ de tóngxué, tā jīnnián èrshí suì, tā bàba shì yīshēng, māma shì lǎoshī.",
        "options": [
          "Bác sĩ",
          "Học sinh",
          "Giáo viên",
          "Nhân viên cửa hàng"
        ],
        "answer": 2,
        "explain": "妈妈是老师 = Mẹ là giáo viên."
      },
      {
        "id": "e7-r4",
        "prompt": "Điền từ để hỏi đúng: 「今天星期___？」 (Hôm nay thứ mấy?)",
        "pinyin": "Jīntiān Xīngqī ___?",
        "options": [
          "多少 (duōshao)",
          "几 (jǐ)",
          "谁 (shéi)",
          "哪儿 (nǎr)"
        ],
        "answer": 1,
        "explain": "Hỏi thứ trong tuần (từ thứ 2 đến thứ 7) luôn dùng 星期几."
      }
    ],
    "writing": [
      {
        "id": "e7-w1",
        "type": "arrange",
        "meaning": "Chúng tôi đều rất vui được quen biết bạn.",
        "words": [
          "认识你",
          "很高兴",
          "都",
          "我们"
        ],
        "answer": "我们都很高兴认识你",
        "pinyin": "Wǒmen dōu hěn gāoxìng rènshi nǐ.",
        "explain": "Chủ ngữ (我们) + Phó từ (都) + 很高兴 + Động từ (认识你)."
      },
      {
        "id": "e7-w2",
        "type": "arrange",
        "meaning": "9 giờ sáng mai tôi đi ga tàu hỏa.",
        "words": [
          "去火车站",
          "九点",
          "我",
          "明天上午"
        ],
        "answer": "明天上午九点我去火车站",
        "pinyin": "Míngtiān shàngwǔ jiǔ diǎn wǒ qù huǒchēzhàn.",
        "explain": "Thời gian lớn trước nhỏ sau (明天上午九点) + Chủ ngữ (我) + Đi đâu (去火车站)."
      },
      {
        "id": "e7-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Cảm ơn\"",
        "placeholder": "VD: 谢谢 hoặc xiexie",
        "accepted": [
          "谢谢",
          "xiexie",
          "xièxie",
          "xie xie"
        ],
        "displayAnswer": "谢谢 (xièxie)",
        "explain": "谢谢 (xièxie) = Cảm ơn."
      },
      {
        "id": "e7-w4",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Tạm biệt\"",
        "placeholder": "VD: 再见 hoặc zaijian",
        "accepted": [
          "再见",
          "zaijian",
          "zàijiàn",
          "zai jian"
        ],
        "displayAnswer": "再见 (zàijiàn)",
        "explain": "再见 (zàijiàn) = Tạm biệt."
      }
    ]
  },
  {
    "id": "exam-8",
    "title": "Đề 8: Số đếm, Tiền bạc & Mua bán",
    "level": "HSK 1 • Giao dịch",
    "accent": "#F472B6",
    "listening": [
      {
        "id": "e8-l1",
        "audioText": "请问，您要买几个苹果？我要买五个。",
        "pinyin": "Qǐngwèn, nín yào mǎi jǐ gè píngguǒ? Wǒ yào mǎi wǔ gè.",
        "options": [
          "Khách hàng muốn mua 2 quả táo.",
          "Táo giá 5 tệ một cân.",
          "Cửa hàng không bán táo.",
          "Khách hàng muốn mua 5 quả táo."
        ],
        "answer": 3,
        "explain": "五个 (wǔ gè) = 5 quả/cái."
      },
      {
        "id": "e8-l2",
        "audioText": "这件衣服一百块，太贵了！",
        "pinyin": "Zhè jiàn yīfu yìbǎi kuài, tài guì le!",
        "options": [
          "Bộ quần áo này giá chỉ 10 tệ thôi, rẻ quá đi mất!",
          "Bộ quần áo này 100 tệ, đắt quá!",
          "Cái cốc trà trên bàn này giá 100 tệ, hơi đắt đấy.",
          "Tôi muốn mua 2 bộ quần áo mùa đông cho em gái tôi."
        ],
        "answer": 1,
        "explain": "一百块 (yìbǎi kuài) = 100 tệ; 太...了 = quá... rồi."
      },
      {
        "id": "e8-l3",
        "audioText": "我买了三本书和两支笔，一共三十八块。",
        "pinyin": "Wǒ mǎi le sān běn shū hé liǎng zhī bǐ, yígòng sānshíbā kuài.",
        "options": [
          "Tổng cộng hết 28 tệ.",
          "Tổng cộng hết 83 tệ.",
          "Tôi chỉ mua 1 quyển sách.",
          "Tổng cộng hết 38 tệ."
        ],
        "answer": 3,
        "explain": "三十八块 (sānshíbā kuài) = 38 tệ."
      }
    ],
    "speaking": [
      {
        "id": "e8-s1",
        "hanzi": "我想买两本书和三个杯子",
        "pinyin": "Wǒ xiǎng mǎi liǎng běn shū hé sān gè bēizi",
        "meaning": "Tôi muốn mua 2 quyển sách và 3 cái cốc",
        "keywords": [
          "想买",
          "书",
          "杯子"
        ]
      },
      {
        "id": "e8-s2",
        "hanzi": "这个东西多少钱",
        "pinyin": "Zhège dōngxi duōshao qián",
        "meaning": "Đồ này bao nhiêu tiền?",
        "keywords": [
          "东西",
          "多少",
          "钱"
        ]
      }
    ],
    "reading": [
      {
        "id": "e8-r1",
        "prompt": "Điền số từ đúng trước lượng từ: 「我有___个中国朋友。」 (Tôi có 2 người bạn Trung Quốc.)",
        "pinyin": "Wǒ yǒu ___ gè Zhōngguó péngyou.",
        "options": [
          "两 (liǎng)",
          "二十 (èrshí)",
          "几个 (jǐ gè)",
          "零点 (língdiǎn)"
        ],
        "answer": 0,
        "explain": "Khi đứng trước lượng từ (个, 本, 件...), số 2 luôn dùng 两 (liǎng), không dùng 二."
      },
      {
        "id": "e8-r2",
        "prompt": "Chọn nghĩa đúng: 「我买了一点儿水果。」",
        "pinyin": "Wǒ mǎi le yìdiǎnr shuǐguǒ.",
        "options": [
          "Tôi không thích ăn hoa quả.",
          "Hoa quả hôm nay rất nhiều.",
          "Tôi đã mua một ít hoa quả.",
          "Tôi đi bán hoa quả."
        ],
        "answer": 2,
        "explain": "一点儿 (yìdiǎnr) = một chút, một ít."
      },
      {
        "id": "e8-r3",
        "prompt": "Chọn câu hỏi phù hợp cho câu trả lời: 「十五块钱。」 (15 tệ.)",
        "pinyin": "Shíwǔ kuài qián.",
        "options": [
          "现在已经几点了？",
          "你今年多大了呢？",
          "这个杯子多少钱？",
          "那个商店在哪儿？"
        ],
        "answer": 2,
        "explain": "Trả lời giá tiền (十五块钱) -> câu hỏi phải là 多少钱 (bao nhiêu tiền)."
      }
    ],
    "writing": [
      {
        "id": "e8-w1",
        "type": "arrange",
        "meaning": "Tôi muốn mua một ít đồ.",
        "words": [
          "东西",
          "买",
          "想",
          "一点儿",
          "我"
        ],
        "answer": "我想买一点儿东西",
        "pinyin": "Wǒ xiǎng mǎi yìdiǎnr dōngxi.",
        "explain": "Chủ ngữ (我) + 想买 + 一点儿 + Danh từ (东西)."
      },
      {
        "id": "e8-w2",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Quần áo\"",
        "placeholder": "VD: 衣服 hoặc yifu",
        "accepted": [
          "衣服",
          "yifu",
          "yīfu"
        ],
        "displayAnswer": "衣服 (yīfu)",
        "explain": "衣服 (yīfu) = quần áo."
      }
    ]
  },
  {
    "id": "exam-9",
    "title": "Đề 9: Gia đình, Tuổi tác & Sở thích",
    "level": "HSK 1 • Đời sống",
    "accent": "#A78BFA",
    "listening": [
      {
        "id": "e9-l1",
        "audioText": "我儿子今年九岁，女儿六岁。",
        "pinyin": "Wǒ érzi jīnnián jiǔ suì, nǚ'ér liù suì.",
        "options": [
          "Con trai 9 tuổi, con gái 6 tuổi.",
          "Con trai 6 tuổi, con gái 9 tuổi rồi.",
          "Cả con trai và con gái đều 10 tuổi.",
          "Nhà tôi chỉ có con gái, không có con trai."
        ],
        "answer": 0,
        "explain": "儿子九岁 (con trai 9 tuổi); 女儿六岁 (con gái 6 tuổi)."
      },
      {
        "id": "e9-l2",
        "audioText": "晚上我喜欢在家看电视，不喜欢去商店。",
        "pinyin": "Wǎnshang wǒ xǐhuan zài jiā kàn diànshì, bù xǐhuan qù shāngdiàn.",
        "options": [
          "Buổi tối tôi thích đi cửa hàng mua sắm.",
          "Buổi sáng tôi thích xem phim.",
          "Nhà tôi không có tivi.",
          "Buổi tối tôi thích ở nhà xem tivi."
        ],
        "answer": 3,
        "explain": "在家看电视 (zài jiā kàn diànshì) = ở nhà xem tivi."
      },
      {
        "id": "e9-l3",
        "audioText": "你的狗很漂亮，它叫什么名字？",
        "pinyin": "Nǐ de gǒu hěn piàoliang, tā jiào shénme míngzi?",
        "options": [
          "Con mèo nhỏ của bạn trông thật đáng yêu quá đi.",
          "Con chó của bạn rất đẹp, nó tên gì vậy?",
          "Nhà bạn hiện tại đang nuôi tất cả mấy con chó vậy?",
          "Con chó nhỏ của bạn đang nằm ngủ ngon lành dưới ghế."
        ],
        "answer": 1,
        "explain": "漂亮 (piàoliang) = xinh đẹp; 叫什么名字 = tên là gì."
      }
    ],
    "speaking": [
      {
        "id": "e9-s1",
        "hanzi": "我喜欢喝茶，也喜欢吃苹果",
        "pinyin": "Wǒ xǐhuan hē chá, yě xǐhuan chī píngguǒ",
        "meaning": "Tôi thích uống trà, cũng thích ăn táo",
        "keywords": [
          "喜欢",
          "喝茶",
          "苹果"
        ]
      },
      {
        "id": "e9-s2",
        "hanzi": "我女儿今年五岁了",
        "pinyin": "Wǒ nǚ'ér jīnnián wǔ suì le",
        "meaning": "Con gái tôi năm nay 5 tuổi rồi",
        "keywords": [
          "女儿",
          "今年",
          "五岁"
        ]
      }
    ],
    "reading": [
      {
        "id": "e9-r1",
        "prompt": "Điền từ thích hợp: 「你今年___？」 (Năm nay bạn mấy tuổi? — hỏi trẻ em)",
        "pinyin": "Nǐ jīnnián ___?",
        "options": [
          "多少钱 (duōshao qián)",
          "几点 (jǐ diǎn)",
          "哪儿 (nǎr)",
          "几岁 (jǐ suì)"
        ],
        "answer": 3,
        "explain": "Hỏi tuổi trẻ em (hoặc dưới 10 tuổi) dùng 几岁 (jǐ suì)."
      },
      {
        "id": "e9-r2",
        "prompt": "Đọc đoạn: 「大卫住在北京，他认识很多中国朋友，他很喜欢吃中国菜。」 — Đại Vệ sống ở đâu?",
        "pinyin": "Dàwèi zhù zài Běijīng, tā rènshi hěn duō Zhōngguó péngyou, tā hěn xǐhuan chī Zhōngguócài.",
        "options": [
          "Việt Nam",
          "Bắc Kinh",
          "Trường học",
          "Bệnh viện"
        ],
        "answer": 1,
        "explain": "住在北京 (zhù zài Běijīng) = sống ở Bắc Kinh."
      },
      {
        "id": "e9-r3",
        "prompt": "Chọn nghĩa đúng của từ: 「漂亮 (piàoliang)」",
        "pinyin": "piàoliang",
        "options": [
          "Lạnh lẽo",
          "Bận rộn",
          "Xinh đẹp",
          "Đắt đỏ"
        ],
        "answer": 2,
        "explain": "漂亮 (piàoliang) = xinh đẹp, đẹp."
      }
    ],
    "writing": [
      {
        "id": "e9-w1",
        "type": "arrange",
        "meaning": "Buổi tối tôi ở nhà xem tivi.",
        "words": [
          "看电视",
          "晚上",
          "在家",
          "我"
        ],
        "answer": "晚上我在家看电视",
        "pinyin": "Wǎnshang wǒ zài jiā kàn diànshì.",
        "explain": "Thời gian (晚上) + Chủ ngữ (我) + Địa điểm (在家) + Hành động (看电视)."
      },
      {
        "id": "e9-w2",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Bạn bè\"",
        "placeholder": "VD: 朋友 hoặc pengyou",
        "accepted": [
          "朋友",
          "pengyou",
          "péngyou"
        ],
        "displayAnswer": "朋友 (péngyou)",
        "explain": "朋友 (péngyou) = bạn bè."
      }
    ]
  },
  {
    "id": "exam-10",
    "title": "Đề 10: Thi thử HSK 1 — Full Speed (Mock #2)",
    "level": "HSK 1 • Sát hạch cuối",
    "accent": "#34D399",
    "listening": [
      {
        "id": "e10-l1",
        "audioText": "喂，请问王医生在医院吗？他不在，他回家了。",
        "pinyin": "Wèi, qǐngwèn Wáng yīshēng zài yīyuàn ma? Tā bú zài, tā huí jiā le.",
        "options": [
          "Bác sĩ Vương không ở bệnh viện, ông ấy về nhà rồi.",
          "Bác sĩ Vương hiện đang khám bệnh cho bệnh nhân ở bệnh viện.",
          "Bác sĩ Vương hôm nay không đi làm, ông ấy đi Bắc Kinh rồi.",
          "Bác sĩ Vương đang nghỉ trưa trong phòng trực ở bệnh viện."
        ],
        "answer": 0,
        "explain": "回家了 (huí jiā le) = về nhà rồi."
      },
      {
        "id": "e10-l2",
        "audioText": "昨天太冷了，今天不冷，很热。",
        "pinyin": "Zuótiān tài lěng le, jīntiān bù lěng, hěn rè.",
        "options": [
          "Hôm qua rất lạnh, hôm nay rất nóng.",
          "Hôm qua trời rất nóng, còn hôm nay lại mưa to.",
          "Cả tuần này ở Bắc Kinh thời tiết đều rất lạnh.",
          "Dự báo thời tiết nói ngày mai trời sẽ mát mẻ lắm."
        ],
        "answer": 0,
        "explain": "昨天太冷了 (hôm qua lạnh quá); 今天...很热 (hôm nay rất nóng)."
      },
      {
        "id": "e10-l3",
        "audioText": "桌子上没有水，只有两杯热茶。",
        "pinyin": "Zhuōzi shàng méiyǒu shuǐ, zhǐ yǒu liǎng bēi rè chá.",
        "options": [
          "Trên bàn có sẵn một chai nước lạnh và hai cái cốc sạch.",
          "Dưới gầm bàn có ba cái cốc cũ mà tôi chưa kịp dọn dẹp.",
          "Trên bàn không có nước lọc, chỉ có hai tách trà nóng.",
          "Tôi đang khát quá, muốn uống ngay một cốc nước trà nóng."
        ],
        "answer": 2,
        "explain": "没有水 (không có nước); 两杯热茶 (2 tách trà nóng)."
      },
      {
        "id": "e10-l4",
        "audioText": "我明天上午坐飞机回中国。",
        "pinyin": "Wǒ míngtiān shàngwǔ zuò fēijī huí Zhōngguó.",
        "options": [
          "Chiều nay tôi sẽ đi tàu hỏa đến trường học họp lớp.",
          "Sáng mai tôi đi máy bay về Trung Quốc.",
          "Hôm qua tôi vừa đi máy bay từ Trung Quốc trở về nhà.",
          "Tôi đã sống và làm việc ở Trung Quốc được 3 năm rồi."
        ],
        "answer": 1,
        "explain": "明天上午 (sáng mai) + 坐飞机 (đi máy bay) + 回中国 (về Trung Quốc)."
      }
    ],
    "speaking": [
      {
        "id": "e10-s1",
        "hanzi": "我不会写这个汉字，你能教我吗",
        "pinyin": "Wǒ bú huì xiě zhège Hànzì, nǐ néng jiāo wǒ ma",
        "meaning": "Tôi không biết viết chữ Hán này, bạn có thể chỉ tôi không?",
        "keywords": [
          "不会",
          "汉字",
          "能"
        ]
      },
      {
        "id": "e10-s2",
        "hanzi": "请问，去火车站怎么走",
        "pinyin": "Qǐngwèn, qù huǒchēzhàn zěnme zǒu",
        "meaning": "Xin hỏi, đi ga tàu hỏa đi như thế nào?",
        "keywords": [
          "请问",
          "火车站",
          "怎么"
        ]
      },
      {
        "id": "e10-s3",
        "hanzi": "今天天气很好，我们去喝茶吧",
        "pinyin": "Jīntiān tiānqì hěn hǎo, wǒmen qù hē chá ba",
        "meaning": "Hôm nay thời tiết rất đẹp, chúng ta đi uống trà đi",
        "keywords": [
          "天气",
          "很好",
          "喝茶"
        ]
      }
    ],
    "reading": [
      {
        "id": "e10-r1",
        "prompt": "Chọn câu ĐÚNG ngữ pháp HSK 1:",
        "pinyin": "Kiểm tra vị trí trạng ngữ địa điểm:",
        "options": [
          "我学习汉语在学校。",
          "在学校我汉语学习。",
          "学习我在学校汉语。",
          "我在学校学习汉语。"
        ],
        "answer": 3,
        "explain": "Địa điểm (在学校) luôn đặt TRƯỚC động từ chính (学习汉语)."
      },
      {
        "id": "e10-r2",
        "prompt": "Phân biệt 不 và 没: 「上个月我___去北京。」 (Tháng trước tôi đã không đi Bắc Kinh.)",
        "pinyin": "Shàng gè yuè wǒ ___ qù Běijīng.",
        "options": [
          "不 (bù)",
          "没 (méi)",
          "很 (hěn)",
          "都 (dōu)"
        ],
        "answer": 1,
        "explain": "Việc đã không xảy ra trong quá khứ (tháng trước) phải phủ định bằng 没."
      },
      {
        "id": "e10-r3",
        "prompt": "Đọc đoạn: 「小李今年二十五岁，他是老师。他每天早上七点起床，八点去学校。」 — Tiểu Lý đi trường lúc mấy giờ?",
        "pinyin": "Xiǎo Lǐ jīnnián èrshíwǔ suì, tā shì lǎoshī. Tā měitiān zǎoshang qī diǎn qǐchuáng, bā diǎn qù xuéxiào.",
        "options": [
          "7 giờ",
          "9 giờ",
          "25 tuổi",
          "8 giờ"
        ],
        "answer": 3,
        "explain": "八点去学校 = 8 giờ đi đến trường."
      }
    ],
    "writing": [
      {
        "id": "e10-w1",
        "type": "arrange",
        "meaning": "Trên bàn có một cái máy tính.",
        "words": [
          "电脑",
          "桌子",
          "一台",
          "有",
          "上面"
        ],
        "answer": "桌子上面有一台电脑",
        "pinyin": "Zhuōzi shàngmiàn yǒu yì tái diànnǎo.",
        "explain": "Vị trí (桌子上面) + 有 + Số lượng & Đồ vật (一台电脑)."
      },
      {
        "id": "e10-w2",
        "type": "arrange",
        "meaning": "Hôm qua bạn có gọi điện cho tôi không?",
        "words": [
          "打电话",
          "你",
          "给我",
          "昨天",
          "了吗"
        ],
        "answer": "昨天你给我打电话了吗",
        "pinyin": "Zuótiān nǐ gěi wǒ dǎ diànhuà le ma?",
        "explain": "Thời gian (昨天) + Chủ ngữ (你) + 给我 + 打电话 + 了吗."
      },
      {
        "id": "e10-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Không có / Chưa\"",
        "placeholder": "VD: 没有 hoặc meiyou",
        "accepted": [
          "没有",
          "meiyou",
          "méiyǒu",
          "mei you"
        ],
        "displayAnswer": "没有 (méiyǒu)",
        "explain": "没有 (méiyǒu) dùng để phủ định 有 hoặc phủ định hành động quá khứ."
      }
    ]
  },
  {
    "id": "exam-11",
    "title": "Đề 11: Hành động đang diễn ra & Giao tiếp lịch sự",
    "level": "HSK 1 • Từ mới & Cấu trúc",
    "accent": "#FB923C",
    "listening": [
      {
        "id": "e11-l1",
        "audioText": "王先生在开车呢，我们不要说话。",
        "pinyin": "Wáng xiānsheng zài kāichē ne, wǒmen bú yào shuōhuà.",
        "options": [
          "Ông Vương đang lái xe, chúng ta đừng nói chuyện.",
          "Ông Vương đang nằm ngủ trưa, chúng ta ra ngoài ăn cơm đi.",
          "Ông Vương vẫn chưa biết lái xe ô tô, toàn đi xe buýt thôi.",
          "Ông Vương đang gọi điện thoại cho bạn bè ở trong phòng khách."
        ],
        "answer": 0,
        "explain": "在...呢 (zài...ne) = đang làm gì đó; 开车 (kāichē) = lái xe; 说话 (shuōhuà) = nói chuyện."
      },
      {
        "id": "e11-l2",
        "audioText": "你看见我的小猫了吗？我看见了，它在椅子下面。",
        "pinyin": "Nǐ kànjiàn wǒ de xiǎo māo le ma? Wǒ kànjiàn le, tā zài yǐzi xiàmiàn.",
        "options": [
          "Bạn có thích nuôi mèo nhỏ không? Không, tôi chỉ nuôi một con chó thôi.",
          "Con mèo nhỏ của tôi đang nằm ngủ rất ngon ở trên bàn làm việc kia.",
          "Bạn có nhìn thấy con mèo nhỏ của tôi không? Có, nó ở dưới ghế.",
          "Tôi tìm khắp cả phòng rồi mà vẫn không nhìn thấy con mèo đâu cả."
        ],
        "answer": 2,
        "explain": "看见 (kànjiàn) = nhìn thấy (kết quả của hành động nhìn 看)."
      },
      {
        "id": "e11-l3",
        "audioText": "李小姐，请坐，请喝茶！请问您吃什么菜？",
        "pinyin": "Lǐ xiǎojiě, qǐng zuò, qǐng hē chá! Qǐngwèn nín chī shénme cài?",
        "options": [
          "Cô Lý không thích uống trà nóng, cô ấy chỉ muốn uống một cốc nước lọc.",
          "Cô Lý đang nấu rất nhiều món ăn ngon ở trong nhà bếp cùng với mẹ.",
          "Cô Lý ơi, mời ngồi, mời uống trà! Xin hỏi cô ăn món gì ạ?",
          "Xin hỏi cô Lý hiện tại đang làm việc ở trường học hay bệnh viện vậy?"
        ],
        "answer": 2,
        "explain": "请 + Động từ = Mời...; 您 (nín) = ngài/cô/ông (xưng hô lịch sự)."
      },
      {
        "id": "e11-l4",
        "audioText": "他在听汉语，我在做中国菜呢。",
        "pinyin": "Tā zài tīng Hànyǔ, wǒ zài zuò Zhōngguócài ne.",
        "options": [
          "Anh ấy đang nghe tiếng Hán, còn tôi đang nấu món Trung Quốc.",
          "Anh ấy đang luyện viết chữ Hán, còn tôi đang ăn cơm trưa ở nhà.",
          "Anh ấy rất thích ăn các món Trung Quốc do mẹ tôi tự tay nấu.",
          "Hai chúng tôi đang ngồi ở phòng khách vừa ăn trái cây vừa xem tivi."
        ],
        "answer": 0,
        "explain": "听 (tīng) = nghe; 做菜 (zuò cài) = nấu ăn / làm món ăn."
      },
      {
        "id": "e11-l5",
        "audioText": "我很好，你呢？我也很好，谢谢！",
        "pinyin": "Wǒ hěn hǎo, nǐ ne? Wǒ yě hěn hǎo, xièxie!",
        "options": [
          "Tôi dạo này không khỏe lắm vì hôm nay thời tiết trở lạnh quá rồi.",
          "Xin hỏi bạn tên là gì vậy? Tôi tên là Đại Vệ, rất vui được gặp bạn.",
          "Bây giờ tôi đang ở trường học đọc sách cùng các bạn trong lớp.",
          "Tôi rất khỏe, còn bạn thì sao? Tôi cũng rất khỏe, cảm ơn!"
        ],
        "answer": 3,
        "explain": "你呢？(Nǐ ne?) dùng để hỏi ngược lại đối phương (\"Còn bạn thì sao?\")."
      }
    ],
    "speaking": [
      {
        "id": "e11-s1",
        "hanzi": "李先生，请问您在做什么呢",
        "pinyin": "Lǐ xiānsheng, qǐngwèn nín zài zuò shénme ne",
        "meaning": "Thưa ông Lý, xin hỏi ông đang làm gì thế ạ?",
        "keywords": [
          "先生",
          "在做",
          "什么"
        ]
      },
      {
        "id": "e11-s2",
        "hanzi": "我看见张老师在学校前面说话",
        "pinyin": "Wǒ kànjiàn Zhāng lǎoshī zài xuéxiào qiánmiàn shuōhuà",
        "meaning": "Tôi nhìn thấy thầy Trương đang nói chuyện ở trước trường học",
        "keywords": [
          "看见",
          "学校",
          "说话"
        ]
      },
      {
        "id": "e11-s3",
        "hanzi": "请大家不要说话，听老师读",
        "pinyin": "Qǐng dàjiā bú yào shuōhuà, tīng lǎoshī dú",
        "meaning": "Mời mọi người đừng nói chuyện, nghe thầy đọc",
        "keywords": [
          "说话",
          "听",
          "老师"
        ]
      }
    ],
    "reading": [
      {
        "id": "e11-r1",
        "prompt": "Điền từ chỉ hành động đang diễn ra: 「妈妈___做饭呢。」 (Mẹ đang nấu cơm đấy.)",
        "pinyin": "Māma ___ zuòfàn ne.",
        "options": [
          "了 (le)",
          "在 (zài)",
          "会 (huì)",
          "几 (jǐ)"
        ],
        "answer": 1,
        "explain": "Cấu trúc 在 + Động từ + 呢 diễn tả hành động đang xảy ra ngay lúc nói."
      },
      {
        "id": "e11-r2",
        "prompt": "Chọn nghĩa đúng của câu: 「我没看见你的手机。」",
        "pinyin": "Wǒ méi kànjiàn nǐ de shǒujī.",
        "options": [
          "Tôi muốn đi cửa hàng mua chiếc điện thoại giống của bạn.",
          "Chiếc điện thoại mới mua của bạn trông thật sự rất đẹp.",
          "Tôi đang dùng điện thoại của mẹ để gọi điện cho bạn đấy.",
          "Tôi không nhìn thấy điện thoại của bạn."
        ],
        "answer": 3,
        "explain": "没看见 (méi kànjiàn) = không nhìn thấy (phủ định của 看见 luôn dùng 没)."
      },
      {
        "id": "e11-r3",
        "prompt": "Chọn từ đúng nghĩa \"lái xe\": 「他每天___去医院工作。」",
        "pinyin": "Tā měitiān ___ qù yīyuàn gōngzuò.",
        "options": [
          "看书 (kànshū)",
          "开车 (kāichē)",
          "睡觉 (shuìjiào)",
          "说话 (shuōhuà)"
        ],
        "answer": 1,
        "explain": "开车 (kāichē) = lái xe (ô tô)."
      },
      {
        "id": "e11-r4",
        "prompt": "Đọc đoạn: 「大卫和王小姐都在饭馆。大卫在喝茶，王小姐在看菜。」 — Cô Vương đang làm gì?",
        "pinyin": "Dàwèi hé Wáng xiǎojiě dōu zài fànguǎn. Dàwèi zài hē chá, Wáng xiǎojiě zài kàn cài.",
        "options": [
          "Đang ngồi uống trà nóng",
          "Đang lái xe đi làm việc",
          "Đang xem thực đơn/món ăn",
          "Đang đọc sách ở thư viện"
        ],
        "answer": 2,
        "explain": "王小姐在看菜 = Cô Vương đang xem món ăn."
      }
    ],
    "writing": [
      {
        "id": "e11-w1",
        "type": "arrange",
        "meaning": "Anh ấy đang nghe tiếng Hán đấy.",
        "words": [
          "汉语",
          "在",
          "呢",
          "听",
          "他"
        ],
        "answer": "他在听汉语呢",
        "pinyin": "Tā zài tīng Hànyǔ ne.",
        "explain": "Chủ ngữ (他) + 在 + Động từ (听) + Tân ngữ (汉语) + 呢."
      },
      {
        "id": "e11-w2",
        "type": "arrange",
        "meaning": "Tôi nhìn thấy hai người bạn học.",
        "words": [
          "两个",
          "看见",
          "我",
          "同学",
          "了"
        ],
        "answer": "我看见了两个同学",
        "pinyin": "Wǒ kànjiàn le liǎng gè tóngxué.",
        "explain": "Chủ ngữ (我) + 看见了 + Số lượng & Danh từ (两个同学)."
      },
      {
        "id": "e11-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Nói chuyện\"",
        "placeholder": "VD: 说话 hoặc shuohua",
        "accepted": [
          "说话",
          "shuohua",
          "shuōhuà",
          "shuo hua"
        ],
        "displayAnswer": "说话 (shuōhuà)",
        "explain": "说话 (shuōhuà) = nói chuyện."
      }
    ]
  },
  {
    "id": "exam-12",
    "title": "Đề 12: Thời điểm, Thói quen & Câu liên động",
    "level": "HSK 1 • Ngữ pháp cốt lõi",
    "accent": "#818CF8",
    "listening": [
      {
        "id": "e12-l1",
        "audioText": "中午十二点零五分，我去饭馆吃米饭。",
        "pinyin": "Zhōngwǔ shí-èr diǎn líng wǔ fēn, wǒ qù fànguǎn chī mǐfàn.",
        "options": [
          "12 giờ 05 phút trưa, tôi đi quán ăn ăn cơm.",
          "12 giờ 50 phút trưa, tôi về nhà nghỉ ngơi một lát.",
          "10 giờ 05 phút sáng, tôi đến trường học tiếng Hán.",
          "Buổi tối 7 giờ, tôi thường ăn cơm cùng với gia đình."
        ],
        "answer": 0,
        "explain": "中午 (zhōngwǔ) = buổi trưa; 十二点零五分 = 12 giờ 05 phút (零 là số 0)."
      },
      {
        "id": "e12-l2",
        "audioText": "下雨的时候，我喜欢在家看电影。",
        "pinyin": "Xiàyǔ de shíhou, wǒ xǐhuan zài jiā kàn diànyǐng.",
        "options": [
          "Lúc trời mưa, tôi thích ở nhà xem phim.",
          "Hôm qua trời mưa rất to nên tôi không ra ngoài.",
          "Lúc trời nắng nóng, tôi thích ở nhà uống trà đá.",
          "Tôi không thích ở nhà xem phim, tôi thích đi dạo."
        ],
        "answer": 0,
        "explain": "...的时候 (...de shíhou) = Lúc / Khi... (下雨的时候 = lúc trời mưa)."
      },
      {
        "id": "e12-l3",
        "audioText": "他住在北京，明年二月十日回中国。",
        "pinyin": "Tā zhù zài Běijīng, míngnián èr yuè shí rì huí Zhōngguó.",
        "options": [
          "Anh ấy sống và làm việc ở Việt Nam đã được hơn 2 năm rồi.",
          "Ngày 2 tháng 10 năm nay anh ấy sẽ bay sang Bắc Kinh công tác.",
          "Anh ấy sống ở Bắc Kinh, ngày 10 tháng 2 năm sau về Trung Quốc.",
          "Anh ấy đang làm việc ở ga tàu hỏa lớn nhất thành phố Bắc Kinh."
        ],
        "answer": 2,
        "explain": "住 (zhù) = sống, ở; 回 (huí) = quay về; 日 (rì) = ngày (văn viết/trang trọng)."
      },
      {
        "id": "e12-l4",
        "audioText": "朋友来我家喝茶，我们都很高兴。",
        "pinyin": "Péngyou lái wǒ jiā hē chá, wǒmen dōu hěn gāoxìng.",
        "options": [
          "Tối nay tôi đến nhà bạn học ăn cơm tối và nói chuyện.",
          "Bạn bè đến nhà tôi uống trà, chúng tôi đều rất vui.",
          "Bạn bè tôi không thích uống trà, họ chỉ thích uống cà phê.",
          "Ngày mai bạn bè tôi sẽ cùng nhau đi du lịch ở Bắc Kinh."
        ],
        "answer": 1,
        "explain": "Câu liên động: 来 + Địa điểm (我家) + Làm gì (喝茶)."
      },
      {
        "id": "e12-l5",
        "audioText": "我在中国学习的时候，很想爸爸妈妈。",
        "pinyin": "Wǒ zài Zhōngguó xuéxí de shíhou, hěn xiǎng bàba māma.",
        "options": [
          "Bố mẹ tôi hiện tại đều đang sống và làm việc ở Trung Quốc.",
          "Mùa hè năm nay tôi muốn cùng bố mẹ đi du lịch Trung Quốc.",
          "Bố mẹ tôi đều là giáo viên dạy tiếng Hán ở trường đại học.",
          "Khi tôi học ở Trung Quốc, tôi rất nhớ bố mẹ."
        ],
        "answer": 3,
        "explain": "想 (xiǎng) + người = nhớ nhung ai đó (很想爸爸妈妈 = rất nhớ bố mẹ)."
      }
    ],
    "speaking": [
      {
        "id": "e12-s1",
        "hanzi": "我每天中午十二点吃米饭",
        "pinyin": "Wǒ měitiān zhōngwǔ shí-èr diǎn chī mǐfàn",
        "meaning": "Mỗi ngày 12 giờ trưa tôi ăn cơm",
        "keywords": [
          "中午",
          "十二点",
          "米饭"
        ]
      },
      {
        "id": "e12-s2",
        "hanzi": "我有时间的时候喜欢看书",
        "pinyin": "Wǒ yǒu shíjiān de shíhou xǐhuan kànshū",
        "meaning": "Lúc có thời gian tôi thích đọc sách",
        "keywords": [
          "时候",
          "喜欢",
          "看书"
        ]
      },
      {
        "id": "e12-s3",
        "hanzi": "明天下午三点十分我回家",
        "pinyin": "Míngtiān xiàwǔ sān diǎn shí fēn wǒ huí jiā",
        "meaning": "3 giờ 10 phút chiều mai tôi về nhà",
        "keywords": [
          "下午",
          "三点",
          "回家"
        ]
      }
    ],
    "reading": [
      {
        "id": "e12-r1",
        "prompt": "Điền từ chỉ thời điểm \"lúc/khi\": 「我睡觉___，不喜欢听音乐。」",
        "pinyin": "Wǒ shuìjiào ___, bù xǐhuan tīng yīnyuè.",
        "options": [
          "多少钱 (duōshao qián)",
          "的时候 (de shíhou)",
          "怎么样 (zěnmeyàng)",
          "里面 (lǐmiàn)"
        ],
        "answer": 1,
        "explain": "Động từ + 的时候 = Lúc làm gì đó (我睡觉的时候 = lúc tôi ngủ)."
      },
      {
        "id": "e12-r2",
        "prompt": "Chọn nghĩa đúng của câu: 「他住在哪儿？」",
        "pinyin": "Tā zhù zài nǎr?",
        "options": [
          "Anh ấy làm việc ở đâu?",
          "Anh ấy đi đâu đấy?",
          "Anh ấy mua gì thế?",
          "Anh ấy sống ở đâu?"
        ],
        "answer": 3,
        "explain": "住 (zhù) = sống, cư trú."
      },
      {
        "id": "e12-r3",
        "prompt": "Ghép số thời gian đúng: 「10 giờ 05 phút」 tiếng Trung nói thế nào?",
        "pinyin": "Chọn cách nói chuẩn HSK 1:",
        "options": [
          "十点零五分 (shí diǎn líng wǔ fēn)",
          "五点十五分 (wǔ diǎn shíwǔ fēn)",
          "十点五十分 (shí diǎn wǔshí fēn)",
          "零点十五分 (líng diǎn shíwǔ fēn)"
        ],
        "answer": 0,
        "explain": "Số phút dưới 10 thường thêm 零 (líng) ở giữa: 十点零五分."
      },
      {
        "id": "e12-r4",
        "prompt": "Đọc đoạn: 「今天上午十点，王医生坐出租车来我家。十点二十分他回医院了。」 — Bác sĩ Vương ở nhà tôi bao lâu?",
        "pinyin": "Jīntiān shàngwǔ shí diǎn, Wáng yīshēng zuò chūzūchē lái wǒ jiā. Shí diǎn èrshí fēn tā huí yīyuàn le.",
        "options": [
          "10 phút",
          "30 phút",
          "20 phút",
          "2 tiếng"
        ],
        "answer": 2,
        "explain": "Đến lúc 10:00 (十点), về lúc 10:20 (十点二十分) -> ở lại 20 phút (二十分钟)."
      }
    ],
    "writing": [
      {
        "id": "e12-w1",
        "type": "arrange",
        "meaning": "Lúc tôi đọc sách, bố đang uống trà.",
        "words": [
          "的时候",
          "看书",
          "我",
          "爸爸在喝茶"
        ],
        "answer": "我看书的时候爸爸在喝茶",
        "pinyin": "Wǒ kànshū de shíhou bàba zài hē chá.",
        "explain": "Mệnh đề thời gian (我看书的时候) đứng đầu câu -> Mệnh đề chính (爸爸在喝茶)."
      },
      {
        "id": "e12-w2",
        "type": "arrange",
        "meaning": "Bạn bè đến nhà tôi ăn cơm.",
        "words": [
          "我家",
          "来",
          "吃米饭",
          "朋友"
        ],
        "answer": "朋友来我家吃米饭",
        "pinyin": "Péngyou lái wǒ jiā chī mǐfàn.",
        "explain": "Chủ ngữ (朋友) + 来 + Địa điểm (我家) + Mục đích (吃米饭)."
      },
      {
        "id": "e12-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Phút\" (đơn vị thời gian)",
        "placeholder": "VD: 分钟 hoặc fenzhong",
        "accepted": [
          "分钟",
          "fenzhong",
          "fēnzhōng",
          "fen zhong"
        ],
        "displayAnswer": "分钟 (fēnzhōng)",
        "explain": "分钟 (fēnzhōng) = phút (khoảng thời gian, VD: 二十分钟 = 20 phút)."
      }
    ]
  },
  {
    "id": "exam-13",
    "title": "Đề 13: Chỉ định, Số lượng & Phản xạ nâng cao",
    "level": "HSK 1 • Toàn diện 150 từ",
    "accent": "#E879F9",
    "listening": [
      {
        "id": "e13-l1",
        "audioText": "这些水果很大，那些苹果太小了。",
        "pinyin": "Zhèxiē shuǐguǒ hěn dà, nàxiē píngguǒ tài xiǎo le.",
        "options": [
          "Những quả táo này rất đắt tiền nên tôi không muốn mua.",
          "Hoa quả bày bán ở cửa hàng này vừa ít lại vừa không tươi.",
          "Những hoa quả này rất to, những quả táo kia nhỏ quá.",
          "Tôi thích ăn những quả táo nhỏ hơn là mấy quả táo to kia."
        ],
        "answer": 2,
        "explain": "这些 (zhèxiē) = những cái này; 那些 (nàxiē) = những cái kia; 大/小 = to/nhỏ."
      },
      {
        "id": "e13-l2",
        "audioText": "你喜欢哪本书？我喜欢这本汉语书。",
        "pinyin": "Nǐ xǐhuan nǎ běn shū? Wǒ xǐhuan zhè běn Hànyǔ shū.",
        "options": [
          "Bạn thích quyển sách nào? Tôi thích quyển sách tiếng Hán này.",
          "Bạn có tất cả mấy quyển sách? Tôi có 3 quyển sách tiếng Trung.",
          "Quyển sách tiếng Hán đặt ở trên bàn kia là của bạn học nào vậy?",
          "Tôi không thích đọc quyển sách này lắm, tôi thích quyển kia hơn."
        ],
        "answer": 0,
        "explain": "哪 + Lượng từ + Danh từ (哪本书) = quyển sách nào?"
      },
      {
        "id": "e13-l3",
        "audioText": "今天来学校的学生很多，老师很少。",
        "pinyin": "Jīntiān lái xuéxiào de xuésheng hěn duō, lǎoshī hěn shǎo.",
        "options": [
          "Hôm nay trường học nghỉ lễ nên không có học sinh hay thầy cô nào.",
          "Cả giáo viên và học sinh trong trường hôm nay đều ở nhà nghỉ ngơi.",
          "Sáng nào học sinh cũng đến trường lúc 8 giờ để bắt đầu lên lớp.",
          "Hôm nay học sinh đến trường rất đông, giáo viên rất ít."
        ],
        "answer": 3,
        "explain": "很多 (hěn duō) = rất nhiều/đông; 很少 (hěn shǎo) = rất ít."
      },
      {
        "id": "e13-l4",
        "audioText": "请问，这件衣服怎么卖？八十块钱。",
        "pinyin": "Qǐngwèn, zhè jiàn yīfu zěnme mài? Bāshí kuài qián.",
        "options": [
          "Bộ quần áo mùa hè này giá 18 tệ, rẻ hơn nhiều so với hôm qua.",
          "Xin hỏi bộ quần áo này bán thế nào ạ? 80 tệ.",
          "Hôm nay tôi muốn đi siêu thị mua khoảng 8 bộ quần áo mới.",
          "Cửa hàng này chỉ bán sách và cốc, hoàn toàn không bán quần áo."
        ],
        "answer": 1,
        "explain": "怎么卖 (zěnme mài) = bán như thế nào (hỏi giá); 八十 = 80."
      },
      {
        "id": "e13-l5",
        "audioText": "桌子上有三个杯子，哪个是你的？",
        "pinyin": "Zhuōzi shàng yǒu sān gè bēizi, nǎge shì nǐ de?",
        "options": [
          "Dưới gầm bàn có 3 cái ghế gỗ, cái nào là chỗ ngồi của bạn?",
          "Cái cốc màu xanh trên bàn kia giá 3 tệ, tôi vừa mới mua.",
          "Tôi đi bộ mệt quá nên muốn uống liền 3 cốc nước lọc mát.",
          "Trên bàn có 3 cái cốc, cái nào là của bạn?"
        ],
        "answer": 3,
        "explain": "哪个 (nǎge) = cái nào; 你的 (nǐ de) = của bạn."
      }
    ],
    "speaking": [
      {
        "id": "e13-s1",
        "hanzi": "这些水果很好吃，我要买一点儿",
        "pinyin": "Zhèxiē shuǐguǒ hěn hǎochī, wǒ yào mǎi yìdiǎnr",
        "meaning": "Những hoa quả này rất ngon, tôi muốn mua một ít",
        "keywords": [
          "这些",
          "水果",
          "一点儿"
        ]
      },
      {
        "id": "e13-s2",
        "hanzi": "请问，哪只小猫是你的",
        "pinyin": "Qǐngwèn, nǎ zhī xiǎo māo shì nǐ de",
        "meaning": "Xin hỏi, con mèo nhỏ nào là của bạn?",
        "keywords": [
          "请问",
          "小猫",
          "你的"
        ]
      },
      {
        "id": "e13-s3",
        "hanzi": "今天的菜太多了，我们都吃不完",
        "pinyin": "Jīntiān de cài tài duō le, wǒmen dōu chī bù wán",
        "meaning": "Món ăn hôm nay nhiều quá, chúng ta đều ăn không hết",
        "keywords": [
          "今天",
          "太多",
          "我们"
        ]
      }
    ],
    "reading": [
      {
        "id": "e13-r1",
        "prompt": "Phân biệt 这 và 哪: 「你想买___件衣服？」 (Bạn muốn mua chiếc áo nào?)",
        "pinyin": "Nǐ xiǎng mǎi ___ jiàn yīfu?",
        "options": [
          "这 (zhè)",
          "哪 (nǎ)",
          "那 (nà)",
          "谁 (shéi)"
        ],
        "answer": 1,
        "explain": "Câu hỏi lựa chọn (\"cái nào\") phải dùng 哪 (nǎ, thanh 3)."
      },
      {
        "id": "e13-r2",
        "prompt": "Chọn nghĩa đúng của cụm: 「那些同学」",
        "pinyin": "nàxiē tóngxué",
        "options": [
          "Một bạn học này",
          "Tất cả giáo viên",
          "Những bạn học kia",
          "Bạn học của ai"
        ],
        "answer": 2,
        "explain": "那些 (nàxiē) = những... kia (số nhiều)."
      },
      {
        "id": "e13-r3",
        "prompt": "Chọn câu đúng nghĩa \"Cái máy tính này to quá!\":",
        "pinyin": "Chọn đáp án chuẩn HSK 1:",
        "options": [
          "这台电脑太大了！",
          "这台电脑太小了！",
          "那台电脑很少！",
          "电脑在桌子下面。"
        ],
        "answer": 0,
        "explain": "大 (dà) = to, lớn; 太 + Tính từ + 了 = quá... rồi."
      },
      {
        "id": "e13-r4",
        "prompt": "Đọc đoạn: 「大卫有很多中国书，他的朋友很少看书，喜欢看电视。」 — Bạn của Đại Vệ thích làm gì?",
        "pinyin": "Dàwèi yǒu hěn duō Zhōngguó shū, tā de péngyou hěn shǎo kànshū, xǐhuan kàn diànshì.",
        "options": [
          "Xem tivi",
          "Đọc sách Trung Quốc",
          "Đi mua sắm",
          "Uống cà phê"
        ],
        "answer": 0,
        "explain": "他的朋友...喜欢看电视 = Bạn của anh ấy thích xem tivi."
      }
    ],
    "writing": [
      {
        "id": "e13-w1",
        "type": "arrange",
        "meaning": "Những quả táo này rất to.",
        "words": [
          "很大",
          "苹果",
          "这些"
        ],
        "answer": "这些苹果很大",
        "pinyin": "Zhèxiē píngguǒ hěn dà.",
        "explain": "Chỉ định số nhiều (这些) + Danh từ (苹果) + 很大."
      },
      {
        "id": "e13-w2",
        "type": "arrange",
        "meaning": "Bạn muốn uống tách trà nào?",
        "words": [
          "喝",
          "想",
          "哪杯茶",
          "你"
        ],
        "answer": "你想喝哪杯茶",
        "pinyin": "Nǐ xiǎng hē nǎ bēi chá.",
        "explain": "Chủ ngữ (你) + 想喝 + Cụm nghi vấn (哪杯茶)."
      },
      {
        "id": "e13-w3",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Những cái này\" (Zhèxiē)",
        "placeholder": "VD: 这些 hoặc zhexie",
        "accepted": [
          "这些",
          "zhexie",
          "zhèxiē",
          "zhe xie"
        ],
        "displayAnswer": "这些 (zhèxiē)",
        "explain": "这些 (zhèxiē) = những cái này."
      },
      {
        "id": "e13-w4",
        "type": "typing",
        "meaning": "Gõ chữ Hán hoặc Pinyin cho: \"Xinh đẹp\" (Piàoliang)",
        "placeholder": "VD: 漂亮 hoặc piaoliang",
        "accepted": [
          "漂亮",
          "piaoliang",
          "piàoliang"
        ],
        "displayAnswer": "漂亮 (piàoliang)",
        "explain": "漂亮 (piàoliang) = xinh đẹp."
      }
    ]
  }
];

export const HSK1_EXAMS = [...HSK1_CORE_EXAMS, ...HSK1_3_0_EXAMS];
