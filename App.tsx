import React, { useState, useEffect } from 'react';
import { 
  BookOpen, Award, User, Volume2, 
  Flame, Trophy, BookMarked, CheckCircle2, 
  XCircle, ChevronRight, PlayCircle, RefreshCw,
  Sparkles, Lock, Check, Milestone, HelpCircle
} from 'lucide-react';

const App = () => {
  // --- STATE SYSTEM ---
  const [activeTab, setActiveTab] = useState('level'); // 'level', 'materi', 'kuis', 'profil'
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [isCorrect, setIsCorrect] = useState(null);
  const [showMeaning, setShowMeaning] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentLevel, setCurrentLevel] = useState(3);
  const [xp, setXp] = useState(90); // Dimulai dari 90 XP sesuai mockup
  const [streak, setStreak] = useState(7); // 7 Hari Beruntun
  const [selectedRoadmapLesson, setSelectedRoadmapLesson] = useState(null);

  // --- DATABASE KOSAKATA INTERNAL ---
  const databaseOtomatis = [
    { arabic: "مَرْحَبًا", latin: "Marhaban", meaning: "Halo / Selamat Datang" },
    { arabic: "شُكْرًا", latin: "Syukran", meaning: "Terima kasih" },
    { arabic: "عَفْوًا", latin: "'Afwan", meaning: "Sama-sama / Maaf" },
    { arabic: "كِتَابٌ", latin: "Kitaabun", meaning: "Buku" },
    { arabic: "قَلَمٌ", latin: "Qalamun", meaning: "Pena / Pulpen" },
    { arabic: "بَيْتٌ", latin: "Baitun", meaning: "Rumah" },
    { arabic: "مَدْرَسَةٌ", latin: "Madrasatun", meaning: "Sekolah" },
    { arabic: "مَسْجِدٌ", latin: "Masjidun", meaning: "Masjid" },
    { arabic: "أَنَا", latin: "Ana", meaning: "Saya" },
    { arabic: "أَنْتَ", latin: "Anta", meaning: "Kamu (Laki-laki)" },
    { arabic: "أَنْتِ", latin: "Anti", meaning: "Kamu (Perempuan)" },
    { arabic: "هُوَ", latin: "Huwa", meaning: "Dia (Laki-laki)" },
    { arabic: "هِيَ", latin: "Hiya", meaning: "Dia (Perempuan)" },
    { arabic: "مَاءٌ", latin: "Maa'un", meaning: "Air" },
    { arabic: "طَعَامٌ", latin: "Tha'aamun", meaning: "Makanan" },
    { arabic: "كَبِيْرٌ", latin: "Kabiirun", meaning: "Besar" },
    { arabic: "صَغِيْرٌ", latin: "Shaghiirun", meaning: "Kecil" },
    { arabic: "جَمِيْلٌ", latin: "Jamiilun", meaning: "Indah / Bagus" },
    { arabic: "أَكَلَ", latin: "Akala", meaning: "Makan" },
    { arabic: "شَرِبَ", latin: "Syariba", meaning: "Minum" }
  ];

  const [currentVocab, setCurrentVocab] = useState(databaseOtomatis[0]);

  // --- DATABASE KUIS ---
  const quizPool = [
    {
      question: "Apa arti dari kata 'شُكْرًا' (Syukran)?",
      options: ["Sama-sama", "Terima Kasih", "Maaf", "Tolong"],
      correctAnswer: 1,
      xpReward: 50
    },
    {
      question: "Apa bahasa Arab dari kata 'Buku'?",
      options: ["قَلَمٌ (Qalamun)", "بَيْتٌ (Baitun)", "كِتَابٌ (Kitaabun)", "مَسْجِدٌ (Masjidun)"],
      correctAnswer: 2,
      xpReward: 60
    },
    {
      question: "Apakah arti dari dhomir 'أَنَا' (Ana)?",
      options: ["Saya", "Kamu", "Dia", "Mereka"],
      correctAnswer: 0,
      xpReward: 50
    }
  ];

  const [currentQuizIndex, setCurrentQuizIndex] = useState(0);
  const currentQuiz = quizPool[currentQuizIndex];

  // --- DATABASE PETA BELAJAR (ROADMAP) ---
  const roadmapLessons = [
    { id: 1, title: "Huruf Hijaiyah", desc: "28 huruf dasar", xpReward: 50, isCompleted: true },
    { id: 2, title: "Harakat & Cara Baca", desc: "Fathah, kasrah, dhammah", xpReward: 60, isCompleted: true },
    { id: 3, title: "Kosakata Dasar (Benda)", desc: "50 kata benda umum", xpReward: 80, isCompleted: true },
    { id: 4, title: "Isim & Fi'il", desc: "Kata benda & kata kerja", xpReward: 100, isCompleted: false },
    { id: 5, title: "Kata Ganti (Dhamir)", desc: "Ana, anta, huwa...", xpReward: 100, isCompleted: false },
    { id: 6, title: "Kalimat Sederhana", desc: "Jumlah ismiyah & filiyah", xpReward: 120, isCompleted: false },
    { id: 7, title: "Percakapan Dasar", desc: "Dialog sehari-hari", xpReward: 150, isCompleted: false },
    { id: 8, title: "Nahwu Dasar", desc: "Tata bahasa Arab", xpReward: 200, isCompleted: false },
  ];

  // --- DATABASE PENCAPAIAN ---
  const achievements = [
    { id: 1, title: "Pemula Hebat", icon: "⭐", isUnlocked: true, desc: "Memulai petualangan belajar Arab" },
    { id: 2, title: "7 Hari Streak", icon: "🔥", isUnlocked: true, desc: "Belajar 7 hari berturut-turut" },
    { id: 3, title: "Baca 10 Materi", icon: "📖", isUnlocked: true, desc: "Membaca 10 materi bahasa Arab" },
    { id: 4, title: "Hafal 100 Kata", icon: "🧠", isUnlocked: false, desc: "Kuasai 100 kosakata baru" },
    { id: 5, title: "Level 5", icon: "👑", isUnlocked: false, desc: "Mencapai Level 5 dalam belajar" },
    { id: 6, title: "30 Hari Streak", icon: "⚡", isUnlocked: false, desc: "Belajar 30 hari tanpa putus" },
    { id: 7, title: "Quran Pemula", icon: "🕌", isUnlocked: false, desc: "Mulai memahami kata dalam Al-Quran" },
    { id: 8, title: "Master Nahwu", icon: "🎓", isUnlocked: false, desc: "Kuasai tata bahasa tingkat lanjut" },
  ];

  // --- SINKRONISASI LEVEL & XP ---
  useEffect(() => {
    // Jika XP melebihi 500, otomatis naik ke level 4!
    if (xp >= 500 && currentLevel === 3) {
      setCurrentLevel(4);
    }
  }, [xp, currentLevel]);

  // --- FUNGSI ACAK KATA ---
  const fetchOtomatisKosakata = () => {
    setIsLoading(true);
    setShowMeaning(false);
    setTimeout(() => {
      const acak = databaseOtomatis[Math.floor(Math.random() * databaseOtomatis.length)];
      setCurrentVocab(acak);
      setIsLoading(false);
      // Setiap kali mengacak, dapat bonus kecil +2 XP!
      setXp(prev => Math.min(500, prev + 2));
    }, 400);
  };

  // --- FUNGSI JAWAB KUIS ---
  const handleQuizAnswer = (index) => {
    if (selectedAnswer !== null) return;
    setSelectedAnswer(index);
    const correct = index === currentQuiz.correctAnswer;
    setIsCorrect(correct);

    if (correct) {
      // Menambah XP sesuai reward soal
      setXp(prev => Math.min(500, prev + currentQuiz.xpReward));
    }
  };

  // --- PINDAH SOAL KUIS ---
  const nextQuiz = () => {
    setSelectedAnswer(null);
    setIsCorrect(null);
    setCurrentQuizIndex((prev) => (prev + 1) % quizPool.length);
  };

  // --- PLAY AUDIO SOUND EFFECT ---
  const playAudio = (e) => {
    e.stopPropagation();
    const synth = window.speechSynthesis;
    if (synth) {
      const utterance = new SpeechSynthesisUtterance(currentVocab.arabic);
      utterance.lang = 'ar-SA';
      synth.speak(utterance);
    } else {
      alert("🔊 Memutar pengucapan: " + currentVocab.arabic);
    }
  };

  return (
    <div className="min-h-screen bg-[#111613] text-gray-100 font-sans pb-10">
      
      {/* 1. TOP HEADER BRAND */}
      <header className="bg-[#111613] border-b border-[#1f2823] p-4 sticky top-0 z-50">
        <div className="max-w-2xl mx-auto flex justify-between items-center">
          <div className="flex items-center space-x-2">
            <span className="text-emerald-500 font-bold text-2xl">🌱</span>
            <div className="flex flex-col">
              <h1 className="text-lg font-bold tracking-wider leading-tight text-white flex items-center gap-1.5">
                Lu'lu Arabiyah
              </h1>
              <span className="text-[9px] font-arabic text-emerald-500 tracking-wider" dir="rtl">لؤلؤ عربية</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* XP Status Badge */}
            <div className="bg-[#1b4332] text-[#34d399] border border-[#2d6a4f] rounded-full px-3.5 py-1 flex items-center gap-1.5 text-xs font-semibold shadow-inner">
              <Sparkles size={14} className="text-yellow-400 animate-pulse" />
              <span>{xp} XP</span>
            </div>
            
            {/* User Avatar */}
            <div className="w-9 h-9 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-sm border border-emerald-400 shadow-md">
              AK
            </div>
          </div>
        </div>
      </header>

      {/* 2. TOP TAB NAVIGATION BAR */}
      <div className="max-w-2xl mx-auto px-4 pt-4">
        <div className="grid grid-cols-4 gap-1 bg-[#19221d] p-1.5 rounded-xl border border-[#232f28]">
          <button 
            onClick={() => setActiveTab('level')}
            className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition-all ${activeTab === 'level' ? 'bg-[#203229] text-[#34d399] font-bold border border-[#2e4c3d]' : 'text-gray-400 hover:text-white'}`}
          >
            <Milestone size={18} className="mb-1" />
            <span>Level</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('materi')}
            className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition-all ${activeTab === 'materi' ? 'bg-[#203229] text-[#34d399] font-bold border border-[#2e4c3d]' : 'text-gray-400 hover:text-white'}`}
          >
            <BookOpen size={18} className="mb-1" />
            <span>Materi</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('kuis')}
            className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition-all ${activeTab === 'kuis' ? 'bg-[#203229] text-[#34d399] font-bold border border-[#2e4c3d]' : 'text-gray-400 hover:text-white'}`}
          >
            <PlayCircle size={18} className="mb-1" />
            <span>Kuis</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('profil')}
            className={`flex flex-col items-center justify-center p-2 rounded-lg text-xs transition-all ${activeTab === 'profil' ? 'bg-[#203229] text-[#34d399] font-bold border border-[#2e4c3d]' : 'text-gray-400 hover:text-white'}`}
          >
            <User size={18} className="mb-1" />
            <span>Profil</span>
          </button>
        </div>
      </div>

      {/* 3. MAIN DYNAMIC SCENE AREA */}
      <main className="max-w-2xl mx-auto p-4 space-y-6">

        {/* ================== TAB: LEVEL ================== */}
        {activeTab === 'level' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* A. XP & LEVEL CARD (MATCH MOCKUP) */}
            <section className="bg-[#1a2e24] border border-[#244b39] rounded-2xl p-5 flex items-center gap-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-5">
                <Trophy size={120} className="text-emerald-500" />
              </div>
              
              {/* Badge Level Lingkaran */}
              <div className="w-14 h-14 bg-emerald-600 rounded-full flex flex-col items-center justify-center text-white border-4 border-[#2c3d35] shadow-md flex-shrink-0">
                <span className="text-xl font-extrabold leading-tight">{currentLevel}</span>
                <span className="text-[8px] uppercase tracking-wider font-bold">Level</span>
              </div>
              
              <div className="flex-1 space-y-1">
                <h3 className="text-md font-bold text-white flex items-center gap-1.5">
                  Mutawassit — Menengah
                </h3>
                
                <div className="flex justify-between items-center text-xs text-[#a3b899] font-medium">
                  <span>{xp} / 500 XP menuju Level 4</span>
                  {xp >= 500 ? (
                    <span className="text-yellow-400 font-bold">Level Maksimal!</span>
                  ) : null}
                </div>
                
                {/* Progress Bar Custom */}
                <div className="w-full bg-[#13221b] rounded-full h-2.5 overflow-hidden">
                  <div 
                    className="bg-[#34d399] h-2.5 rounded-full transition-all duration-500 shadow-[0_0_10px_rgba(52,211,153,0.5)]" 
                    style={{ width: `${(xp / 500) * 100}%` }}
                  ></div>
                </div>
                
                <p className="text-[10px] text-emerald-400 font-semibold pt-0.5">
                  {xp >= 500 ? "Luar biasa! Kamu sudah siap melangkah ke tahap lanjutan!" : `${500 - xp} XP lagi untuk naik level`}
                </p>
              </div>
            </section>

            {/* B. STATS ROW */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-[#18201b] border border-[#222b24] p-3.5 rounded-xl text-center shadow-sm">
                <span className="block text-2xl font-black text-white">15</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Pelajaran Selesai</span>
              </div>
              <div className="bg-[#18201b] border border-[#222b24] p-3.5 rounded-xl text-center shadow-sm flex flex-col justify-center items-center">
                <span className="text-2xl font-black text-orange-400 flex items-center justify-center gap-1">
                  <Flame size={20} className="fill-current" /> {streak}
                </span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Hari Beruntun</span>
              </div>
              <div className="bg-[#18201b] border border-[#222b24] p-3.5 rounded-xl text-center shadow-sm">
                <span className="block text-2xl font-black text-emerald-400">57</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Kata Dikuasai</span>
              </div>
            </div>

            {/* C. PENCAPAIAN GRID (MATCH MOCKUP) */}
            <section className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-4">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                👑 Pencapaian
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {achievements.map((ach) => (
                  <div 
                    key={ach.id} 
                    className={`p-3 rounded-xl border text-center transition-all ${
                      ach.isUnlocked 
                        ? 'bg-[#1b2b21] border-[#294233] text-emerald-200' 
                        : 'bg-[#121714] border-[#1b231e] text-gray-600 opacity-60'
                    }`}
                  >
                    <div className="text-2xl mb-1.5">{ach.isUnlocked ? ach.icon : <Lock size={18} className="mx-auto text-gray-700" />}</div>
                    <p className="text-[11px] font-bold tracking-tight block truncate">{ach.title}</p>
                    <p className="text-[9px] text-gray-400 mt-0.5 leading-tight">{ach.isUnlocked ? 'Selesai' : 'Terkunci'}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* D. PETA BELAJAR (ROADMAP TIMELINE) */}
            <section className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-1.5">
                🗺️ Peta Belajar
              </h4>
              
              <div className="relative pl-8 space-y-8 before:content-[''] before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[3px] before:bg-[#202d25]">
                {roadmapLessons.map((lesson) => (
                  <div 
                    key={lesson.id} 
                    onClick={() => {
                      setSelectedRoadmapLesson(lesson);
                      // Otomatis pindah tab ke materi jika diklik
                      if (lesson.id === 3) {
                        setActiveTab('materi');
                      }
                    }}
                    className="relative group cursor-pointer transition-all"
                  >
                    
                    {/* Circle Node Indicator */}
                    <div className={`absolute -left-[31px] top-1 w-[21px] h-[21px] rounded-full border-4 flex items-center justify-center transition-all ${
                      lesson.isCompleted 
                        ? 'bg-emerald-500 border-[#151c18] text-[#111613]' 
                        : 'bg-[#151c18] border-[#2c3d33] text-gray-400 group-hover:border-emerald-500'
                    }`}>
                      {lesson.isCompleted ? (
                        <Check size={10} className="stroke-[4px]" />
                      ) : (
                        <span className="text-[9px] font-bold">{lesson.id}</span>
                      )}
                    </div>

                    {/* Lesson Box Content */}
                    <div className={`p-4 rounded-xl border transition-all ${
                      lesson.isCompleted 
                        ? 'bg-[#18221c] border-[#223127] hover:border-emerald-500/50' 
                        : 'bg-[#121714] border-[#1a211c] hover:border-emerald-500/20'
                    }`}>
                      <div className="flex justify-between items-center">
                        <div>
                          <h5 className={`font-bold text-sm ${lesson.isCompleted ? 'text-white' : 'text-gray-400'}`}>
                            {lesson.title}
                          </h5>
                          <p className="text-[11px] text-gray-500 mt-0.5">{lesson.desc}</p>
                        </div>
                        <div className="text-right flex flex-col items-end">
                          <span className="text-[10px] bg-[#1e2d25] text-emerald-400 border border-[#2d4438] px-2 py-0.5 rounded-full font-bold">
                            +{lesson.xpReward} XP
                          </span>
                          {lesson.isCompleted && (
                            <span className="text-[9px] text-emerald-500 font-bold mt-1 uppercase tracking-wider">Selesai</span>
                          )}
                        </div>
                      </div>
                    </div>

                  </div>
                ))}
              </div>
            </section>

          </div>
        )}

        {/* ================== TAB: MATERI ================== */}
        {activeTab === 'materi' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* Flashcard Card Section */}
            <div className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-5">
              <div className="flex justify-between items-center mb-4">
                <div className="flex flex-col">
                  <h3 className="text-md font-bold text-white flex items-center gap-1.5">
                    <BookOpen size={18} className="text-emerald-500" /> Kosakata Otomatis
                  </h3>
                  <p className="text-xs text-gray-500">Klik kartu untuk melihat terjemahannya</p>
                </div>
                
                <button 
                  onClick={fetchOtomatisKosakata} 
                  className="flex items-center space-x-1 text-xs font-bold text-emerald-400 bg-[#1a2d23] border border-[#2c4c3b] px-3.5 py-2 rounded-xl hover:bg-[#223d2f] transition"
                >
                  <RefreshCw size={14} className={isLoading ? "animate-spin" : ""} />
                  <span>Acak Kata</span>
                </button>
              </div>

              {/* Flashcard Box */}
              <div 
                className="bg-gradient-to-br from-[#1b3f2f] to-[#142f23] rounded-2xl p-10 text-center cursor-pointer transform transition-all duration-300 hover:scale-[1.01] shadow-lg border border-[#255841] relative min-h-[180px] flex flex-col justify-center items-center"
                onClick={() => setShowMeaning(!showMeaning)}
              >
                <button 
                  onClick={playAudio} 
                  className="absolute top-4 right-4 bg-white/10 p-2.5 rounded-full hover:bg-white/20 transition text-emerald-300"
                  title="Putar Audio"
                >
                  <Volume2 size={20} />
                </button>
                
                <div className="flex flex-col justify-center items-center">
                  {isLoading ? (
                    <p className="text-sm animate-pulse text-emerald-400 font-semibold">Mengambil kosakata baru dari Lu'lu...</p>
                  ) : !showMeaning ? (
                    <>
                      <h2 className="text-5xl font-arabic font-extrabold mb-4 text-white drop-shadow-md" dir="rtl">
                        {currentVocab.arabic}
                      </h2>
                      <p className="text-emerald-300 text-lg tracking-widest font-semibold">{currentVocab.latin}</p>
                      <p className="text-[10px] mt-6 text-emerald-500/80 uppercase font-bold tracking-widest bg-[#11241b] px-3 py-1 rounded-full border border-[#1b3a2b] animate-pulse">
                        Ketuk untuk melihat arti
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="text-[10px] uppercase font-bold text-[#34d399] tracking-wider mb-2">Arti Kata</span>
                      <h2 className="text-3xl font-extrabold text-white mb-2">{currentVocab.meaning}</h2>
                      <p className="text-emerald-300 text-sm font-semibold">({currentVocab.latin})</p>
                      <p className="text-[10px] mt-4 text-emerald-500/60 uppercase tracking-widest">Ketuk untuk kembali</p>
                    </>
                  )}
                </div>
              </div>

              {/* Quick info */}
              <div className="bg-[#121815] border border-[#1d2721] p-3 rounded-xl mt-4 flex items-center gap-2 text-xs text-gray-400">
                <span className="text-amber-500">💡</span>
                <p>Setiap mengacak kata, kamu mendapat bonus <strong>+2 XP</strong> secara otomatis!</p>
              </div>
            </div>

            {/* List of current vocab database */}
            <div className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-3">
                Koleksi Kosakata Dasar ({databaseOtomatis.length} kata)
              </h4>
              <div className="grid grid-cols-2 gap-2 max-h-[220px] overflow-y-auto pr-1">
                {databaseOtomatis.map((v, i) => (
                  <div 
                    key={i} 
                    onClick={() => {
                      setCurrentVocab(v);
                      setShowMeaning(false);
                    }}
                    className="p-2 bg-[#19211d] border border-[#24302a] rounded-lg flex items-center justify-between cursor-pointer hover:border-emerald-500 transition-all text-xs"
                  >
                    <span className="font-arabic font-bold text-[#34d399]" dir="rtl">{v.arabic}</span>
                    <span className="text-gray-400 truncate max-w-[80px]">{v.meaning}</span>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ================== TAB: KUIS ================== */}
        {activeTab === 'kuis' && (
          <div className="space-y-6 animate-fadeIn">
            
            <section className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-5">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-[#202c24]">
                <div className="flex items-center gap-2">
                  <PlayCircle className="text-blue-500" size={20} />
                  <h3 className="text-md font-bold text-white">Kuis Cepat Harian</h3>
                </div>
                <span className="text-xs text-emerald-400 font-bold bg-[#1d2d24] px-2.5 py-1 rounded-full border border-[#2f463a]">
                  +{currentQuiz.xpReward} XP Reward
                </span>
              </div>

              <p className="text-gray-200 font-semibold text-lg mb-5 text-center px-2 py-4 bg-[#18211c] rounded-xl border border-[#223028]">
                {currentQuiz.question}
              </p>
              
              <div className="space-y-3">
                {currentQuiz.options.map((option, index) => {
                  let btnStyle = "bg-[#18211c] border-[#26352c] text-gray-300 hover:bg-[#1f2e25] hover:border-emerald-500/50";
                  let Icon = null;

                  if (selectedAnswer !== null) {
                    if (index === currentQuiz.correctAnswer) {
                      btnStyle = "bg-[#1e4620] border-[#34d399] text-white";
                      Icon = <CheckCircle2 className="text-[#34d399]" size={20} />;
                    } else if (index === selectedAnswer && !isCorrect) {
                      btnStyle = "bg-[#541e1e] border-red-500 text-white";
                      Icon = <XCircle className="text-red-400" size={20} />;
                    } else {
                      btnStyle = "bg-[#121714] border-[#1b231f] text-gray-600 opacity-60";
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleQuizAnswer(index)}
                      disabled={selectedAnswer !== null}
                      className={`w-full p-4 rounded-xl border text-left font-medium transition-all flex justify-between items-center ${btnStyle}`}
                    >
                      <span>{option}</span>
                      {Icon}
                    </button>
                  );
                })}
              </div>
              
              {selectedAnswer !== null && (
                <div className="mt-5 space-y-4">
                  <div className={`p-4 rounded-xl text-center font-bold ${isCorrect ? 'bg-[#1b3d22] text-[#34d399]' : 'bg-[#4c1c1c] text-red-300'}`}>
                    {isCorrect ? "Jawabanmu Benar! Mumtaz! (مُمْتَاز)" : "Kurang tepat. Jangan menyerah, coba soal selanjutnya!"}
                  </div>
                  
                  <button 
                    onClick={nextQuiz}
                    className="w-full bg-[#10b981] text-white hover:bg-[#059669] transition duration-200 font-bold py-3 px-4 rounded-xl flex items-center justify-center gap-2 text-sm shadow-md"
                  >
                    <span>Lanjutkan ke Soal Berikutnya</span>
                    <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </section>

          </div>
        )}

        {/* ================== TAB: PROFIL ================== */}
        {activeTab === 'profil' && (
          <div className="space-y-6 animate-fadeIn">
            
            {/* User Profile Card */}
            <section className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-6 text-center">
              <div className="w-20 h-20 bg-emerald-600 text-white rounded-full flex items-center justify-center font-bold text-3xl border-4 border-[#2d473a] shadow-lg mx-auto mb-3">
                AK
              </div>
              <h3 className="text-xl font-bold text-white">Anas Khalid (Kamu)</h3>
              <p className="text-xs text-gray-500 font-semibold">Pecinta Bahasa Al-Quran</p>
              
              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="p-3 bg-[#19221d] rounded-xl border border-[#232f28]">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">Status</span>
                  <span className="text-sm font-bold text-emerald-400">Aktif Belajar</span>
                </div>
                <div className="p-3 bg-[#19221d] rounded-xl border border-[#232f28]">
                  <span className="text-[10px] text-gray-500 uppercase font-bold tracking-wider block">Gelar</span>
                  <span className="text-sm font-bold text-amber-500">Pemula Berbakat</span>
                </div>
              </div>
            </section>

            {/* Leaderboard Section */}
            <section className="bg-[#151c18] border border-[#1f2822] rounded-2xl p-5">
              <h3 className="font-bold flex items-center mb-4 text-white text-sm tracking-wider uppercase">
                <Trophy className="mr-2 text-yellow-500" size={18} /> Papan Peringkat Kelas
              </h3>
              
              <div className="space-y-3">
                {[
                  { rank: 1, name: "Ahmad", points: 2100, isSelf: false },
                  { rank: 2, name: "Siti", points: 1850, isSelf: false },
                  { rank: 3, name: "Anas Khalid (Kamu)", points: 1200 + xp, isSelf: true },
                  { rank: 4, name: "Fathimah", points: 950, isSelf: false },
                ].map((user) => (
                  <div 
                    key={user.rank} 
                    className={`flex items-center justify-between p-3 rounded-xl border ${
                      user.isSelf 
                        ? 'bg-[#1b3124] border-[#294c36]' 
                        : 'bg-[#19211d] border-[#243029]'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <span className={`font-black w-6 text-center text-sm ${
                        user.rank === 1 ? 'text-yellow-400' : user.rank === 2 ? 'text-gray-300' : user.rank === 3 ? 'text-emerald-400' : 'text-gray-500'
                      }`}>
                        #{user.rank}
                      </span>
                      <span className={`text-xs font-bold ${user.isSelf ? 'text-emerald-300' : 'text-gray-300'}`}>
                        {user.name}
                      </span>
                    </div>
                    <span className="text-xs font-bold text-gray-400">{user.points} XP</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Daily Hadits/Quote */}
            <section className="bg-blue-950/40 border border-blue-900/60 rounded-2xl p-5 text-center">
              <h4 className="text-[10px] text-blue-400 font-bold uppercase tracking-widest mb-2">Quote Harian</h4>
              <p className="text-lg font-arabic text-right mb-3 text-blue-200 leading-relaxed" dir="rtl">
                اَلْعِلْمُ صَيْدٌ وَالْكِتَابَةُ قَيْدُهُ
              </p>
              <p className="text-xs text-blue-300 italic leading-relaxed">
                "Ilmu itu bagaikan hewan buruan, dan tulisan adalah pengikatnya."
              </p>
              <span className="text-[10px] text-blue-400/80 font-bold block mt-2">— Imam Syafii</span>
            </section>

          </div>
        )}

      </main>

    </div>
  );
};

export default App;