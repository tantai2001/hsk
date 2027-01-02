import { OFFICIAL_EXAM_1 } from './officialExam1.js';
import { OFFICIAL_EXAM_2 } from './officialExam2.js';
import { OFFICIAL_EXAM_3 } from './officialExam3.js';
import { OFFICIAL_EXAM_4 } from './officialExam4.js';
import { OFFICIAL_EXAM_5 } from './officialExam5.js';
import { buildStagePracticeExam } from '../utils/stageExamGenerator.js';

const STAGE_EXAM_1_2 = buildStagePracticeExam({
  id: 'official-stage-1-2',
  code: 'HSK1-S02',
  title: 'Đề Ôn Chặng 1–2 (20 từ đầu)',
  subtitle: 'Mở ở 20 từ • Ôn sâu 爱 → 病 • Lấn chặng kèm nghĩa',
  level: 'Chặng 1–2 (20 từ)',
  milestoneWords: 20,
  stageStart: 1,
  stageEnd: 2,
  accent: '#FACC15',
  seed: 102,
});

const STAGE_EXAM_3_4 = buildStagePracticeExam({
  id: 'official-stage-3-4',
  code: 'HSK1-S04',
  title: 'Đề Ôn Chặng 3–4 (Từ 21–40)',
  subtitle: 'Mở ở 40 từ • Ôn sâu 比 → 唱歌 • Lấn chặng kèm nghĩa',
  level: 'Chặng 3–4 (40 từ)',
  milestoneWords: 40,
  stageStart: 3,
  stageEnd: 4,
  accent: '#4ADE80',
  seed: 104,
});

const STAGE_EXAM_5_6 = buildStagePracticeExam({
  id: 'official-stage-5-6',
  code: 'HSK1-S06',
  title: 'Đề Ôn Chặng 5–6 (Từ 41–60)',
  subtitle: 'Mở ở 60 từ • Ôn sâu 车 → 打球 • Lấn chặng kèm nghĩa',
  level: 'Chặng 5–6 (60 từ)',
  milestoneWords: 60,
  stageStart: 5,
  stageEnd: 6,
  accent: '#38BDF8',
  seed: 106,
});

const STAGE_EXAM_7_8 = buildStagePracticeExam({
  id: 'official-stage-7-8',
  code: 'HSK1-S08',
  title: 'Đề Ôn Chặng 7–8 (Từ 61–80)',
  subtitle: 'Mở ở 80 từ • Ôn sâu 大 → 电视 • Lấn chặng kèm nghĩa',
  level: 'Chặng 7–8 (80 từ)',
  milestoneWords: 80,
  stageStart: 7,
  stageEnd: 8,
  accent: '#C084FC',
  seed: 108,
});

const STAGE_EXAM_9_10 = buildStagePracticeExam({
  id: 'official-stage-9-10',
  code: 'HSK1-S10',
  title: 'Đề Ôn Chặng 9–10 (Từ 81–100)',
  subtitle: 'Mở ở 100 từ • Ôn sâu 电视机 → 饭店 • Lấn chặng kèm nghĩa',
  level: 'Chặng 9–10 (100 từ)',
  milestoneWords: 100,
  stageStart: 9,
  stageEnd: 10,
  accent: '#FB923C',
  seed: 110,
});

const STAGE_EXAM_11_15 = buildStagePracticeExam({
  id: 'official-stage-11-15',
  code: 'HSK1-S15',
  title: 'Đề Ôn Chặng 11–15 (Từ 101–150)',
  subtitle: 'Mở ở 150 từ • Ôn sâu 房间 → 花 • Lấn chặng kèm nghĩa',
  level: 'Chặng 11–15 (150 từ)',
  milestoneWords: 150,
  stageStart: 11,
  stageEnd: 15,
  accent: '#2DD4BF',
  seed: 115,
});

const STAGE_EXAM_16_20 = buildStagePracticeExam({
  id: 'official-stage-16-20',
  code: 'HSK1-S20',
  title: 'Đề Ôn Chặng 16–20 (Từ 151–200)',
  subtitle: 'Mở ở 200 từ • Ôn sâu 话 → 课本 • Lấn chặng kèm nghĩa',
  level: 'Chặng 16–20 (200 từ)',
  milestoneWords: 200,
  stageStart: 16,
  stageEnd: 20,
  accent: '#F472B6',
  seed: 120,
});

const STAGE_EXAM_26_30 = buildStagePracticeExam({
  id: 'official-stage-26-30',
  code: 'HSK1-S30',
  title: 'Đề Ôn Chặng 26–30 (Từ 251–300)',
  subtitle: 'Mở ở 300 từ • Ôn sâu 哪里 → 请坐 • Lấn chặng kèm nghĩa',
  level: 'Chặng 26–30 (300 từ)',
  milestoneWords: 300,
  stageStart: 26,
  stageEnd: 30,
  accent: '#A78BFA',
  seed: 130,
});

export const OFFICIAL_HSK1_EXAMS = [
  STAGE_EXAM_1_2,
  STAGE_EXAM_3_4,
  STAGE_EXAM_5_6,
  STAGE_EXAM_7_8,
  STAGE_EXAM_9_10,
  OFFICIAL_EXAM_1,
  { ...OFFICIAL_EXAM_2, id: 'official-hsk1-2-v2' },
  STAGE_EXAM_11_15,
  STAGE_EXAM_16_20,
  OFFICIAL_EXAM_3,
  STAGE_EXAM_26_30,
  OFFICIAL_EXAM_4,
  OFFICIAL_EXAM_5,
];
