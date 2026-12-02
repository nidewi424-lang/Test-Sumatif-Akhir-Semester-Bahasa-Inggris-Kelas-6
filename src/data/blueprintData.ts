import { Question, QuestionBlueprint, CognitiveLevel, Difficulty } from '../types';

/**
 * Data Acuan Matriks Kisi-Kisi Penulisan Soal Tes Sumatif
 * Kurikulum Merdeka - Fase C (Kelas VI) Mata Pelajaran Bahasa Inggris
 * Lingkup Materi: My Fresh Vegetables, Our Hygiene Habits, Simple Past Tense
 * Fokus KKTP: Modifikasi Kalimat, Past Activities, Hygiene Habits
 */

export interface BlueprintDefinition {
  elemen: string;
  tujuanPembelajaran: string;
  indikatorSoal: string;
  levelKognitif: CognitiveLevel;
  bobotSkor: number;
}

// Peta acuan default 32 butir soal Kurikulum Merdeka (20 PG, 3 PGK, 9 PGK Kategori)
export const DEFAULT_BLUEPRINT_MAP: Record<number, BlueprintDefinition> = {
  1: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kosakata nama-nama sayuran segar dalam bahasa Inggris melalui stimulus visual.',
    indikatorSoal:
      'Disajikan gambar keranjang berisi beragam sayuran segar (wortel, bayam, tomat, brokoli, mentimun, terung), peserta didik dapat memilih kelompok nama sayuran yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  2: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memahami deskripsi ciri fisik dan manfaat sayuran dalam percakapan sederhana.',
    indikatorSoal:
      'Disajikan dialog singkat tentang ciri fisik sayuran berwarna oranye dan renyah, peserta didik dapat menentukan nama sayuran yang dimaksud.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  3: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi susunan kata acak menjadi kalimat deklaratif yang bermakna tentang sayuran segar.',
    indikatorSoal:
      'Disajikan kata-kata acak terkait kebiasaan makan sayuran segar, peserta didik dapat menyusunnya menjadi kalimat bahasa Inggris yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  4: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kalimat positif menjadi kalimat negatif dengan struktur tata bahasa yang tepat.',
    indikatorSoal:
      'Disajikan kalimat positif Simple Present Tense tentang membeli bayam, peserta didik dapat memodifikasinya menjadi kalimat negatif menggunakan "does not + V1".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  5: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kebutuhan bahan sayuran berdasarkan ciri warna dan bentuk daunnya.',
    indikatorSoal:
      'Disajikan deskripsi kebutuhan sayuran berdaun hijau dan sayuran panjang berwarna ungu untuk memasak, peserta didik dapat menentukan pasangan sayuran yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  6: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kalimat bentuk tunggal (singular) menjadi bentuk jamak (plural) secara akurat.',
    indikatorSoal:
      'Disajikan kalimat tunggal "There is one fresh tomato and one green cucumber...", peserta didik dapat memodifikasinya ke dalam bentuk jamak dengan "There are" dan akhiran jamak yang benar.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  7: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi kebiasaan menjaga kebersihan diri melalui gambar aktivitas.',
    indikatorSoal:
      'Disajikan gambar seorang siswa mencuci tangan dengan sabun dan air mengalir, peserta didik dapat memilih kalimat deskripsi aktivitas kebersihan yang tepat.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  8: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memahami tujuan dan manfaat kebiasaan menjaga kebersihan gigi sehari-hari.',
    indikatorSoal:
      'Disajikan gambar siswa menyikat gigi di depan cermin, peserta didik dapat menentukan alasan pentingnya melakukan kebiasaan tersebut dua kali sehari.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  9: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kata-kata acak menjadi kalimat ajakan/perintah tentang kebiasaan hidup bersih.',
    indikatorSoal:
      'Disajikan kata acak bertema mencuci tangan sebelum makan, peserta didik dapat menyusun kalimat imperatif yang tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  10: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat menentukan tindakan hygiene habits yang tepat sesuai situasi aktivitas fisik.',
    indikatorSoal:
      'Disajikan situasi siswa berkeringat setelah bermain sepak bola, peserta didik dapat memilih tindakan menjaga kebersihan tubuh yang paling tepat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  11: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kalimat pernyataan bermodal "must" menjadi kalimat tanya (interrogative).',
    indikatorSoal:
      'Disajikan kalimat "We must throw the garbage into the trash bin", peserta didik dapat memodifikasinya menjadi kalimat tanya yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  12: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi gagasan utama teks pendek tentang rutinitas kebersihan pribadi.',
    indikatorSoal:
      'Disajikan paragraf singkat tentang rutinitas Minggu pagi Putu, peserta didik dapat menentukan ide pokok mengenai kebiasaan kebersihan diri dan kamar tidur.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  13: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi ketepatan struktur tata bahasa pada kalimat tentang kebiasaan higienis.',
    indikatorSoal:
      'Disajikan empat pilihan kalimat tentang kebiasaan menutup mulut saat bersin, peserta didik dapat menganalisis dan memilih kalimat yang benar secara tata bahasa.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  14: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menggunakan kata kerja lampau (irregular verbs) untuk menceritakan aktivitas akhir pekan lalu.',
    indikatorSoal:
      'Disajikan gambar keluarga piknik di pantai dan kalimat rumpang bertanda waktu "Last Sunday", peserta didik dapat melengkapi dengan pasangan Verb 2 (went - had).',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  15: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kalimat Simple Present Tense menjadi kalimat Simple Past Tense.',
    indikatorSoal:
      'Disajikan kalimat present tentang mencuci sayuran dan memasak sup, peserta didik dapat memodifikasinya ke bentuk lampau menggunakan Verb 2 dan keterangan "yesterday".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  16: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat melengkapi dialog mengenai kegiatan kebersihan di sekolah pada waktu lampau.',
    indikatorSoal:
      'Disajikan dialog tentang kegiatan menyapu kelas kemarin pagi, peserta didik dapat menentukan bentuk Verb 2 yang tepat untuk melengkapi kalimat.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  17: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kalimat positif Simple Past Tense menjadi kalimat negatif.',
    indikatorSoal:
      'Disajikan kalimat lampau "Edo drank two glasses of warm water two hours ago", peserta didik dapat mengubahnya menjadi kalimat negatif menggunakan "did not + V1".',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  18: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memodifikasi kata acak menjadi kalimat tanya WH-Question dalam Simple Past Tense.',
    indikatorSoal:
      'Disajikan kata-kata acak beserta tanda tanya, peserta didik dapat menyusun kalimat tanya lampau dengan struktur "What + did + Subject + V1?".',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  19: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memahami informasi tersurat dari teks narasi pendek tentang aktivitas lampau.',
    indikatorSoal:
      'Disajikan cerita singkat kunjungan kelas VI ke kebun sayur di Bedugul minggu lalu, peserta didik dapat mengidentifikasi aktivitas yang dilakukan siswa.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  20: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis ketepatan penggunaan irregular verb bentuk kedua (V2) dalam kalimat lampau.',
    indikatorSoal:
      'Disajikan empat kalimat dengan variasi kata kerja lampau, peserta didik dapat memilih kalimat yang menggunakan irregular verb V2 secara tepat.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  21: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi lebih dari satu pernyataan benar mengenai manfaat dan cara mengolah sayuran segar.',
    indikatorSoal:
      'Disajikan tiga pernyataan tentang sayuran segar (PGK 3 opsi), peserta didik dapat memilih seluruh pernyataan yang benar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  22: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mendeskripsikan berbagai aktivitas kebersihan kelas berdasarkan stimulus gambar.',
    indikatorSoal:
      'Disajikan gambar dua siswa membersihkan kelas dan 3 pilihan pernyataan (PGK 3 opsi), peserta didik dapat memilih seluruh deskripsi yang sesuai dengan gambar.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  23: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi kebenaran tata bahasa kalimat positif, negatif, dan tanya pada Simple Past Tense.',
    indikatorSoal:
      'Disajikan tiga kalimat berpola Simple Past Tense (PGK 3 opsi), peserta didik dapat memilih kalimat-kalimat yang benar secara tata bahasa.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  24: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi informasi rinci dari teks tentang belanja dan penyimpanan sayuran segar.',
    indikatorSoal:
      'Disajikan teks singkat belanja sayuran Mrs. Ayu dan 3 deskripsi pernyataan, peserta didik dapat menentukan status Benar atau Salah tiap pernyataan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  25: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat menganalisis kesesuaian teks aktivitas lampau memasak sayuran dengan stimulus gambar.',
    indikatorSoal:
      'Disajikan gambar anak membantu ibu memasak sup sayur di dapur beserta teks cerita lampau, peserta didik dapat menentukan Benar atau Salah pada 3 pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  26: {
    elemen: 'My Fresh Vegetables',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi ketepatan modifikasi kalimat tunggal-jamak, negatif, dan tanya bertema sayuran.',
    indikatorSoal:
      'Disajikan 3 hasil modifikasi kalimat bertema My Fresh Vegetables, peserta didik dapat menilai Benar atau Salah untuk masing-masing modifikasi.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  27: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat membedakan kebiasaan hidup bersih yang sehat dengan kebiasaan buruk bagi kesehatan.',
    indikatorSoal:
      'Disajikan 3 pernyataan kebiasaan sehari-hari terkait kebersihan diri, peserta didik dapat menentukan Benar atau Salah tiap kebiasaan.',
    levelKognitif: 'L1',
    bobotSkor: 1,
  },
  28: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat memahami informasi dan kebiasaan kebersihan lingkungan sekolah dari teks deskriptif.',
    indikatorSoal:
      'Disajikan teks program Jumat Bersih di SD Negeri 1 Yeh Kuning, peserta didik dapat menentukan nilai kebenaran (Benar/Salah) pada 3 pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  29: {
    elemen: 'Our Hygiene Habits',
    tujuanPembelajaran:
      'Peserta didik dapat mengevaluasi ketepatan gramatika kalimat modifikasi bertema Our Hygiene Habits.',
    indikatorSoal:
      'Disajikan 3 kalimat tentang kebiasaan kebersihan (positif, tanya, imperatif), peserta didik dapat menentukan ketepatan tata bahasa (Benar/Salah).',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  30: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat mengidentifikasi rincian aktivitas masa lampau dari catatan harian (diary) siswa.',
    indikatorSoal:
      'Disajikan catatan harian kegiatan kemarin pagi Bagas, peserta didik dapat menilai Benar atau Salah pada 3 pernyataan terkait aktivitas lampau tersebut.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
  31: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memverifikasi hasil modifikasi kalimat ke bentuk positif, negatif, dan tanya Simple Past Tense.',
    indikatorSoal:
      'Disajikan 3 contoh transformasi kalimat ke Simple Past Tense, peserta didik dapat menentukan Benar atau Salah masing-masing modifikasi.',
    levelKognitif: 'L3',
    bobotSkor: 1,
  },
  32: {
    elemen: 'Simple Past Tense',
    tujuanPembelajaran:
      'Peserta didik dapat memahami keterkaitan aktivitas lampau, berkebun sayuran, dan kebiasaan mencuci tangan dalam dialog.',
    indikatorSoal:
      'Disajikan dialog kegiatan akhir pekan lalu Ayu bersama ayah, peserta didik dapat menentukan Benar atau Salah pada 3 pernyataan.',
    levelKognitif: 'L2',
    bobotSkor: 1,
  },
};

/**
 * Format label bentuk soal
 */
export function getBentukSoalLabel(type: string): string {
  switch (type) {
    case 'pg':
      return 'Pilihan Ganda (PG)';
    case 'pgk':
      return 'Pilihan Ganda Kompleks (PGK)';
    case 'pgk_kategori':
      return 'Benar / Salah (PGK Kategori)';
    default:
      return 'Pilihan Ganda';
  }
}

/**
 * Format label level kognitif
 */
export function getCognitiveLevelLabel(level: CognitiveLevel): string {
  switch (level) {
    case 'L1':
      return 'L1 (Pemahaman / Mengingat)';
    case 'L2':
      return 'L2 (Aplikasi / Penerapan)';
    case 'L3':
      return 'L3 (Penalaran / Analisis HOTS)';
    default:
      return 'L2 (Aplikasi)';
  }
}

/**
 * Mendapatkan format string ringkas kunci jawaban
 */
export function formatCorrectAnswer(q: Question): string {
  if (q.type === 'pg') {
    return typeof q.correctAnswer === 'string' ? q.correctAnswer : 'A';
  }
  if (q.type === 'pgk') {
    if (Array.isArray(q.correctAnswer)) {
      return q.correctAnswer.join(', ');
    }
    return String(q.correctAnswer || 'A');
  }
  if (q.type === 'pgk_kategori') {
    if (q.statements && q.statements.length > 0) {
      return q.statements
        .map((st, i) => `${i + 1}:${st.correctAnswer ? 'B' : 'S'}`)
        .join(', ');
    }
    return 'B/S';
  }
  return '-';
}

/**
 * Menghasilkan metadata blueprint lengkap untuk butir soal tertentu
 */
export function getQuestionBlueprint(q: Question, index: number): QuestionBlueprint {
  const def = DEFAULT_BLUEPRINT_MAP[q.id];

  // Gunakan data dari definisi atau field internal question, atau inferensi logis
  const elemen =
    q.elemen ||
    (def ? def.elemen : inferElemenFromTopic(q.topic));

  const levelKognitif: CognitiveLevel =
    q.levelKognitif ||
    (def ? def.levelKognitif : inferLevelFromDifficulty(q.difficulty));

  const tujuanPembelajaran =
    q.tujuanPembelajaran ||
    (def
      ? def.tujuanPembelajaran
      : `Peserta didik mampu menerapkan materi ${q.topic} dalam konteks bahasa Inggris.`);

  const indikatorSoal =
    q.indikatorSoal ||
    (def
      ? def.indikatorSoal
      : `Disajikan stimulus soal tentang ${q.topic}, peserta didik dapat menentukan jawaban yang tepat.`);

  const bobotSkor = q.bobot || (def ? def.bobotSkor : 1);

  return {
    questionId: q.id,
    noSoal: index + 1,
    elemen,
    tujuanPembelajaran,
    materiPokok: q.topic,
    indikatorSoal,
    levelKognitif,
    levelKognitifLabel: getCognitiveLevelLabel(levelKognitif),
    bentukSoal: getBentukSoalLabel(q.type),
    kunciJawaban: formatCorrectAnswer(q),
    bobotSkor,
    difficulty: q.difficulty,
  };
}

function inferElemenFromTopic(topic: string): string {
  const t = topic.toLowerCase();
  if (t.includes('vegetable')) {
    return 'My Fresh Vegetables';
  }
  if (t.includes('hygiene')) {
    return 'Our Hygiene Habits';
  }
  if (t.includes('past')) {
    return 'Simple Past Tense';
  }
  return 'My Fresh Vegetables';
}

function inferLevelFromDifficulty(diff: Difficulty): CognitiveLevel {
  if (diff === 'Mudah') return 'L1';
  if (diff === 'Sukar') return 'L3';
  return 'L2';
}

/**
 * Menghitung rekapitulasi distribusi kisi-kisi soal
 */
export function getBlueprintStatistics(questions: Question[]) {
  const total = questions.length;
  const blueprints = questions.map((q, idx) => getQuestionBlueprint(q, idx));

  // Distribusi Elemen
  const elemenCountMap: Record<string, number> = {};
  // Distribusi Level Kognitif
  const levelCountMap: Record<CognitiveLevel, number> = { L1: 0, L2: 0, L3: 0 };
  // Distribusi Tingkat Kesukaran
  const diffCountMap: Record<Difficulty, number> = { Mudah: 0, Sedang: 0, Sukar: 0 };
  // Distribusi Bentuk Soal
  const typeCountMap: Record<string, number> = { pg: 0, pgk: 0, pgk_kategori: 0 };

  blueprints.forEach((bp, idx) => {
    // Elemen
    elemenCountMap[bp.elemen] = (elemenCountMap[bp.elemen] || 0) + 1;
    // Level
    levelCountMap[bp.levelKognitif] = (levelCountMap[bp.levelKognitif] || 0) + 1;
    // Diff
    const q = questions[idx];
    if (q) {
      diffCountMap[q.difficulty] = (diffCountMap[q.difficulty] || 0) + 1;
      typeCountMap[q.type] = (typeCountMap[q.type] || 0) + 1;
    }
  });

  const elemenDistribution = Object.entries(elemenCountMap).map(([elemen, count]) => ({
    elemen,
    count,
    percentage: total > 0 ? Math.round((count / total) * 100) : 0,
  }));

  const levelDistribution = [
    {
      level: 'L1' as const,
      label: 'L1 (Pemahaman / C1-C2)',
      desc: 'Mengingat & Memahami kosakata/konsep dasar',
      count: levelCountMap.L1,
      percentage: total > 0 ? Math.round((levelCountMap.L1 / total) * 100) : 0,
      color: 'blue',
    },
    {
      level: 'L2' as const,
      label: 'L2 (Aplikasi / C3)',
      desc: 'Menerapkan & memodifikasi kalimat dalam konteks',
      count: levelCountMap.L2,
      percentage: total > 0 ? Math.round((levelCountMap.L2 / total) * 100) : 0,
      color: 'emerald',
    },
    {
      level: 'L3' as const,
      label: 'L3 (Penalaran / C4-C6 HOTS)',
      desc: 'Menganalisis & mengevaluasi struktur kalimat',
      count: levelCountMap.L3,
      percentage: total > 0 ? Math.round((levelCountMap.L3 / total) * 100) : 0,
      color: 'amber',
    },
  ];

  const difficultyDistribution = [
    {
      difficulty: 'Mudah' as const,
      count: diffCountMap.Mudah,
      percentage: total > 0 ? Math.round((diffCountMap.Mudah / total) * 100) : 0,
      color: 'emerald',
    },
    {
      difficulty: 'Sedang' as const,
      count: diffCountMap.Sedang,
      percentage: total > 0 ? Math.round((diffCountMap.Sedang / total) * 100) : 0,
      color: 'blue',
    },
    {
      difficulty: 'Sukar' as const,
      count: diffCountMap.Sukar,
      percentage: total > 0 ? Math.round((diffCountMap.Sukar / total) * 100) : 0,
      color: 'rose',
    },
  ];

  const typeDistribution = [
    {
      type: 'pg',
      label: 'Pilihan Ganda (PG)',
      count: typeCountMap.pg,
      percentage: total > 0 ? Math.round((typeCountMap.pg / total) * 100) : 0,
    },
    {
      type: 'pgk',
      label: 'Pilihan Ganda Kompleks (PGK)',
      count: typeCountMap.pgk,
      percentage: total > 0 ? Math.round((typeCountMap.pgk / total) * 100) : 0,
    },
    {
      type: 'pgk_kategori',
      label: 'Benar / Salah (PGK Kategori)',
      count: typeCountMap.pgk_kategori,
      percentage: total > 0 ? Math.round((typeCountMap.pgk_kategori / total) * 100) : 0,
    },
  ];

  return {
    total,
    blueprints,
    elemenDistribution,
    levelDistribution,
    difficultyDistribution,
    typeDistribution,
  };
}
