import React, { useState, useEffect } from 'react';

export default function App() {
  const [isEntered, setIsEntered] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [activeVideoId, setActiveVideoId] = useState(null);
  const [mousePos, setMousePos] = useState({ x: -100, y: -100 });

  // НАСТРОЙКИ ИНТЕГРАЦИЙ (ЖЕСТКО ВШИТЫ И СКОРРЕКТИРОВАНЫ)
  const TELEGRAM_BOT_TOKEN = '8000573355:AAGPWaDakgEkISXc7LjiQxtJ4g8htWIE-7s'; 
  const TELEGRAM_CHAT_ID = '-1003925479087'; 
  const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwvoaxQirsXi8RaGHPxR0QFdmfhFRuV4OJm3aBUolJ1_RhMxB6VFPbrKxrB4L4dZMuOKA/exec'; 

  const mythsData = [
    { id: 'dQw4w9WgXcQ', title: 'ТРАДИЦИОННОГО ОКНА', desc: 'Смотреть разрушение обычного стеклопакета без защиты.' },
    { id: 'dQw4w9WgXcQ', title: 'ПЛЕНКА 300 МКМ', desc: 'Тест на пробитие тяжелыми предметами и взрывной волной.' },
    { id: 'dQw4w9WgXcQ', title: 'МОНТАЖ ПОД ШТАПИК', desc: 'Сравнение кустарной проклейки и нашей технологии.' }
  ];

  // ТРЕКИНГ МЫШИ ДЛЯ КАСТОМНОГО КУРСОРA
  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnter = (e) => {
    e.preventDefault();
    setIsEntered(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!name.trim() || !phone.trim()) {
      alert("Пожалуйста, заполните все поля формы.");
      return;
    }

    try {
      const text = `🔥 НОВАЯ ЗАЯВКА: ОСКОЛОК.НЕТ\n\n👤 Имя: ${name}\n📞 Телефон: ${phone}`;
      const telegramPromise = fetch(`https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id: TELEGRAM_CHAT_ID, text: text }),
      });

      let googleSheetsPromise = Promise.resolve();
      if (GOOGLE_SCRIPT_URL) {
        googleSheetsPromise = fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: new URLSearchParams({ name: name, phone: phone })
        });
      }

      const [tgResponse] = await Promise.all([telegramPromise, googleSheetsPromise]);
      const tgData = await tgResponse.json();

      if (!tgResponse.ok) {
        alert(`Ошибка Telegram API! Код: ${tgData.error_code}, Описание: ${tgData.description}`);
        return;
      }

      setIsSubmitted(true);
      setName('');
      setPhone('');

    } catch (error) {
      console.error('Ошибка отправки:', error);
      alert('Сетевая ошибка: не удалось отправить заявку. Проверьте подключение или доступ бота к группе.');
    }
  };

  return (
    <div 
      className="notranslate min-h-screen text-zinc-100 font-sans overflow-x-hidden relative bg-[#121315] md:cursor-none" 
      translate="no"
    >
      
      <style>{`
        @keyframes liquidBg {
          0% { background-position: 0% 30%; }
          50% { background-position: 100% 70%; }
          100% { background-position: 0% 30%; }
        }
        @keyframes shardFall {
          0% { transform: translateY(-150px) scaleY(1); opacity: 0; }
          10% { opacity: 0.25; }
          90% { opacity: 0.25; }
          100% { transform: translateY(105vh) scaleY(0.6); opacity: 0; }
        }
        .animated-glass-bg {
          background: 
            radial-gradient(circle at 20% 30%, rgba(37, 99, 235, 0.22) 0%, transparent 45%),
            radial-gradient(circle at 75% 70%, rgba(30, 58, 138, 0.18) 0%, transparent 50%),
            #121315;
          background-size: 180% 180%;
          animation: liquidBg 14s infinite ease-in-out;
        }
        .engineering-grid {
          background-image: 
            linear-gradient(to right, rgba(255, 255, 255, 0.015) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.015) 1px, transparent 1px);
          background-size: 40px 40px;
        }
        .noise-overlay {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.012'/%3E%3C/svg%3E");
        }
        .digital-shard {
          position: absolute;
          width: 1px;
          height: 100px;
          background: linear-gradient(to bottom, transparent, #3b82f6, transparent);
          box-shadow: 0 0 8px rgba(59, 130, 246, 0.5);
          animation: shardFall infinite linear;
          will-change: transform, opacity;
        }
        
        /* СТИЛИ ДЛЯ НЕОНОВОГО ИМПУЛЬСА (NEON HOVER GLOW) */
        .neon-glow-pink:hover {
          box-shadow: 0 0 25px rgba(252, 218, 209, 0.55);
          background-color: #fbd3c8;
        }
        .neon-glow-cyan:hover {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.4);
          border-color: rgba(34, 211, 238, 0.6);
          color: #fff;
        }
        .neon-glow-blue:hover {
          box-shadow: 0 0 35px rgba(59, 130, 246, 0.45);
        }
        .neon-glow-card:hover {
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.04);
          border-color: rgba(113, 113, 122, 0.5);
        }
        .start-btn-glow:hover {
          box-shadow: 0 0 40px rgba(59, 130, 246, 0.25);
        }
      `}</style>

      {/* Фоновый контейнер */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden animated-glass-bg">
        <div className="absolute inset-0 engineering-grid" />
        <div className="absolute inset-0 z-10">
          <div className="digital-shard left-[10%]" style={{ animationDuration: '6s', animationDelay: '0s' }} />
          <div className="digital-shard left-[25%]" style={{ animationDuration: '9s', animationDelay: '3s' }} />
          <div className="digital-shard left-[40%]" style={{ animationDuration: '7s', animationDelay: '1.5s' }} />
          <div className="digital-shard left-[55%]" style={{ animationDuration: '11s', animationDelay: '4.5s' }} />
          <div className="digital-shard left-[70%]" style={{ animationDuration: '5s', animationDelay: '2s' }} />
          <div className="digital-shard left-[85%]" style={{ animationDuration: '8s', animationDelay: '0.5s' }} />
          <div className="digital-shard left-[95%]" style={{ animationDuration: '10s', animationDelay: '6s' }} />
        </div>
        <div className="absolute inset-0 noise-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0f1012]/80" />
      </div>

      {/* МЕДИА-ПЛЕЕР ДЛЯ ИСПЫТАНИЙ */}
      {activeVideoId && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 bg-black/80 backdrop-blur-xl transition-all duration-300">
          <div className="bg-[#17181c] border border-zinc-800 w-full max-w-3xl rounded-xl overflow-hidden shadow-[0_0_60px_rgba(0,0,0,0.8)] relative">
            <div className="p-4 bg-[#121315] border-b border-zinc-800/60 flex justify-between items-center">
              <span className="text-[10px] font-mono text-blue-400 tracking-widest uppercase">[ СИСТЕМА ИСПЫТАНИЙ: КРАШ-ТЕСТ ]</span>
              <button onClick={() => setActiveVideoId(null)} className="text-zinc-500 hover:text-white font-mono text-xs uppercase tracking-wider transition-colors focus:outline-none">✕ Закрыть</button>
            </div>
            <div className="relative aspect-video w-full bg-black">
              <iframe 
                src={`https://www.youtube.com/embed/${activeVideoId}?autoplay=1`} 
                title="Crash Test Video"
                className="absolute inset-0 w-full h-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              />
            </div>
          </div>
        </div>
      )}

      {/* УВЕДОМЛЕНИЕ ОБ ОТПРАВКЕ */}
      {isSubmitted && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md transition-all duration-300">
          <div className="bg-[#17181c] border-2 border-blue-500/40 max-w-sm w-full p-8 text-center rounded-xl shadow-[0_0_50px_rgba(59,130,246,0.3)] relative overflow-hidden">
            <div className="w-16 h-16 rounded-full border border-blue-500/30 bg-blue-500/10 flex items-center justify-center mx-auto mb-6 text-blue-400 text-xl font-mono">✓</div>
            <h4 className="text-sm font-mono text-blue-400 uppercase tracking-widest mb-2">[ СИСТЕМА ИНЖЕНЕРНОГО АУДИТА ]</h4>
            <p className="text-base font-black text-white uppercase tracking-tight leading-snug">Заявка принята в службу инженерного аудита</p>
            <p className="mt-3 text-xs text-zinc-400 font-light leading-relaxed">Специалист свяжется с вами по указанному номеру для верификации параметров объекта.</p>
            <button onClick={() => setIsSubmitted(false)} className="mt-6 w-full border border-zinc-800 hover:border-zinc-600 text-[10px] font-mono uppercase py-3 tracking-widest text-zinc-300 transition-colors bg-black/20 rounded">Закрыть окно</button>
          </div>
        </div>
      )}

      {/* 1. СТАРТОВЫЙ ЭКРАН */}
      <div className={`fixed inset-0 flex items-center justify-center bg-[#121315] transition-all duration-1000 ease-in-out z-50 ${isEntered ? 'opacity-0 pointer-events-none scale-98 blur-sm' : 'opacity-100 pointer-events-auto scale-100'}`}>
        <button onClick={handleEnter} type="button" className="relative flex flex-col items-center justify-center w-80 h-80 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 group cursor-pointer focus:outline-none start-btn-glow">
          <div className="absolute inset-0 rounded-full bg-blue-500/10 blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />
          <div className="absolute inset-0 rounded-full border border-blue-500/30 shadow-[0_0_50px_rgba(59,130,246,0.15)] group-hover:border-blue-400/60 group-active:border-blue-500 transition-all duration-300" />
          <img src="/logo.png" alt="ОСКОЛОК.НЕТ" className="w-full h-full object-contain rounded-full relative z-10 p-2 transition-transform duration-300 group-active:scale-95" />
          <span className="absolute -bottom-16 text-[9px] uppercase tracking-[0.4em] text-zinc-500 font-mono group-hover:text-blue-400 transition-colors duration-300 animate-pulse">[ НАЖМИТЕ ДЛЯ ВХОДА ]</span>
        </button>
      </div>

      {/* 2. ВНУТРЕННИЙ ЭКРАН */}
      <div className={`relative z-10 transition-all duration-1000 delay-75 ease-out ${isEntered ? 'opacity-100 translate-y-0 filter-none' : 'opacity-0 translate-y-4 blur-md pointer-events-none'}`}>
        
        <nav className="max-w-5xl mx-auto px-6 py-6 flex justify-between items-center border-b border-zinc-800/40 bg-[#121315]/40 backdrop-blur-md sticky top-0 z-50">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setIsEntered(false)}>
            <img src="/logo.png" alt="" className="w-7 h-7 rounded-full border border-zinc-800" />
            <div className="text-sm font-black tracking-[0.2em] text-white">ОСКОЛОК<span className="text-zinc-600">.НЕТ</span></div>
          </div>
          <div className="flex items-center gap-6 text-[10px] uppercase tracking-widest font-mono text-zinc-400">
            <button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors focus:outline-none">Концепт</button>
            <button onClick={() => scrollToSection('analysis')} className="hover:text-white transition-colors focus:outline-none">Анализ рисков</button>
            <button onClick={() => scrollToSection('levels')} className="hover:text-white transition-colors focus:outline-none">Контуры защиты</button>
            <button onClick={() => setIsEntered(false)} className="border border-zinc-800 px-2.5 py-1 text-zinc-500 hover:text-white hover:border-zinc-600 transition-all text-[9px]">Назад</button>
          </div>
        </nav>

        {/* Блок 1: Концепт */}
        <section id="about" className="max-w-5xl mx-auto px-6 pt-20 pb-24 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-6 text-left">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight text-white uppercase leading-[1.12]">
              Когда окно разбивается,<br />опасность — <span className="text-zinc-500">не только снаружи.</span><br />Опасность уже в стекле.
            </h1>
            <p className="mt-6 text-sm text-zinc-400 leading-relaxed max-w-xl font-light">
              Мы не делаем окно неуязвимым. Мы снижаем риск того, что при разрушении стекло полетит в людей.
            </p>
            <div className="mt-8 flex flex-wrap gap-4 font-mono">
              <button onClick={() => scrollToSection('lead-form')} className="bg-[#fcdad1] text-zinc-950 text-xs font-bold uppercase tracking-wider px-7 py-4 transition-all active:scale-95 neon-glow-pink">
                Рассчитать защиту объекта
              </button>
              <button onClick={() => scrollToSection('myths')} className="bg-transparent text-zinc-300 text-xs font-bold uppercase tracking-wider px-6 py-4 border border-zinc-800 transition-all flex items-center justify-center active:scale-95 neon-glow-cyan">
                Посмотреть краш-тесты
              </button>
            </div>
          </div>
          
          <div className="lg:col-span-6 flex justify-center lg:justify-end w-full">
            <div className={`w-full max-w-xl lg:h-[500px] h-96 border border-zinc-800/60 
              bg-[#16171b]/20 rounded-xl p-2 flex items-center justify-center 
              backdrop-blur-md shadow-2xl relative overflow-hidden select-none`}
            >
              <img src="/sheme.png" alt="Схема защитного контура" className="max-h-[92%] max-w-[92%] object-contain relative z-10 pointer-events-none scale-105" />
              
              <div className="hidden md:block absolute inset-0 z-20 pointer-events-none font-mono">
                
                {/* 01. Внешний бронеслой */}
                <div className="absolute top-[35%] left-[2%] max-w-[155px] pointer-events-auto group/m1">
                  <div className={`text-[9px] font-black tracking-wider text-cyan-400 
                    bg-[#121315]/95 px-2.5 py-2 border border-cyan-500/30 rounded 
                    shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all duration-300 
                    group-hover/m1:border-cyan-400`}
                  >
                    [ 01. ВНЕШНИЙ БРОНЕСЛОЙ ]
                    <span className="block text-[8px] text-zinc-400 font-light mt-1.5 normal-case leading-normal opacity-85">
                      Принимает первый удар и распределяет кинетическую энергию по площади холста.
                    </span>
                  </div>
                </div>

                {/* 02. Удерживаемая матрица */}
                <div className="absolute top-[44%] right-[2%] max-w-[170px] pointer-events-auto group/m2">
                  <div className={`text-[9px] font-black tracking-wider text-emerald-400 
                    bg-[#121315]/95 px-2.5 py-2 border border-emerald-500/30 rounded 
                    shadow-[0_0_20px_rgba(52,211,153,0.15)] transition-all duration-300 
                    group-hover/m2:border-emerald-400`}
                  >
                    [ 02. УДЕРЖИВАЕМАЯ МАТРИЦА ]
                    <span className="block text-[8px] text-zinc-400 font-light mt-1.5 normal-case leading-normal opacity-85">
                      Осколки намертво прилипают к клеевому составу, полностью исключая эффект шрапнели.
                    </span>
                  </div>
                </div>

                {/* 03. Фиксация Двойной Контур */}
                <div className="absolute bottom-[4%] left-[10%] max-w-[210px] pointer-events-auto group/m3">
                  <div className={`text-[9px] font-black tracking-wider text-blue-400 
                    bg-[#121315]/95 px-2.5 py-2 border border-blue-500/30 rounded 
                    shadow-[0_0_20px_rgba(59,130,246,0.15)] transition-all duration-300 
                    group-hover/m3:border-blue-400`}
                  >
                    [ 03. ФИКСАЦИЯ "ДВОЙНОЙ КОНТУР" ]
                    <span className="block text-[8px] text-zinc-400 font-light mt-1.5 normal-case leading-normal opacity-85">
                      Край контура заводится под штапик рамы. Окно трескается, но остается стоять как монолит.
                    </span>
                  </div>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* Блок 2: Анализ Рисков */}
        <section id="analysis" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-900/60">
          <div className="text-[9px] font-mono text-red-500 uppercase tracking-[0.2em] mb-4">[ АНАЛИЗ РИСКОВ: ОКОННАЯ КОНСТРУКЦИЯ В МОМЕНТ ЧС ]</div>
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase leading-tight max-w-2xl">Без защиты окна — это слабое место конструкции.</h2>
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 text-xs text-zinc-400 leading-relaxed font-light">
              В спокойной жизни стекло кажется безопасным. Оно прозрачное, красивое, привычное. Но в момент резкого физического воздействия или ударной волны окно мгновенно меняет свою роль, превращаясь из элемента эстетики в главную угрозу периметра.
            </div>
            <div className="lg:col-span-4 text-xs text-zinc-400 leading-relaxed font-light">
              <span className="text-red-400 font-normal">Физика ЧС беспощадна:</span> при взрывной волне незащищенное стекло всего за <span className="text-white font-mono font-bold">0.04 секунды</span> превращается в облако хаотичных лезвий. По плотности и характеру поражения этот поток сопоставим с оружейным шрапнельным зарядом. Наша технология убирает этот поражающий фактор полностью.
            </div>
            <div className="lg:col-span-4 flex flex-col items-center lg:items-end w-full">
              <div className="w-full lg:h-56 h-40 relative flex items-center justify-center bg-[#16171b]/40 border border-zinc-800/50 rounded-xl overflow-hidden backdrop-blur-sm shadow-xl">
                <video 
                  src="/disaster.mp4" 
                  autoPlay 
                  loop 
                  muted 
                  playsInline 
                  className="w-full h-full object-cover scale-105 pointer-events-none" 
                />
              </div>
              <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mt-3">[ РАЗЛЕТ ОСКОЛКОВ: 7-15 МЕТРОВ ]</div>
            </div>
          </div>
        </section>

        {/* Блок 3: Разрушители Мифов */}
        <section id="myths" className="max-w-5xl mx-auto px-6 py-16 border-t border-zinc-900/60">
          <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest mb-2">[ ИСПЫТАНИЯ ]</div>
          <h2 className="text-2xl font-black uppercase text-white tracking-tight">Разрушители оконных мифов</h2>
          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            {mythsData.map((item, idx) => (
              <div 
                key={idx} 
                onClick={() => setActiveVideoId(item.id)}
                className="bg-[#17181c]/40 border border-zinc-800/80 p-6 flex flex-col justify-between h-44 hover:bg-[#1a1b21]/60 transition-all group cursor-pointer rounded-lg shadow-md relative overflow-hidden neon-glow-card"
              >
                <div className="w-8 h-8 rounded-full border border-zinc-700 flex items-center justify-center text-zinc-500 text-xs pl-0.5 bg-[#121315] group-hover:border-blue-400 group-hover:text-blue-400 group-hover:scale-110 transition-all">▶</div>
                <div>
                  <span className="text-[8px] font-mono text-zinc-600 block mb-1">ВЫПУСК 0{idx+1} • КЛИКНУТЬ ДЛЯ ПРОСМОТРА</span>
                  <h4 className="text-xs font-bold text-zinc-300 uppercase leading-snug group-hover:text-white transition-colors">{item.title}</h4>
                  <p className="text-[10px] text-zinc-500 font-light mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Блок 4: Выбор уровня безопасности */}
        <section id="levels" className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-900/60">
          <div className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest mb-3">[ СИСТЕМЫ ЗАЩИТЫ И СТОИМОСТЬ ]</div>
          <h2 className="text-2xl font-black uppercase text-white tracking-tight">Выбор уровня безопасности</h2>
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
            
            {/* Карточка 1 */}
            <div className="bg-[#17181c]/20 backdrop-blur-xl border border-zinc-800/80 p-8 flex flex-col justify-between h-[390px] rounded-xl transition-all duration-300 hover:scale-[1.03] bg-gradient-to-b from-[#17181c]/40 to-transparent neon-glow-card">
              <div>
                <div className="text-sm font-black text-white">01. КОНТУР</div>
                <div className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5">Базовая защита</div>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-400 font-light">
                  <li>— Однослойное бронирование</li>
                  <li>— Защита от случайных ударов</li>
                  <li>— Удержание мелких осколков</li>
                  <li>— Стандартный монтаж</li>
                </ul>
              </div>
              <button onClick={() => scrollToSection('lead-form')} className="w-full border border-zinc-800 text-[10px] font-mono uppercase py-3 text-zinc-400 bg-black/20 rounded transition-colors active:scale-95 neon-glow-cyan">Выбрать пакет</button>
            </div>

            {/* Карточка 2 (Главная с синим свечением) */}
            <div className="relative h-[410px] rounded-xl transition-all duration-300 hover:scale-[1.04] group neon-glow-blue">
              <div className="absolute inset-0 bg-blue-500/15 rounded-xl blur-2xl pointer-events-none group-hover:bg-blue-500/30 transition-all duration-300" />
              <div className="absolute inset-0 border-2 border-blue-400/40 rounded-xl shadow-[0_0_40px_rgba(59,130,246,0.25)] group-hover:border-blue-400 pointer-events-none transition-all duration-300" />
              <div className="absolute inset-0 bg-gradient-to-b from-white via-white/50 via-white/15 to-transparent text-zinc-950 p-8 flex flex-col justify-between h-full rounded-xl z-10 backdrop-blur-[6px]">
                <div>
                  <div className="flex justify-between items-start">
                    <div className="text-sm font-black text-zinc-950">02. ДВОЙНОЙ КОНТУР™</div>
                    <div className="bg-blue-500 text-white font-mono text-[8px] font-bold px-1.5 py-0.5 rounded tracking-wider">РЕКОМЕНДУЕМ</div>
                  </div>
                  <div className="text-[9px] font-mono text-blue-600 uppercase font-bold mt-0.5">Максимальная защита</div>
                  <ul className="mt-6 space-y-2.5 text-xs text-zinc-900 font-semibold opacity-95">
                    <li>— Двухслойное бронирование</li>
                    <li>— Защита от взрывной волны и ударов</li>
                    <li>— Удержание осколков в раме при разрушении</li>
                    <li>— Монтаж под штапик (технология Двойной Контур)</li>
                  </ul>
                </div>
                <img src="data:image/svg+xml,%3Csvg viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3C/svg%3E" alt="" className="hidden" />
                <button onClick={() => scrollToSection('lead-form')} className="w-full bg-zinc-950 text-white text-[10px] font-bold uppercase tracking-widest py-3.5 rounded hover:bg-zinc-800 transition-colors shadow-lg shadow-black/30 active:scale-95">Выбрать пакет</button>
              </div>
            </div>

            {/* Карточка 3 */}
            <div className="bg-[#17181c]/30 backdrop-blur-xl border border-zinc-800/80 p-8 flex flex-col justify-between h-[390px] rounded-xl transition-all duration-300 hover:scale-[1.03] bg-gradient-to-b from-[#17181c]/40 to-transparent neon-glow-card">
              <div>
                <div className="text-sm font-black text-white">03. ФОРС-КОНТУР</div>
                <div className="text-[9px] font-mono text-zinc-500 uppercase mt-0.5">Сверхвысокая прочность</div>
                <ul className="mt-6 space-y-2.5 text-xs text-zinc-400 font-light">
                  <li>— Трехслойное армирование</li>
                  <li>— Противоударный контур класса А3</li>
                  <li>— Максимальное сопротивление давлению</li>
                  <li>— Усиленный монтаж под штапик</li>
                </ul>
              </div>
              <button onClick={() => scrollToSection('lead-form')} className="w-full border border-zinc-800 text-[10px] font-mono uppercase py-3 text-zinc-400 bg-black/20 rounded transition-colors active:scale-95 neon-glow-cyan">Выбрать пакет</button>
            </div>
          </div>
        </section>

        {/* Блок 5: Анатомия контура */}
        <section className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-900/60">
          <div className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest mb-3">[ СРАВНИТЕЛЬНЫЙ АНАЛИЗ ]</div>
          <h2 className="text-2xl font-black uppercase text-white tracking-tight mb-12">Анатомия защитного контура</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left">
            
            <div className="flex flex-col group transition-all duration-300 hover:scale-[1.01]">
              <div className="w-full h-64 bg-[#16171b]/40 border border-zinc-800/80 rounded-xl p-3 flex items-center justify-center backdrop-blur-md shadow-xl group-hover:border-zinc-700/60 transition-colors neon-glow-card">
                <img src="/кустарное бронирование.png" alt="01. Кустарное бронирование" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="text-xs font-mono text-zinc-500 uppercase tracking-wider mt-6">01. Кустарное бронирование</div>
              <p className="mt-3 text-xs text-zinc-400 font-light leading-relaxed">Пленку просто наклеивают на видимую часть стекла и обрезают ножом по краю рамы.</p>
              <p className="mt-3 text-xs text-zinc-400 font-light leading-relaxed"><span className="text-red-500 font-normal">В чем опасность:</span> При сильном ударе или взрывной волне стекло ломается по краям, целиком вылетает из рамы внутрь помещения вместе с пленкой и падает на людей тяжелым щитом. Защита не срабатывает.</p>
            </div>

            <div className="flex flex-col group transition-all duration-300 hover:scale-[1.01]">
              <div className="w-full h-64 bg-[#16171b]/40 border border-zinc-800/80 rounded-xl p-3 flex items-center justify-center backdrop-blur-md shadow-xl group-hover:border-zinc-700/60 transition-colors relative neon-glow-card">
                <div className="absolute inset-0 rounded-xl bg-blue-500/[0.02] pointer-events-none" />
                <img src="/бронирование осколок.png" alt="02. Технология ОСКОЛОК.НЕТ" className="max-h-full max-w-full object-contain" />
              </div>
              <div className="text-xs font-mono text-blue-400 uppercase tracking-wider mt-6">02. Технология ОСКОЛОК.НЕТ</div>
              <p className="mt-3 text-xs text-zinc-300 font-light leading-relaxed">Мы полностью разбираем оконный профиль, снимаем штапики и заводим бронепленку глубоко внутрь пазов рамы.</p>
              <p className="mt-3 text-xs text-zinc-400 font-light leading-relaxed"><span className="text-blue-400 font-normal">Результат:</span> Пленка намертво зажимается элементами окна по всему периметру. При ударе рама удерживает разбитое стекло как единый монолитный холст. Окно трескается, но остается на месте, полностью блокируя поражающие факторы.</p>
            </div>

          </div>
        </section>

        {/* Форма заявок */}
        <section id="lead-form" className="max-w-xl mx-auto px-6 py-20 text-center border-t border-zinc-900/60">
          <h3 className="text-lg font-black uppercase text-white tracking-wide">Защитите свой объект до того, как стекло превратится в поражающий фактор.</h3>
          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4 font-mono">
            <input type="text" placeholder="Имя" value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-[#17181c] border border-zinc-800 px-4 py-3.5 text-xs text-white focus:outline-none focus:border-blue-400 rounded" />
            <input type="text" placeholder="Телефон" value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full bg-[#17181c] border border-zinc-800 px-4 py-3.5 text-xs text-white focus:outline-none focus:border-blue-400 rounded" />
            <button type="submit" className="w-full bg-white text-zinc-950 text-xs font-bold uppercase tracking-wider py-4 transition-all rounded active:scale-95 cursor-pointer neon-glow-card">Отправить форму</button>
          </form>
        </section>

        <footer className="border-t border-zinc-900 py-8 px-6 font-mono text-[9px] tracking-widest text-zinc-600 text-center">&copy; 2026 OSKOLOK.NET. ИНЖЕНЕРНАЯ ЗАЩИТА ОКОН. ВСЕ ПРАВА ЗАЩИЩЕНЫ.</footer>

      </div>

      {/* ========================================================================= */}
      {/* КАСТОМНЫЙ ЦИФРОВОЙ КУРСОР-ПРИЦЕЛ (СКРЫВАЕТСЯ НА МОБИЛЬНЫХ) */}
      {/* ========================================================================= */}
      
      {/* 1. Эластичный отстающий неоновый шлейф (следует с легким CSS заносом) */}
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] w-6 h-6 -ml-3 -mt-3 border border-blue-500/30 rounded-full mix-blend-screen transition-all duration-150 ease-out"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />
      
      {/* 2. Высокоточная неоновая точка по центру */}
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] w-1.5 h-1.5 -ml-[3px] -mt-[3px] bg-cyan-400 rounded-full mix-blend-screen shadow-[0_0_8px_#22d3ee]"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />
      
      {/* 3. Инженерные векторы (перекрестие прицела) */}
      <div 
        className="hidden md:block fixed pointer-events-none z-[9999] w-4 h-4 -ml-2 -mt-2 mix-blend-screen"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      >
        <div className="absolute top-2 left-0 w-1 h-[1px] bg-cyan-400/50" />
        <div className="absolute top-2 right-0 w-1 h-[1px] bg-cyan-400/50" />
        <div className="absolute top-0 left-2 w-[1px] h-1 bg-cyan-400/50" />
        <div className="absolute bottom-0 left-2 w-[1px] h-1 bg-cyan-400/50" />
      </div>

    </div>
  );
}