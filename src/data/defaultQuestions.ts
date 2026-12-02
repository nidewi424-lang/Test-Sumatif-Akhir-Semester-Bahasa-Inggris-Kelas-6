import { Question } from '../types';
import freshVegetablesImg from '../assets/images/fresh_vegetables_basket_1796189967099.jpg';
import washingHandsImg from '../assets/images/washing_hands_soap_1796189968697.jpg';
import brushingTeethImg from '../assets/images/brushing_teeth_habit_1796189969304.jpg';
import cleaningClassroomImg from '../assets/images/cleaning_classroom_team_1796189972817.jpg';
import beachPicnicImg from '../assets/images/beach_weekend_picnic_1796189969924.jpg';
import cookingKitchenImg from '../assets/images/cooking_vegetables_kitchen_1796189970053.jpg';

export const INITIAL_QUESTIONS: Question[] = [
  // =========================================================================
  // 1. PILIHAN GANDA (20 SOAL: ID 1 - 20)
  // =========================================================================
  {
    id: 1,
    type: 'pg',
    topic: 'My Fresh Vegetables',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Mudah',
    imageUrl: freshVegetablesImg,
    imageAlt: 'A woven basket full of fresh carrots, spinach, tomatoes, broccoli, cucumbers, and eggplants',
    text: 'Look at the picture! Mother bought a basket of fresh vegetables at the morning market. Which group of vegetables can you see in the basket?',
    options: [
      { id: 'A', text: 'Carrots, spinach, tomatoes, broccoli, cucumbers, and eggplants' },
      { id: 'B', text: 'Potatoes, pineapples, mangoes, cabbages, and watermelons' },
      { id: 'C', text: 'Carrots, apples, bananas, onions, and red chilies' },
      { id: 'D', text: 'Spinach, grapes, corn, pumpkins, and strawberries' },
    ],
    correctAnswer: 'A',
    explanation:
      'Pada gambar keranjang sayuran terlihat wortel (carrots), bayam (spinach), tomat (tomatoes), brokoli (broccoli), mentimun (cucumbers), dan terung ungu (eggplants).',
  },
  {
    id: 2,
    type: 'pg',
    topic: 'My Fresh Vegetables',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Mudah',
    text: 'Read the dialogue below:\nLina: "What vegetable do rabbits love to eat? It is orange, crunchy, and good for our eyes."\nSiti: "It is a ...!"',
    options: [
      { id: 'A', text: 'cucumber' },
      { id: 'B', text: 'carrot' },
      { id: 'C', text: 'cabbage' },
      { id: 'D', text: 'cauliflower' },
    ],
    correctAnswer: 'B',
    explanation:
      'Sayuran berwarna oranye, renyah (crunchy), disukai kelinci, dan baik untuk kesehatan mata adalah carrot (wortel).',
  },
  {
    id: 3,
    type: 'pg',
    topic: 'My Fresh Vegetables (Modifikasi Kalimat)',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sedang',
    text: 'Arrange the jumbled words below into a correct sentence:\n(fresh) - (likes) - (Made) - (eating) - (vegetables) - (every day)',
    options: [
      { id: 'A', text: 'Made eating likes fresh vegetables every day.' },
      { id: 'B', text: 'Fresh vegetables Made likes eating every day.' },
      { id: 'C', text: 'Made likes eating fresh vegetables every day.' },
      { id: 'D', text: 'Every day likes Made eating vegetables fresh.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Susunan kalimat yang benar berpola Subject + Verb + Object + Adverb: "Made likes eating fresh vegetables every day." (Made suka makan sayuran segar setiap hari).',
  },
  {
    id: 4,
    type: 'pg',
    topic: 'My Fresh Vegetables (Modifikasi Kalimat)',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sedang',
    text: 'Modify this sentence into the negative form:\n"Dayu buys two kilograms of fresh spinach at the traditional market."',
    options: [
      { id: 'A', text: 'Dayu does not buy two kilograms of fresh spinach at the traditional market.' },
      { id: 'B', text: 'Dayu do not buys two kilograms of fresh spinach at the traditional market.' },
      { id: 'C', text: 'Dayu does not buys two kilograms of fresh spinach at the traditional market.' },
      { id: 'D', text: 'Dayu did not bought two kilograms of fresh spinach at the traditional market.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat awal berbentuk Simple Present Tense dengan subjek tunggal "Dayu" (Verb-s: buys). Bentuk negatifnya memakai "does not + Verb 1 (buy)", sehingga menjadi: "Dayu does not buy two kilograms of fresh spinach at the traditional market."',
  },
  {
    id: 5,
    type: 'pg',
    topic: 'My Fresh Vegetables',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sedang',
    text: 'Mother wants to make gado-gado and vegetable soup. She needs green leafy vegetables and long purple vegetables. Which pair of vegetables should she choose?',
    options: [
      { id: 'A', text: 'Garlic and ginger' },
      { id: 'B', text: 'Spinach and eggplant' },
      { id: 'C', text: 'Onion and chili' },
      { id: 'D', text: 'Potato and radish' },
    ],
    correctAnswer: 'B',
    explanation:
      'Green leafy vegetable (sayuran berdaun hijau) adalah spinach (bayam), sedangkan long purple vegetable (sayuran ungu panjang) adalah eggplant (terung).',
  },
  {
    id: 6,
    type: 'pg',
    topic: 'My Fresh Vegetables (Modifikasi Kalimat)',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sukar',
    text: 'Change the following singular sentence into a correct plural form:\n"There is one fresh tomato and one green cucumber on the kitchen table."',
    options: [
      { id: 'A', text: 'There is three fresh tomatos and two green cucumbers on the kitchen table.' },
      { id: 'B', text: 'There are three fresh tomato and two green cucumber on the kitchen table.' },
      { id: 'C', text: 'There are three fresh tomatoes and two green cucumbers on the kitchen table.' },
      { id: 'D', text: 'There are three fresh tomatoes and two green cucumberes on the kitchen table.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Dalam bentuk jamak (plural): "There is" berubah menjadi "There are", kata benda berakhiran -o seperti "tomato" menjadi "tomatoes", dan "cucumber" menjadi "cucumbers".',
  },
  {
    id: 7,
    type: 'pg',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Mudah',
    imageUrl: washingHandsImg,
    imageAlt: 'A student washing hands thoroughly with soap and running water at a sink',
    text: 'Look at the picture! What hygiene habit is the boy doing to keep germs away before eating?',
    options: [
      { id: 'A', text: 'He is brushing his hair with a comb.' },
      { id: 'B', text: 'He is washing his hands with soap and running water.' },
      { id: 'C', text: 'He is cutting his fingernails with a nail clipper.' },
      { id: 'D', text: 'He is sweeping the bathroom floor.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Gambar menunjukkan seorang anak laki-laki sedang mencuci tangan dengan sabun dan air mengalir ("washing his hands with soap and running water").',
  },
  {
    id: 8,
    type: 'pg',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Mudah',
    imageUrl: brushingTeethImg,
    imageAlt: 'A smiling girl brushing her teeth in front of a bathroom mirror',
    text: 'Observe the picture carefully! Why is it important for the girl to do this hygiene habit twice a day?',
    options: [
      { id: 'A', text: 'To make her shoes look shiny and clean' },
      { id: 'B', text: 'To keep her teeth healthy, clean, and free from cavities' },
      { id: 'C', text: 'To wash away dust from her school uniform' },
      { id: 'D', text: 'To make her bedroom smell like fresh flowers' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada gambar, siswa sedang menyikat gigi (brushing teeth). Kebiasaan menyikat gigi dua kali sehari menjaga gigi tetap sehat, bersih, dan bebas dari gigi berlubang (cavities).',
  },
  {
    id: 9,
    type: 'pg',
    topic: 'Our Hygiene Habits (Modifikasi Kalimat)',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    text: 'Arrange these words into a meaningful hygiene advice sentence:\n(before) - (Wash) - (your) - (meals) - (hands) - (having) - (with soap)',
    options: [
      { id: 'A', text: 'Wash your hands with soap before having meals.' },
      { id: 'B', text: 'Before having meals your hands wash with soap.' },
      { id: 'C', text: 'Your hands wash before having meals with soap.' },
      { id: 'D', text: 'Wash with soap before meals having your hands.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Kalimat perintah/anjuran (imperative sentence) diawali kata kerja dasar "Wash", diikuti objek "your hands with soap", dan keterangan waktu "before having meals".',
  },
  {
    id: 10,
    type: 'pg',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    text: 'Raka wants to prevent skin diseases and keep his body fresh after playing football in the afternoon. What should Raka do?',
    options: [
      { id: 'A', text: 'He should sleep immediately with his muddy shoes on.' },
      { id: 'B', text: 'He should take a bath using clean water and soap.' },
      { id: 'C', text: 'He should eat snacks without washing his hands.' },
      { id: 'D', text: 'He should wear the same sweaty uniform tomorrow.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Setelah bermain sepak bola dan berkeringat, kebiasaan hidup bersih yang tepat adalah mandi menggunakan air bersih dan sabun ("take a bath using clean water and soap").',
  },
  {
    id: 11,
    type: 'pg',
    topic: 'Our Hygiene Habits (Modifikasi Kalimat)',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    text: 'Modify the sentence below into a polite interrogative (question) sentence:\n"We must throw the garbage into the trash bin."',
    options: [
      { id: 'A', text: 'Do must we throw the garbage into the trash bin?' },
      { id: 'B', text: 'Are we must throw the garbage into the trash bin?' },
      { id: 'C', text: 'Must we throw the garbage into the trash bin?' },
      { id: 'D', text: 'Did we must threw the garbage into the trash bin?' },
    ],
    correctAnswer: 'C',
    explanation:
      'Untuk mengubah kalimat bermodal "must" menjadi kalimat tanya (interrogative), modal "Must" dipindahkan ke depan subjek: "Must we throw the garbage into the trash bin?"',
  },
  {
    id: 12,
    type: 'pg',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    text: 'Read the short text:\n"Every Sunday morning, Putu trims his fingernails, washes his school shoes, and changes his bedsheet."\nWhat is the main idea of Putu’s routine?',
    options: [
      { id: 'A', text: 'Putu plays online games every Sunday morning.' },
      { id: 'B', text: 'Putu practices personal and bedroom hygiene habits.' },
      { id: 'C', text: 'Putu buys new shoes at the market every week.' },
      { id: 'D', text: 'Putu dislikes cleaning his bedroom.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Memotong kuku (trims fingernails), mencuci sepatu (washes shoes), dan mengganti seprai (changes bedsheet) merupakan kebiasaan menjaga kebersihan diri dan kamar tidur (personal and bedroom hygiene habits).',
  },
  {
    id: 13,
    type: 'pg',
    topic: 'Our Hygiene Habits (Modifikasi Kalimat)',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sukar',
    text: 'Which sentence is grammatically CORRECT and shows a good hygiene habit?',
    options: [
      { id: 'A', text: 'Santi always cover her mouth when she sneeze.' },
      { id: 'B', text: 'Santi always covers her mouth when she sneezes.' },
      { id: 'C', text: 'Santi always covering her mouth when she sneezing.' },
      { id: 'D', text: 'Santi always covered her mouth every day now.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Subjek tunggal "Santi" dan "she" dalam Simple Present Tense (kebiasaan/always) memerlukan akhiran -s/-es pada kata kerja: "covers" dan "sneezes".',
  },
  {
    id: 14,
    type: 'pg',
    topic: 'Simple Past Tense (Past Activities)',
    elemen: 'Simple Past Tense',
    difficulty: 'Mudah',
    imageUrl: beachPicnicImg,
    imageAlt: 'An Indonesian family having a sunny weekend picnic on a sandy beach',
    text: 'Look at the picture! Last Sunday, Bagus and his family ... to the beach and ... a picnic together.',
    options: [
      { id: 'A', text: 'go – have' },
      { id: 'B', text: 'goes – has' },
      { id: 'C', text: 'went – had' },
      { id: 'D', text: 'going – having' },
    ],
    correctAnswer: 'C',
    explanation:
      'Keterangan waktu "Last Sunday" menandakan Simple Past Tense (kegiatan lampau). Bentuk Verb 2 dari "go" adalah "went", dan bentuk Verb 2 dari "have" adalah "had".',
  },
  {
    id: 15,
    type: 'pg',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Modify this Present Tense sentence into the Simple Past Tense:\n"Komang washes her vegetables and cooks soup in the kitchen." (Add time signal: yesterday)',
    options: [
      { id: 'A', text: 'Komang washed her vegetables and cooked soup in the kitchen yesterday.' },
      { id: 'B', text: 'Komang wash her vegetables and cook soup in the kitchen yesterday.' },
      { id: 'C', text: 'Komang is washing her vegetables and cooking soup in the kitchen yesterday.' },
      { id: 'D', text: 'Komang was washed her vegetables and cooks soup in the kitchen yesterday.' },
    ],
    correctAnswer: 'A',
    explanation:
      'Dalam Simple Past Tense, kata kerja beraturan "wash" dan "cook" berubah menjadi bentuk Verb 2: "washed" dan "cooked", diikuti keterangan waktu "yesterday".',
  },
  {
    id: 16,
    type: 'pg',
    topic: 'Simple Past Tense (Past Activities)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Read the dialogue:\nAni: "Did you sweep the classroom floor yesterday morning?"\nBima: "Yes, I did. I also ... the blackboard before the teacher came."',
    options: [
      { id: 'A', text: 'clean' },
      { id: 'B', text: 'cleans' },
      { id: 'C', text: 'cleaned' },
      { id: 'D', text: 'cleaning' },
    ],
    correctAnswer: 'C',
    explanation:
      'Percakapan membahas kejadian kemarin ("yesterday morning" dan "before the teacher came"), sehingga kata kerja harus berbentuk Verb 2 yaitu "cleaned".',
  },
  {
    id: 17,
    type: 'pg',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Change this positive past sentence into the negative form:\n"Edo drank two glasses of warm water two hours ago."',
    options: [
      { id: 'A', text: 'Edo did not drank two glasses of warm water two hours ago.' },
      { id: 'B', text: 'Edo did not drink two glasses of warm water two hours ago.' },
      { id: 'C', text: 'Edo does not drink two glasses of warm water two hours ago.' },
      { id: 'D', text: 'Edo was not drink two glasses of warm water two hours ago.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Pada kalimat negatif Simple Past Tense, setelah "did not", kata kerja kembali ke bentuk dasar (Verb 1): "drank" kembali menjadi "drink".',
  },
  {
    id: 18,
    type: 'pg',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sukar',
    text: 'Arrange these jumbled words into a correct Simple Past interrogative sentence:\n(yesterday) - (did) - (buy) - (what) - (at the market) - (your mother) - (?)',
    options: [
      { id: 'A', text: 'What your mother did buy at the market yesterday?' },
      { id: 'B', text: 'What did buy your mother at the market yesterday?' },
      { id: 'C', text: 'What did your mother buy at the market yesterday?' },
      { id: 'D', text: 'Did what your mother buy at the market yesterday?' },
    ],
    correctAnswer: 'C',
    explanation:
      'Pola kalimat tanya WH-Question dalam Simple Past Tense adalah: Question Word (What) + did + Subject (your mother) + Verb 1 (buy) + Adverb (at the market yesterday)?',
  },
  {
    id: 19,
    type: 'pg',
    topic: 'Simple Past Tense (Past Activities)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Read the short story:\n"Last week, Grade VI students visited a vegetable farm in Bedugul. They saw green cabbages, red tomatoes, and fresh carrots. They also helped the farmer water the plants. Everyone felt very happy."\nWhat did the students do at the farm?',
    options: [
      { id: 'A', text: 'They swam in the river and caught fish.' },
      { id: 'B', text: 'They saw vegetables and helped water the plants.' },
      { id: 'C', text: 'They slept in tents and played football.' },
      { id: 'D', text: 'They sold fruits in the city supermarket.' },
    ],
    correctAnswer: 'B',
    explanation:
      'Berdasarkan teks: "They saw green cabbages, red tomatoes, and fresh carrots. They also helped the farmer water the plants."',
  },
  {
    id: 20,
    type: 'pg',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sukar',
    text: 'Choose the sentence that uses the CORRECT irregular past verb:',
    options: [
      { id: 'A', text: 'Rina buyed fresh broccoli at the grocery store last night.' },
      { id: 'B', text: 'My father taked a bath early in the morning yesterday.' },
      { id: 'C', text: 'We ate healthy vegetable salad for lunch two days ago.' },
      { id: 'D', text: 'Dika writed his hygiene schedule in his notebook last week.' },
    ],
    correctAnswer: 'C',
    explanation:
      'Verb 2 tidak beraturan (irregular verbs) yang tepat adalah "ate" (dari eat). Pilihan lain keliru: buyed seharusnya bought, taked seharusnya took, dan writed seharusnya wrote.',
  },

  // =========================================================================
  // 2. PILIHAN GANDA KOMPLEKS / PGK (3 SOAL: ID 21 - 23)
  // Setiap soal memiliki 3 pilihan jawaban dan lebih dari 1 jawaban benar
  // =========================================================================
  {
    id: 21,
    type: 'pgk',
    topic: 'My Fresh Vegetables',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sedang',
    text: 'Which sentences below correctly describe fresh vegetables and healthy food habits? (Choose MORE THAN ONE correct answer!)',
    options: [
      { id: 'A', text: 'Fresh carrots and spinach contain vitamins that are good for our body.' },
      { id: 'B', text: 'We should wash fresh vegetables with clean water before cooking them.' },
      { id: 'C', text: 'Rotten tomatoes with bad smells are the freshest vegetables to eat.' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Pernyataan A dan B benar: wortel dan bayam segar mengandung vitamin baik bagi tubuh, dan sayuran segar harus dicuci dengan air bersih sebelum dimasak. Pernyataan C salah karena tomat busuk (rotten) tidak segar dan tidak sehat.',
  },
  {
    id: 22,
    type: 'pgk',
    topic: 'Our Hygiene Habits & Past Activities',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    imageUrl: cleaningClassroomImg,
    imageAlt: 'Two elementary students sweeping the classroom floor and wiping the whiteboard and desk',
    text: 'Look at the picture! Which statements accurately describe what the students are doing to keep their classroom clean? (Choose MORE THAN ONE correct answer!)',
    options: [
      { id: 'A', text: 'The girl is sweeping the floor using a broom and a dustpan.' },
      { id: 'B', text: 'The boy is wiping the whiteboard and cleaning the desk.' },
      { id: 'C', text: 'The students are throwing rubbish onto the classroom floor.' },
    ],
    correctAnswer: ['A', 'B'],
    explanation:
      'Berdasarkan gambar: anak perempuan menyapu lantai dengan sapu dan pengki (A), dan anak laki-laki membersihkan papan tulis serta mengelap meja (B). Pilihan C bertentangan dengan gambar.',
  },
  {
    id: 23,
    type: 'pgk',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sukar',
    text: 'Which sentences below are grammatically CORRECT in the Simple Past Tense? (Choose MORE THAN ONE correct answer!)',
    options: [
      { id: 'A', text: 'Yesterday, Adi brushed his teeth and washed his face before sleeping.' },
      { id: 'B', text: 'Did Siti visited her grandmother in the village last holiday?' },
      { id: 'C', text: 'They did not buy any junk food at the school canteen last Monday.' },
    ],
    correctAnswer: ['A', 'C'],
    explanation:
      'Kalimat A benar (Verb 2: brushed, washed + yesterday). Kalimat C benar (did not + Verb 1: buy + last Monday). Kalimat B salah karena setelah "Did", kata kerja harus Verb 1 ("visit", bukan "visited").',
  },

  // =========================================================================
  // 3. PILIHAN GANDA KOMPLEKS KATEGORI (9 SOAL: ID 24 - 32)
  // Setiap soal memiliki 3 deskripsi pernyataan Benar / Salah
  // =========================================================================
  {
    id: 24,
    type: 'pgk_kategori',
    topic: 'My Fresh Vegetables',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Mudah',
    text: 'Read the short text about fresh vegetables at home:\n"Every Saturday, Mrs. Ayu goes to the market. She buys three bunches of spinach, five carrots, and two cabbages. She puts the vegetables in the refrigerator to keep them fresh."\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah)!',
    statements: [
      { id: 's1', text: 'Mrs. Ayu buys vegetables at the market every Saturday.', correctAnswer: true },
      { id: 's2', text: 'Mrs. Ayu buys five cabbages and two carrots.', correctAnswer: false },
      { id: 's3', text: 'She puts the vegetables in the refrigerator to keep them fresh.', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Mrs. Ayu pergi ke pasar setiap Sabtu.\n2. Salah: Ia membeli 5 wortel (five carrots) dan 2 kubis (two cabbages), bukan sebaliknya.\n3. Benar: Sayuran disimpan di kulkas agar tetap segar.',
  },
  {
    id: 25,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense & My Fresh Vegetables',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    imageUrl: cookingKitchenImg,
    imageAlt: 'A child helping mother chop carrots and tomatoes to cook vegetable soup in the kitchen',
    text: 'Look at the picture and read the story:\n"Yesterday afternoon, Kevin helped his mother in the kitchen. He chopped fresh carrots and tomatoes on a wooden cutting board. His mother stirred the hot vegetable soup in a big pot."\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah)!',
    statements: [
      { id: 's1', text: 'Kevin helped his mother cook vegetable soup yesterday afternoon.', correctAnswer: true },
      { id: 's2', text: 'Kevin chopped fresh carrots and tomatoes on a cutting board.', correctAnswer: true },
      { id: 's3', text: 'They went to a restaurant because they did not have vegetables at home.', correctAnswer: false },
    ],
    explanation:
      '1. Benar: Kevin membantu ibunya memasak sup sayur kemarin sore.\n2. Benar: Sesuai gambar dan teks, Kevin memotong wortel dan tomat segar di talenan.\n3. Salah: Mereka memasak di dapur rumah, bukan pergi ke restoran.',
  },
  {
    id: 26,
    type: 'pgk_kategori',
    topic: 'My Fresh Vegetables (Modifikasi Kalimat)',
    elemen: 'My Fresh Vegetables',
    difficulty: 'Sedang',
    text: 'Evaluate the following sentence modifications about "My Fresh Vegetables". Determine whether each transformation is CORRECT (Benar) or INCORRECT (Salah)!',
    statements: [
      { id: 's1', text: 'Plural form of "a fresh potato" is "two fresh potatoes".', correctAnswer: true },
      { id: 's2', text: 'Negative form of "Dina likes broccoli" is "Dina do not likes broccoli".', correctAnswer: false },
      { id: 's3', text: 'Interrogative form of "You eat vegetables" is "Do you eat vegetables?"', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Jamak dari potato adalah potatoes.\n2. Salah: Subjek Dina menggunakan "does not like", bukan "do not likes".\n3. Benar: Kalimat tanya Present Tense untuk subjek "you" diawali "Do".',
  },
  {
    id: 27,
    type: 'pgk_kategori',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Mudah',
    text: 'Read the list of daily habits below. Determine whether each statement represents a GOOD hygiene habit (Benar) or NOT a good hygiene habit (Salah)!',
    statements: [
      { id: 's1', text: 'We should wash our hands with soap after using the toilet.', correctAnswer: true },
      { id: 's2', text: 'We should bite our dirty fingernails while reading a book.', correctAnswer: false },
      { id: 's3', text: 'We should take a shower twice a day and wear clean clothes.', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Mencuci tangan dengan sabun setelah dari toilet adalah kebiasaan higienis.\n2. Salah: Menggigit kuku yang kotor adalah kebiasaan buruk bagi kesehatan.\n3. Benar: Mandi dua kali sehari dan memakai pakaian bersih adalah kebiasaan hidup bersih.',
  },
  {
    id: 28,
    type: 'pgk_kategori',
    topic: 'Our Hygiene Habits',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sedang',
    text: 'Read the passage about school hygiene:\n"SD Negeri 1 Yeh Kuning has a Clean Friday program. Every Friday morning, the students sweep the school yard, mop the classroom floor, and empty the trash bins. Nobody leaves plastic bottles on the ground."\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah)!',
    statements: [
      { id: 's1', text: 'The students clean their school environment every Friday morning.', correctAnswer: true },
      { id: 's2', text: 'The students leave plastic bottles on the ground after cleaning.', correctAnswer: false },
      { id: 's3', text: 'Sweeping the yard and emptying trash bins are school hygiene habits.', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Program Jumat Bersih dilakukan setiap Jumat pagi.\n2. Salah: Teks menyatakan "Nobody leaves plastic bottles on the ground".\n3. Benar: Menyapu halaman dan mengosongkan tempat sampah termasuk kebiasaan menjaga kebersihan sekolah.',
  },
  {
    id: 29,
    type: 'pgk_kategori',
    topic: 'Our Hygiene Habits (Modifikasi Kalimat)',
    elemen: 'Our Hygiene Habits',
    difficulty: 'Sukar',
    text: 'Check the grammar of these modified sentences about "Our Hygiene Habits". Determine whether each sentence is GRAMMATICALLY CORRECT (Benar) or INCORRECT (Salah)!',
    statements: [
      { id: 's1', text: 'Lani brushes her teeth every night before going to bed.', correctAnswer: true },
      { id: 's2', text: 'Does Budi washes his hair with shampoo twice a week?', correctAnswer: false },
      { id: 's3', text: 'Keep your desk tidy and do not litter in the classroom!', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Subjek tunggal Lani memakai kata kerja "brushes".\n2. Salah: Setelah kata bantu "Does", kata kerja kembali ke Verb 1 ("wash", bukan "washes").\n3. Benar: Kalimat perintah positif dan negatif ("Keep..." dan "do not litter...") sudah tepat.',
  },
  {
    id: 30,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense (Past Activities)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Read Bagas’s diary from yesterday:\n"Yesterday, I woke up at 5:30 a.m. I made my bed and took a bath. At 6:15 a.m., I ate fried rice with fresh cucumber slices and drank a glass of milk. Then, I went to school by bicycle."\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah)!',
    statements: [
      { id: 's1', text: 'Bagas made his bed and took a bath yesterday morning.', correctAnswer: true },
      { id: 's2', text: 'Bagas went to school by bus yesterday.', correctAnswer: false },
      { id: 's3', text: 'Bagas ate fried rice with fresh cucumber slices for breakfast.', correctAnswer: true },
    ],
    explanation:
      '1. Benar: "I made my bed and took a bath."\n2. Salah: Bagas pergi ke sekolah naik sepeda ("by bicycle"), bukan naik bus.\n3. Benar: "I ate fried rice with fresh cucumber slices".',
  },
  {
    id: 31,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense (Modifikasi Kalimat)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sukar',
    text: 'Evaluate the following Simple Past Tense sentence modifications. Determine whether each modification is CORRECT (Benar) or INCORRECT (Salah)!',
    statements: [
      { id: 's1', text: 'Past form of "They clean the bathroom" is "They cleaned the bathroom yesterday."', correctAnswer: true },
      { id: 's2', text: 'Negative past form of "She bought carrots" is "She did not bought carrots."', correctAnswer: false },
      { id: 's3', text: 'Interrogative past form of "He washed his hands" is "Did he wash his hands?"', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Verb 2 dari "clean" adalah "cleaned".\n2. Salah: Setelah "did not", harus menggunakan Verb 1 "buy", bukan "bought".\n3. Benar: Pola tanya lampau memakai "Did + Subject + Verb 1 (wash)".',
  },
  {
    id: 32,
    type: 'pgk_kategori',
    topic: 'Simple Past Tense (Past Activities)',
    elemen: 'Simple Past Tense',
    difficulty: 'Sedang',
    text: 'Read the dialogue about past activities:\nTeacher: "What did you do last Sunday, Ayu?"\nAyu: "I helped my father plant spinach and tomatoes in our backyard. After gardening, we washed our hands thoroughly with soap and drank fresh coconut water."\nDetermine whether each statement is TRUE (Benar) or FALSE (Salah)!',
    statements: [
      { id: 's1', text: 'Ayu planted spinach and tomatoes with her father last Sunday.', correctAnswer: true },
      { id: 's2', text: 'They forgot to wash their hands after gardening.', correctAnswer: false },
      { id: 's3', text: 'The dialogue uses Simple Past Tense verbs like "helped", "washed", and "drank".', correctAnswer: true },
    ],
    explanation:
      '1. Benar: Ayu membantu ayahnya menanam bayam dan tomat hari Minggu lalu.\n2. Salah: Mereka mencuci tangan dengan sabun setelah berkebun ("we washed our hands thoroughly with soap").\n3. Benar: Kata kerja "helped", "washed", dan "drank" adalah bentuk Verb 2 (Simple Past Tense).',
  },
];
