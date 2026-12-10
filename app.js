(function () {
  'use strict';

  // Helper: Toast notification (replaces alert())
  function showToast(message) {
    const container = document.getElementById('toast-container');
    if (!container) return;
    const toast = document.createElement('div');
    toast.className = 'bg-brand-charcoal text-white border-l-4 border-brand-amber px-4 py-3 rounded-cta shadow-xl text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all duration-300 translate-y-2 opacity-0';
    toast.innerHTML = `<span class="w-2 h-2 rounded-full bg-brand-amber shrink-0"></span><span>${message}</span>`;
    container.appendChild(toast);
    requestAnimationFrame(() => {
      toast.classList.remove('translate-y-2', 'opacity-0');
    });
    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 2600);
  }

  // Helper: Copy text using execCommand fallback
  function copyTextToClipboard(text, successMsg) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => {
        showToast(successMsg);
      }).catch(() => {
        fallbackCopy(text, successMsg);
      });
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.left = '-9999px';
    document.body.appendChild(textarea);
    textarea.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (err) {
      showToast('複製失敗，請手動選取複製');
    }
    document.body.removeChild(textarea);
  }

  // 1. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileDrawer.classList.contains('hidden');
      mobileDrawer.classList.toggle('hidden', !isHidden);
      iconOpen.classList.toggle('hidden', isHidden);
      iconClose.classList.toggle('hidden', !isHidden);
    });

    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.add('hidden');
        iconOpen.classList.remove('hidden');
        iconClose.classList.add('hidden');
      });
    });
  }

  // 2. Hero Concentric SVG Rings Scroll Parallax
  const heroRings = document.getElementById('hero-parallax-rings');
  window.addEventListener('scroll', () => {
    if (!heroRings) return;
    const scrollY = window.scrollY;
    if (scrollY < 900) {
      const translateY = scrollY * 0.08;
      const rotateDeg = scrollY * 0.025;
      heroRings.style.transform = `translateY(${translateY}px) rotate(${rotateDeg}deg)`;
    }
  }, { passive: true });

  // 3. Key Metrics Animated Number Counters
  const counters = document.querySelectorAll('.counter');
  let countersAnimated = false;

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;
    counters.forEach((el) => {
      const target = parseInt(el.getAttribute('data-target'), 10);
      const duration = 1100;
      const startTime = performance.now();
      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target);
        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          el.textContent = target;
        }
      }
      requestAnimationFrame(update);
    });
  }

  const metricsSection = document.getElementById('metrics-section');
  if ('IntersectionObserver' in window && metricsSection) {
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        animateCounters();
        observer.disconnect();
      }
    }, { threshold: 0.25 });
    observer.observe(metricsSection);
  }

  // 5. Previous Cohort Retrospective Data (17 photos across 4 categories, local assets)
  const retroItems = [
    // 工作坊紀實 (4)
    {
      id: 1,
      category: 'workshop',
      categoryLabel: '工作坊紀實',
      title: '三天全英工作坊與設計思考商業議題拆解',
      desc: '四地學員於吉隆坡訓練中心進行全英文角色互換與商業議題拆解，聚焦東南亞真實產業需求。',
      img: './assets/images/retro-01.png'
    },
    {
      id: 2,
      category: 'workshop',
      categoryLabel: '工作坊紀實',
      title: '業師一對一商業模式診斷（Mentor Clinic）',
      desc: '馬來西亞資深產業顧問進駐指導，針對各組提案的市場規模、營收邏輯與在地可行性提出犀利回饋。',
      img: './assets/images/retro-02.png'
    },
    {
      id: 3,
      category: 'workshop',
      categoryLabel: '工作坊紀實',
      title: '全英文商業簡報敘事與跨文化表達工作坊',
      desc: '從不敢開口到流暢傳達觀點，學習高影響力英文簡報結構，將洞察轉化為具說服力的提案。',
      img: './assets/images/retro-03.png'
    },
    {
      id: 4,
      category: 'workshop',
      categoryLabel: '工作坊紀實',
      title: '決賽日 Final Pitch 跨國總決選',
      desc: '跨國混合隊伍站上總決賽舞台，迎接評審團全英文問答挑戰，展現 9 天密集共創的最高水準。',
      img: './assets/images/retro-04.png'
    },
    // 團隊合作課程 (6)
    {
      id: 5,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '四地青年破冰與跨文化溝通工作坊',
      desc: '台灣、香港、新加坡、馬來西亞學員首日集結，透過互動任務認識彼此文化背景與協作習慣。',
      img: './assets/images/retro-05.png'
    },
    {
      id: 6,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '建高塔與承重橋靜音挑戰：雙向回饋協作課',
      desc: '在限時靜音建塔與承重橋挑戰中體會清晰討論框架與雙向回饋的重要性，破除單向指令盲點。',
      img: './assets/images/retro-06.png'
    },
    {
      id: 7,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '敏捷試錯與「慶賀失敗」創新思維工作坊',
      desc: '在跨文化夥伴營造的支持氛圍中勇於試錯迭代，從每一次測試失敗中提煉創新解方。',
      img: './assets/images/retro-07.png'
    },
    {
      id: 8,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '深夜原型製作與服務藍圖視覺迭代',
      desc: '決賽前夕各組並肩作戰，反覆微調服務藍圖（Service Blueprint）與全英文簡報節奏。',
      img: './assets/images/retro-08.png'
    },
    {
      id: 9,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '領導力反思與臨時 Leader 臨場應變挑戰',
      desc: '透過領導力情境挑戰與同儕結構化回饋，淬鍊換位思考、傾聽引導與團隊管理思維。',
      img: './assets/images/retro-09.png'
    },
    {
      id: 10,
      category: 'teamwork',
      categoryLabel: '團隊合作課程',
      title: '結業之夜四地代表隊榮耀合影',
      desc: '歷經 9 天並肩衝刺後頒發結訓證書，台灣、香港、新加坡與馬來西亞學員留下最熱血的青春見證。',
      img: './assets/images/retro-10.png'
    },
    // 企業參訪回顧 (2)
    {
      id: 11,
      category: 'company',
      categoryLabel: '企業參訪回顧',
      title: 'POS Malaysia 智慧物流與永續營運參訪',
      desc: '走進馬來西亞國家郵政 POS Malaysia，深入觀察「科技 × 永續 × 以人為本」的企業轉型文化。',
      img: './assets/images/retro-11.png'
    },
    {
      id: 12,
      category: 'company',
      categoryLabel: '企業參訪回顧',
      title: '雙威大學（Sunway University）與 eLearningMinds 參訪',
      desc: '深入參訪雙威大學創業生態系與數位學習企業 eLearningMinds，開拓對未來教育與東協創新的想像。',
      img: './assets/images/retro-12.png'
    },
    // 文化體驗足跡 (5)
    {
      id: 13,
      category: 'culture',
      categoryLabel: '文化體驗足跡',
      title: '吉隆坡雙子星塔（Petronas Twin Towers）城市地標探索',
      desc: '走訪吉隆坡最具代表性的現代化天際線，感受馬來西亞多元經濟蓬勃發展的城市脈動。',
      img: './assets/images/retro-13.png'
    },
    {
      id: 14,
      category: 'culture',
      categoryLabel: '文化體驗足跡',
      title: '黑風洞（Batu Caves）彩虹階梯與印度教文化巡禮',
      desc: '攀登彩虹階梯探索石灰岩洞穴神廟，體驗馬來西亞多元宗教共存的獨特歷史底蘊。',
      img: './assets/images/retro-14.png'
    },
    {
      id: 15,
      category: 'culture',
      categoryLabel: '文化體驗足跡',
      title: '皇家雪蘭莪錫蠟館（Royal Selangor）工藝體驗',
      desc: '參訪百年錫蠟工藝館並認識傳統工藝如何轉型國際精品品牌。',
      img: './assets/images/retro-15.png'
    },
    {
      id: 16,
      category: 'culture',
      categoryLabel: '文化體驗足跡',
      title: '鬼仔巷（Kwai Chai Hong）百年壁畫街區文化漫步',
      desc: '走進吉隆坡老城區鬼仔巷，在南洋華人歷史街景中記錄跨國夥伴交流的珍貴瞬間。',
      img: './assets/images/retro-16.png'
    },
    {
      id: 17,
      category: 'culture',
      categoryLabel: '文化體驗足跡',
      title: 'Aquaria KLCC 城中城水族館與南洋道地美食交流',
      desc: '走訪 Aquaria KLCC 並與馬來西亞夥伴共享道地南洋美食，在文化體驗與陪伴中收穫滿滿。',
      img: './assets/images/retro-17.png'
    }
  ];

  let currentFilter = 'all';
  let filteredRetroItems = [...retroItems];
  let currentLightboxIndex = 0;

  const retroGrid = document.getElementById('retro-grid');
  const filterBtns = document.querySelectorAll('.retro-filter-btn');

  function renderRetroGrid() {
    if (!retroGrid) return;
    filteredRetroItems = currentFilter === 'all'
      ? [...retroItems]
      : retroItems.filter((item) => item.category === currentFilter);

    retroGrid.innerHTML = filteredRetroItems.map((item, idx) => `
      <button type="button" data-lb-idx="${idx}"
              class="retro-card group text-left bg-white border border-brand-border hover:border-brand-charcoal rounded-cta overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col">
        <div class="relative aspect-[4/3] w-full overflow-hidden bg-neutral-200">
          <img src="${item.img}"
               alt="${item.title}"
               loading="lazy"
               class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
          <span class="absolute top-3 left-3 px-2.5 py-1 bg-brand-charcoal/90 text-brand-amber text-[11px] font-extrabold rounded-cta">
            ${item.categoryLabel}
          </span>
        </div>
        <div class="p-4 flex-1 flex flex-col justify-between">
          <h3 class="text-sm font-black text-brand-charcoal group-hover:text-brand-amberDark transition-colors line-clamp-2 mb-1.5">
            ${item.title}
          </h3>
          <p class="text-xs text-neutral-500 line-clamp-2 leading-relaxed">
            ${item.desc}
          </p>
        </div>
      </button>
    `).join('');

    document.querySelectorAll('.retro-card').forEach((card) => {
      card.addEventListener('click', () => {
        const idx = parseInt(card.getAttribute('data-lb-idx'), 10);
        openLightbox(idx);
      });
    });
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => {
        b.classList.remove('active', 'bg-brand-charcoal', 'text-white', 'border-brand-charcoal');
        b.classList.add('bg-white', 'text-brand-charcoal', 'border-brand-border');
      });
      btn.classList.add('active', 'bg-brand-charcoal', 'text-white', 'border-brand-charcoal');
      btn.classList.remove('bg-white', 'border-brand-border');
      currentFilter = btn.getAttribute('data-filter');
      renderRetroGrid();
    });
  });

  // Lightbox controls
  const lightboxModal = document.getElementById('lightbox-modal');
  const lbImg = document.getElementById('lb-img');
  const lbCategory = document.getElementById('lb-category');
  const lbCounter = document.getElementById('lb-counter');
  const lbTitle = document.getElementById('lb-title');
  const lbDesc = document.getElementById('lb-desc');

  function updateLightboxView() {
    const item = filteredRetroItems[currentLightboxIndex];
    if (!item || !lbImg) return;
    lbImg.src = item.img;
    lbImg.alt = item.title;
    lbCategory.textContent = item.categoryLabel;
    lbCounter.textContent = `${currentLightboxIndex + 1} / ${filteredRetroItems.length}`;
    lbTitle.textContent = item.title;
    lbDesc.textContent = item.desc;
  }

  function openLightbox(index) {
    currentLightboxIndex = index;
    updateLightboxView();
    lightboxModal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.add('hidden');
    document.body.style.overflow = '';
  }

  if (lightboxModal) {
    document.getElementById('lb-close').addEventListener('click', closeLightbox);
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });

    document.getElementById('lb-prev').addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex - 1 + filteredRetroItems.length) % filteredRetroItems.length;
      updateLightboxView();
    });

    document.getElementById('lb-next').addEventListener('click', () => {
      currentLightboxIndex = (currentLightboxIndex + 1) % filteredRetroItems.length;
      updateLightboxView();
    });

    document.addEventListener('keydown', (e) => {
      if (lightboxModal.classList.contains('hidden')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') {
        currentLightboxIndex = (currentLightboxIndex - 1 + filteredRetroItems.length) % filteredRetroItems.length;
        updateLightboxView();
      }
      if (e.key === 'ArrowRight') {
        currentLightboxIndex = (currentLightboxIndex + 1) % filteredRetroItems.length;
        updateLightboxView();
      }
    });
  }

  renderRetroGrid();

  // 6. 2027 Kuala Lumpur 9-Day Itinerary Data & Controls (local assets)
  const itineraryDays = [
    {
      day: 1,
      date: 'DAY 01｜7/17（六）',
      title: '啟程吉隆坡與四地青年破冰歡迎夜',
      img: './assets/images/retro-13.png',
      morning: '桃園國際機場集合出發，搭乘班機直飛馬來西亞吉隆坡國際機場（KUL）。',
      afternoon: '抵達吉隆坡並辦理飯店入住，四地（台、港、新、馬）學員正式線下會師與校園巡禮。',
      evening: '開幕歡迎晚宴（Welcome Dinner）與跨文化破冰工作坊，確立小組合作公約。'
    },
    {
      day: 2,
      date: 'DAY 02｜7/18（日）',
      title: '商業議題拆解與設計思考深度工作坊',
      img: './assets/images/retro-01.png',
      morning: '核心課程（一）：東協市場趨勢解析與設計思考（Design Thinking）問題定義工作坊。',
      afternoon: '各跨國小組針對指定商業挑戰進行假設建構，規劃吉隆坡在地田野訪談路線與問卷。',
      evening: '小組晚餐交流與訪談模擬演練，由隨隊導師進行首輪方向檢核。'
    },
    {
      day: 3,
      date: 'DAY 03｜7/19（一）',
      title: '東南亞標竿企業參訪（一）：POS Malaysia 智慧物流',
      img: './assets/images/retro-11.png',
      morning: '參訪馬來西亞國家郵政 POS Malaysia 智慧物流與永續營運園區，直擊東協配送核心。',
      afternoon: '與企業主管進行全英文 Q&A 座談，深入觀察「科技 × 永續 × 以人為本」的企業文化。',
      evening: '道地南洋風味晚餐與小組洞察收斂會議。'
    },
    {
      day: 4,
      date: 'DAY 04｜7/20（二）',
      title: '團隊協作實戰：靜音建塔挑戰與在地田野調查',
      img: './assets/images/retro-06.png',
      morning: '跨文化團隊協作工作坊：透過建高塔與承重橋靜音挑戰，淬鍊雙向回饋與領導力應變。',
      afternoon: '分組前往吉隆坡核心商業區執行第一線使用者訪談與行為觀察，繪製顧客旅程地圖。',
      evening: '創意發想（Ideation）衝刺夜，產出三組核心服務創新概念提案。'
    },
    {
      day: 5,
      date: 'DAY 05｜7/21（三）',
      title: '標竿學研參訪（二）：雙威大學與 eLearningMinds',
      img: './assets/images/retro-12.png',
      morning: '參訪雙威大學（Sunway University）創新創業生態系與數位學習機構 eLearningMinds。',
      afternoon: '商業模式畫布（Business Model Canvas）實戰工作坊，驗證營收結構與成本可行性。',
      evening: '期中提案預演（Mid-term Checkpoint），接受跨國業師群針對商業邏輯的壓力測試。'
    },
    {
      day: 6,
      date: 'DAY 06｜7/22（四）',
      title: '大馬多元文化巡禮：黑風洞、錫蠟館與鬼仔巷',
      img: './assets/images/retro-14.png',
      morning: '參訪馬來西亞文化地標黑風洞（Batu Caves）與 Aquaria KLCC，認識多元族群與生態故事。',
      afternoon: '走訪皇家雪蘭莪錫蠟館（Royal Selangor）與百年壁畫街區鬼仔巷（Kwai Chai Hong）。',
      evening: '吉隆坡道地美食文化探索，與跨國隊友共享南洋風味佳餚。'
    },
    {
      day: 7,
      date: 'DAY 07｜7/23（五）',
      title: '原型設計迭代與業師一對一診斷日',
      img: './assets/images/retro-02.png',
      morning: '服務藍圖（Service Blueprint）與 MVP 最小可行性產品原型製作與視覺化設計。',
      afternoon: 'Mentor Clinic 業師一對一深度輔導，精修全英文 Pitch 簡報架構與財務預估數據。',
      evening: '最終簡報全真模擬與台詞打磨，各小組全力衝刺迎接決賽日。'
    },
    {
      day: 8,
      date: 'DAY 08｜7/24（六）',
      title: '2027 海外班 Final Pitch 總決賽與結業晚宴',
      img: './assets/images/retro-04.png',
      morning: '2027 NXT Fresh 海外班總決賽正式登場！各跨國團隊進行 8 分鐘全英文提案與評審問答。',
      afternoon: '評審團總講評、頒獎典禮與結訓證書頒發，記錄四地青年並肩成長的榮耀時刻。',
      evening: '盛大結業惜別晚宴（Gala Dinner）與跨國同儕深度感恩交流之夜。'
    },
    {
      day: 9,
      date: 'DAY 09｜7/25（日）',
      title: '跨文化領導力總結與滿載榮耀返台',
      img: './assets/images/retro-10.png',
      morning: '台灣代表隊結訓反思工作坊，規劃返台後「溫叨」社群分享與 40 小時公益回饋行動藍圖。',
      afternoon: '整理行囊前往吉隆坡國際機場，辦理登機手續。',
      evening: '平安飛抵台灣桃園國際機場，開啟延續社會影響力的下一段旅程。'
    }
  ];

  let activeDayIndex = 0;
  const dayPillsContainer = document.getElementById('day-pills');
  const dayBannerImg = document.getElementById('day-banner-img');
  const dayDateBadge = document.getElementById('day-date-badge');
  const dayThemeTitle = document.getElementById('day-theme-title');
  const dayMorning = document.getElementById('day-morning');
  const dayAfternoon = document.getElementById('day-afternoon');
  const dayEvening = document.getElementById('day-evening');
  const dayProgressText = document.getElementById('day-progress-text');
  const dayPrevBtn = document.getElementById('day-prev-btn');
  const dayNextBtn = document.getElementById('day-next-btn');

  function renderDaySelector() {
    if (!dayPillsContainer) return;
    dayPillsContainer.innerHTML = itineraryDays.map((d, idx) => {
      const isActive = idx === activeDayIndex;
      return `
        <button type="button" data-day-idx="${idx}"
                class="shrink-0 px-3.5 py-2 rounded-cta text-xs font-black transition-all ${
                  isActive
                    ? 'bg-brand-charcoal text-brand-amber shadow-sm'
                    : 'bg-white/80 hover:bg-white text-brand-charcoal'
                }">
          Day ${d.day}
        </button>
      `;
    }).join('');

    dayPillsContainer.querySelectorAll('button').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeDayIndex = parseInt(btn.getAttribute('data-day-idx'), 10);
        updateItineraryView();
      });
    });
  }

  function updateItineraryView() {
    const current = itineraryDays[activeDayIndex];
    if (!current || !dayBannerImg) return;
    dayBannerImg.src = current.img;
    dayDateBadge.textContent = current.date;
    dayThemeTitle.textContent = current.title;
    dayMorning.textContent = current.morning;
    dayAfternoon.textContent = current.afternoon;
    dayEvening.textContent = current.evening;
    dayProgressText.textContent = `第 ${current.day} / 9 天`;
    dayPrevBtn.disabled = activeDayIndex === 0;
    dayNextBtn.disabled = activeDayIndex === itineraryDays.length - 1;
    renderDaySelector();
  }

  if (dayPrevBtn && dayNextBtn) {
    dayPrevBtn.addEventListener('click', () => {
      if (activeDayIndex > 0) {
        activeDayIndex--;
        updateItineraryView();
      }
    });

    dayNextBtn.addEventListener('click', () => {
      if (activeDayIndex < itineraryDays.length - 1) {
        activeDayIndex++;
        updateItineraryView();
      }
    });
    updateItineraryView();
  }

  // 7. Interactive Selection Toolkit Tabs
  const toolkitTabs = document.querySelectorAll('.toolkit-tab');
  const toolkitPanels = document.querySelectorAll('.toolkit-panel');

  toolkitTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const targetId = tab.getAttribute('data-tab');
      toolkitTabs.forEach((t) => {
        t.classList.remove('active', 'border-brand-amber', 'bg-brand-surface', 'font-black', 'text-brand-charcoal');
        t.classList.add('border-transparent', 'font-bold', 'text-neutral-600');
        t.querySelector('span').classList.remove('text-brand-amberDark');
        t.querySelector('span').classList.add('text-neutral-400');
      });
      tab.classList.add('active', 'border-brand-amber', 'bg-brand-surface', 'font-black', 'text-brand-charcoal');
      tab.classList.remove('border-transparent', 'font-bold', 'text-neutral-600');
      tab.querySelector('span').classList.add('text-brand-amberDark');
      tab.querySelector('span').classList.remove('text-neutral-400');

      toolkitPanels.forEach((p) => {
        p.classList.toggle('hidden', p.id !== targetId);
      });
    });
  });

  // Tool 01: 30-second Eligibility Checklist
  const eligChecks = document.querySelectorAll('.elig-check');
  const eligCountBadge = document.getElementById('elig-count-badge');
  const eligStatusBox = document.getElementById('elig-status-box');
  const eligStatusTitle = document.getElementById('elig-status-title');
  const eligStatusDesc = document.getElementById('elig-status-desc');
  const eligCtaBtn = document.getElementById('elig-cta-btn');

  function updateEligibilityState() {
    if (!eligCountBadge) return;
    const checkedCount = Array.from(eligChecks).filter((c) => c.checked).length;
    eligCountBadge.textContent = `${checkedCount} / 4 項已確認`;

    if (checkedCount === 4) {
      eligStatusBox.classList.remove('border-brand-border', 'bg-brand-surface');
      eligStatusBox.classList.add('border-brand-amber', 'bg-brand-amber/15');
      eligCountBadge.classList.remove('bg-brand-charcoal', 'text-white');
      eligCountBadge.classList.add('bg-brand-amber', 'text-brand-charcoal');
      eligStatusTitle.textContent = '恭喜！您完全符合 2027 海外班報名資格';
      eligStatusDesc.textContent = '您已具備挑戰吉隆坡全英文實戰的完整資格，請立即填寫線上報名表並開始撰寫個人初審計畫書！';
      eligCtaBtn.classList.remove('bg-neutral-300', 'text-neutral-500', 'pointer-events-none');
      eligCtaBtn.classList.add('bg-brand-amber', 'hover:bg-brand-amberDark', 'text-brand-charcoal', 'shadow-md');
      eligCtaBtn.innerHTML = '<span>資格已解鎖！立即前往報名表</span>';
    } else {
      eligStatusBox.classList.add('border-brand-border', 'bg-brand-surface');
      eligStatusBox.classList.remove('border-brand-amber', 'bg-brand-amber/15');
      eligCountBadge.classList.add('bg-brand-charcoal', 'text-white');
      eligCountBadge.classList.remove('bg-brand-amber', 'text-brand-charcoal');
      eligStatusTitle.textContent = `尚差 ${4 - checkedCount} 項條件待確認`;
      eligStatusDesc.textContent = '完成四項資格自我檢核後，系統將為您解鎖專屬報名快速通道與計畫書準備指引。';
      eligCtaBtn.classList.add('bg-neutral-300', 'text-neutral-500', 'pointer-events-none');
      eligCtaBtn.classList.remove('bg-brand-amber', 'hover:bg-brand-amberDark', 'text-brand-charcoal', 'shadow-md');
      eligCtaBtn.innerHTML = '<span>尚有條件未勾選（請完成確認）</span>';
    }
  }

  eligChecks.forEach((chk) => chk.addEventListener('change', updateEligibilityState));

  // Tool 03: Live Proposal Filename Generator
  const applicantNameInput = document.getElementById('applicant-name');
  const submissionDateInput = document.getElementById('submission-date');
  const generatedFilenameEl = document.getElementById('generated-filename');

  function updateFilenamePreview() {
    if (!applicantNameInput || !submissionDateInput || !generatedFilenameEl) return;
    const name = (applicantNameInput.value || '姓名').trim();
    const date = (submissionDateInput.value || '日期').trim();
    generatedFilenameEl.textContent = `2027海外班計畫書_${name}_${date}`;
  }

  if (applicantNameInput && submissionDateInput) {
    applicantNameInput.addEventListener('input', updateFilenamePreview);
    submissionDateInput.addEventListener('input', updateFilenamePreview);

    document.getElementById('copy-filename-btn').addEventListener('click', () => {
      copyTextToClipboard(generatedFilenameEl.textContent, `已複製標準檔名：${generatedFilenameEl.textContent}`);
    });

    document.getElementById('copy-email-btn').addEventListener('click', () => {
      copyTextToClipboard('nxtfresh@saylingwen.org', '已複製官方收件信箱：nxtfresh@saylingwen.org');
    });
  }

  // Tool 04: 11 Wendao Giveback Tasks Library
  const wendaoTasks = [
    { id: 1, category: '計畫推廣', title: '校園巡迴說明會大使', desc: '返回母校舉辦 NXT Fresh 說明會，分享吉隆坡跨國實戰經驗並招募學弟妹。', hours: '8 小時' },
    { id: 2, category: '計畫推廣', title: '海外班徵選經驗線上 AMA 座談', desc: '主持線上問答分享會，拆解計畫書撰寫心法與全英文複審面試準備技巧。', hours: '6 小時' },
    { id: 3, category: '計畫推廣', title: '跨國實戰短影音與圖文專欄策製', desc: '製作吉隆坡 9 天學習精華 Reels 或深度專欄，擴大計畫數位能見度。', hours: '10 小時' },
    { id: 4, category: '社群策劃', title: '「溫叨」跨屆校友交流聚會策展人', desc: '規劃 2020–2027 歷屆學員主題沙龍，促進跨產業人脈連結與資源共享。', hours: '12 小時' },
    { id: 5, category: '社群策劃', title: '全英文商業個案共學讀書會', desc: '發起每月一次線上英文 Case Study 讀書會，延續跨文化溝通與商業拆解手感。', hours: '10 小時' },
    { id: 6, category: '社群策劃', title: 'LinkedIn 青年職涯影響力工作坊', desc: '協助溫叨夥伴優化英文履歷與 LinkedIn 個人品牌，串聯海外實習與職缺資訊。', hours: '8 小時' },
    { id: 7, category: '志願導師', title: '2027 台灣班專案輔導學長姐（Mentor）', desc: '陪伴新一屆台灣班學員進行 PBL 議題收斂，提供結構化回饋與簡報指導。', hours: '16 小時' },
    { id: 8, category: '志願導師', title: '台灣班複審面試模擬陪練團', desc: '為準備參與甄選的學弟妹提供一對一模擬面試與履歷健檢諮詢。', hours: '8 小時' },
    { id: 9, category: '志願導師', title: '偏鄉或青年公益黑客松志工教練', desc: '代表基金會擔任青年創新營隊引導員，將設計思考工具帶入公益教育現場。', hours: '12 小時' },
    { id: 10, category: '企業合作', title: '企業參訪紀實與產業洞察白皮書', desc: '彙整吉隆坡企業參訪觀察與台灣產業對照分析，產出可供校友參考之產業報告。', hours: '10 小時' },
    { id: 11, category: '企業合作', title: '校友企業與新創實習媒合橋樑', desc: '串聯任職企業或校友新創資源，促成溫叨社群與企業端之專題合作或實習機會。', hours: '10 小時' }
  ];

  let activeTaskCat = 'all';
  const selectedTaskIds = new Set([1, 7]);
  const tasksGrid = document.getElementById('tasks-grid');
  const selectedTasksCount = document.getElementById('selected-tasks-count');
  const selectedTasksPreview = document.getElementById('selected-tasks-preview');

  function updateTaskSelectionSummary() {
    if (!selectedTasksCount || !selectedTasksPreview) return;
    const chosen = wendaoTasks.filter((t) => selectedTaskIds.has(t.id));
    selectedTasksCount.textContent = chosen.length;
    if (chosen.length === 0) {
      selectedTasksPreview.textContent = '點擊上方任務卡片即可加入您的計畫書大綱清單。';
    } else {
      selectedTasksPreview.textContent = chosen.map((t) => `【${t.category}】${t.title}`).join('、');
    }
  }

  function renderTasksGrid() {
    if (!tasksGrid) return;
    const list = activeTaskCat === 'all'
      ? wendaoTasks
      : wendaoTasks.filter((t) => t.category === activeTaskCat);

    tasksGrid.innerHTML = list.map((task) => {
      const isSelected = selectedTaskIds.has(task.id);
      return `
        <button type="button" data-task-id="${task.id}"
                class="task-card text-left p-4 rounded-cta border-2 transition-all flex flex-col justify-between ${
                  isSelected
                    ? 'border-brand-amber bg-brand-amber/10'
                    : 'border-brand-border bg-brand-surface/40 hover:border-brand-charcoal'
                }">
          <div>
            <div class="flex items-center justify-between gap-2 mb-2">
              <span class="px-2 py-0.5 text-[11px] font-extrabold rounded-cta ${
                isSelected ? 'bg-brand-amber text-brand-charcoal' : 'bg-white border border-brand-border text-brand-charcoal'
              }">
                ${task.category}
              </span>
              <span class="text-xs font-bold text-neutral-500">預估 ${task.hours}</span>
            </div>
            <h4 class="text-sm font-black text-brand-charcoal mb-1">${task.title}</h4>
            <p class="text-xs text-neutral-600 leading-relaxed">${task.desc}</p>
          </div>
          <div class="mt-3 pt-2 border-t border-brand-border/60 flex items-center justify-between text-xs font-extrabold">
            <span class="${isSelected ? 'text-brand-amberDark' : 'text-neutral-400'}">
              ${isSelected ? '✓ 已加入提案大綱' : '+ 點擊加入清單'}
            </span>
          </div>
        </button>
      `;
    }).join('');

    tasksGrid.querySelectorAll('.task-card').forEach((card) => {
      card.addEventListener('click', () => {
        const id = parseInt(card.getAttribute('data-task-id'), 10);
        if (selectedTaskIds.has(id)) {
          selectedTaskIds.delete(id);
        } else {
          selectedTaskIds.add(id);
        }
        renderTasksGrid();
        updateTaskSelectionSummary();
      });
    });
  }

  document.querySelectorAll('.task-cat-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.task-cat-btn').forEach((b) => {
        b.classList.remove('active', 'bg-brand-charcoal', 'text-white');
        b.classList.add('bg-brand-surface', 'text-brand-charcoal', 'border', 'border-brand-border');
      });
      btn.classList.add('active', 'bg-brand-charcoal', 'text-white');
      btn.classList.remove('bg-brand-surface', 'border', 'border-brand-border');
      activeTaskCat = btn.getAttribute('data-task-cat');
      renderTasksGrid();
    });
  });

  const copyOutlineBtn = document.getElementById('copy-outline-btn');
  if (copyOutlineBtn) {
    copyOutlineBtn.addEventListener('click', () => {
      const chosen = wendaoTasks.filter((t) => selectedTaskIds.has(t.id));
      if (chosen.length === 0) {
        showToast('請先至少勾選 1 項回饋任務！');
        return;
      }
      const outlineText = [
        '【2027 NXT Fresh 海外班｜返台 40 小時「溫叨」公益回饋行動規劃】',
        ...chosen.map((t, i) => `${i + 1}. [${t.category}] ${t.title}（預估投入：${t.hours}）\n   - 執行構想：${t.desc}`),
        '※ 並承諾於結訓後完成 3 篇社群公開分享貼文與 1,000 字深度成果報告。'
      ].join('\n');
      copyTextToClipboard(outlineText, '已複製回饋提案大綱，可直接貼入您的初審計畫書！');
    });
  }

  renderTasksGrid();
  updateTaskSelectionSummary();

  // 8. 2025 Overseas Cohort Alumni Real Testimonials (Ordered by conversion pain points, 3 top + 2 bottom centered on desktop)
  const alumniTestimonials = [
    {
      name: '吳玟璇',
      cohort: '2025 馬來西亞海外班學員',
      tags: ['#英文口說突破', '#全英工作坊'],
      headline: '從不敢開口到自信表達，找回跨文化溝通的成就感',
      quote: '這不只是單純的跨國交流，更是一場自我突破、視野開拓與價值重塑的旅程。',
      summary: '平常生活很少有機會使用英文對話，但這趟旅程讓我鼓起勇氣與馬來西亞學員全英文交流。從一開始的緊張，到後來能順暢傳達觀點、看見對方點頭理解的那一刻，充滿極大成就感！透過三天全英工作坊的角色互換挑戰與企業參訪，我學會換位思考與跨文化協作，深刻體會溝通表達正是未來職場不可或缺的核心能力。',
      fullText: '平常生活很少有機會使用英文對話，但這趟旅程讓我鼓起勇氣與馬來西亞學員全英文交流。從一開始的緊張，到後來能順暢傳達觀點、看見對方點頭理解的那一刻，讓我獲得極大的自信與成就感。透過三天全英工作坊的角色互換挑戰與企業參訪，我不僅學會換位思考與跨文化協作，更深刻體會到溝通表達與自我認知是未來職場不可或缺的核心能力。',
      avatar: './assets/images/avatar-wu.png'
    },
    {
      name: '林柏丞',
      cohort: '2025 馬來西亞海外班學員',
      tags: ['#跳脫舒適圈', '#團隊協作與企業參訪'],
      headline: '跳脫舒適圈的一面鏡子，看見自我盲點與團隊協作真諦',
      quote: '唯有勇敢跳脫舒適圈，才有機會看見自己的潛能；每一天都像是一面鏡子，映照出未曾注意的盲點與可能性。',
      summary: '從抱著「試試看」的心態遞出申請書，到二審英文面試全力以赴，這趟旅程徹底改變了我對團隊合作的認知。在建高塔與承重橋的靜音挑戰中，我體會到單向指令容易產生挫折，唯有清晰的討論框架與雙向回饋才能發揮最大戰力。參訪雙威大學與 POS Malaysia 更讓我驚艷於「科技×永續×以人為本」的企業文化，為我的產學與顧問職涯注入滿滿養分。',
      fullText: '從一開始抱著「試試看」的心態遞出申請書，到二審英文面試全力以赴，這趟旅程徹底改變了我對團隊合作的認知。在建高塔與承重橋的靜音挑戰中，我體會到單向指令容易產生挫折，唯有清晰的討論框架與雙向回饋才能發揮最大戰力。參訪雙威大學與 POS Malaysia 更讓我驚艷於「科技×永續×以人為本」的企業文化，為我未來的產學與顧問職涯注入滿滿養分。',
      avatar: './assets/images/avatar-lin.png'
    },
    {
      name: '鄭雅竹',
      cohort: '2025 馬來西亞海外班學員',
      tags: ['#跨文化刺激', '#領導力與職涯視野'],
      headline: '見證多語環境與同齡人的衝勁，點燃不再安於現狀的決心',
      quote: '世界真的很大，每個人都在自己的專業領域閃閃發光；這趟旅程讓我意識到，我也該勇敢走出自己的道路。',
      summary: '馬來西亞學員在課堂上勇於提問、不怕犯錯的主動性，以及流利切換多國語言的國際視野，帶給我極大震撼，也讓我反思過去是否過得太安逸。在領導力挑戰中臨時擔任 Leader 的衝擊，讓我明白優秀的管理者除了執行力，更需要換位思考與臨場應變。回台後，我不再退縮在沉默裡，而是更堅定地強化英文與管理思維，朝更具挑戰的職涯目標前進。',
      fullText: '馬來西亞學員在課堂上勇於提問、不怕犯錯的主動性，以及流利切換多國語言的國際視野，帶給我極大震撼，也讓我反思過去是否過得太安逸。在領導力挑戰中臨時擔任 Leader 的衝擊，讓我明白想成為優秀的管理者，除了執行力，更需要換位思考與臨場應變。回台後，我不再退縮在沉默裡，而是更堅定地強化英文與管理思維，朝更具挑戰的職涯目標前進。',
      avatar: './assets/images/avatar-zheng.png'
    },
    {
      name: '沈于暄',
      cohort: '2025 馬來西亞海外班學員',
      tags: ['#做中學勇氣', '#創新與教育啟發'],
      headline: '跨越八年的緣分延續，將世界與做中學的勇氣帶回教室',
      quote: '特別喜歡與馬來西亞青年互動的機會，憑藉大家所能表達自我的方式，超越了語言，更多的是願意敞開心胸接納彼此的熱情。',
      summary: '2017 年我曾因見習踏上創辦人溫世仁先生設立的檳吉臺校，八年後有幸再次跟著基金會飛往吉隆坡，這份緣分讓我倍感感恩。在工作坊裡，我們一起經歷建塔與橋梁的試錯，甚至在團隊討論中提出「慶賀失敗」的勇氣，這一切都仰賴跨文化夥伴營造的支持氛圍。身為教育工作者，這趟做中學的旅程開拓了我對未來教室與創業生態的想像，我也期許將這份世界風景帶進教室。',
      fullText: '2017 年我曾因見習踏上創辦人溫世仁先生設立的檳吉臺校，八年後有幸再次跟著基金會飛往吉隆坡，這份緣分讓我倍感感恩。在工作坊裡，我們一起經歷建塔與橋梁的試錯，甚至在團隊討論中提出「慶賀失敗」的勇氣，這一切都仰賴跨文化夥伴營造的支持氛圍。身為教育工作者，這趟做中學的旅程開拓了我對未來教室與創業生態的想像，我也期許自己將這份課本以外的世界風景帶進教室，傳遞給更多學生。',
      avatar: './assets/images/avatar-shen.png'
    },
    {
      name: '蔡佩璇',
      cohort: '2025 馬來西亞海外班學員',
      tags: ['#文化探索', '#企業實地觀察'],
      headline: '從企業參訪到文化探索，最難忘的夏日跨國學習回憶',
      quote: '從企業參訪的安排、文化體驗所留在心中的感受，還有在地美食與夥伴陪伴，成為我這個夏天最好的回憶。',
      summary: '這次有幸入選馬來西亞組，跟著團隊走進 Aquaria KLCC、皇家雪蘭莪錫蠟館、黑風洞與鬼仔巷，並深入參訪 eLearningMinds 與雙威大學。在密集的團體工作坊與小組互動中，我們不僅紀錄下許多跨國交流的珍貴瞬間，也在文化體驗與企業實地觀察中收穫滿滿，是一段充實又令人難忘的跨國職場培訓之旅。',
      fullText: '這次有幸入選馬來西亞組，跟著團隊走進 Aquaria KLCC、皇家雪蘭莪錫蠟館、黑風洞與鬼仔巷，並深入參訪 eLearningMinds 與雙威大學。在密集的團體工作坊與小組互動中，我們不僅紀錄下許多跨國交流的珍貴瞬間，也在文化體驗與企業實地觀察中收穫滿滿，是一段充實又令人難忘的跨國職場培訓之旅。',
      avatar: './assets/images/avatar-cai.png'
    }
  ];

  const testimonialsGrid = document.getElementById('alumni-testimonials-grid');
  const expandedTestimonials = {};

  function renderAlumniTestimonials() {
    if (!testimonialsGrid) return;
    testimonialsGrid.innerHTML = alumniTestimonials.map((item, idx) => {
      const hasMore = item.fullText.length > item.summary.length;
      const tagsHtml = item.tags.map(tag => `
        <span class="px-2.5 py-0.5 text-[11px] font-extrabold bg-brand-surface text-brand-charcoal border border-brand-border rounded-cta">
          ${tag}
        </span>
      `).join('');

      return `
        <article class="swiss-card snap-center shrink-0 w-[85vw] sm:w-[380px] lg:w-[calc(33.333%-1rem)] p-6 sm:p-7 rounded-cta flex flex-col justify-between">
          <div>
            <!-- Tags -->
            <div class="flex flex-wrap gap-1.5 mb-3.5">
              ${tagsHtml}
            </div>

            <!-- Headline -->
            <h3 class="text-lg font-black text-brand-charcoal leading-snug mb-3.5">
              ${item.headline}
            </h3>

            <!-- Pull Quote -->
            <blockquote class="border-l-4 border-brand-amber bg-brand-surface px-3.5 py-2.5 text-xs sm:text-sm font-bold text-brand-charcoal leading-relaxed mb-4 rounded-r-cta">
              「${item.quote}」
            </blockquote>

            <!-- Body Text -->
            <p id="alumni-text-${idx}" class="text-sm text-neutral-600 leading-relaxed mb-3">
              ${item.summary}
            </p>

            ${hasMore ? `
              <button type="button" data-alumni-toggle="${idx}"
                      class="inline-flex items-center gap-1 text-xs font-extrabold text-brand-amberDark hover:text-brand-charcoal transition-colors mb-4">
                <span id="alumni-btn-label-${idx}">閱讀完整心得</span>
                <svg id="alumni-btn-icon-${idx}" class="w-3.5 h-3.5 transition-transform duration-200" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            ` : '<div class="mb-3"></div>'}
          </div>

          <!-- Author Info Footer -->
          <div class="flex items-center gap-3.5 pt-4 border-t border-brand-border mt-auto">
            <img src="${item.avatar}" alt="${item.name}" class="w-11 h-11 rounded-full object-cover border border-brand-border shrink-0" />
            <div>
              <div class="text-sm font-black text-brand-charcoal">${item.name}</div>
              <div class="text-xs text-neutral-500 mt-0.5">${item.cohort}</div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    testimonialsGrid.querySelectorAll('[data-alumni-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = parseInt(btn.getAttribute('data-alumni-toggle'), 10);
        const textEl = document.getElementById(`alumni-text-${idx}`);
        const labelEl = document.getElementById(`alumni-btn-label-${idx}`);
        const iconEl = document.getElementById(`alumni-btn-icon-${idx}`);
        const isExpanded = !!expandedTestimonials[idx];

        if (!isExpanded) {
          textEl.textContent = alumniTestimonials[idx].fullText;
          labelEl.textContent = '收合心得';
          iconEl.style.transform = 'rotate(180deg)';
          expandedTestimonials[idx] = true;
        } else {
          textEl.textContent = alumniTestimonials[idx].summary;
          labelEl.textContent = '閱讀完整心得';
          iconEl.style.transform = 'rotate(0deg)';
          expandedTestimonials[idx] = false;
        }
      });
    });
  }

  renderAlumniTestimonials();

  // 9. FAQ Accordion
  document.querySelectorAll('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const item = trigger.closest('.faq-item');
      const icon = trigger.querySelector('.faq-icon');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        const otherIcon = other.querySelector('.faq-icon');
        otherIcon.classList.remove('rotate-45', 'bg-brand-amber');
        otherIcon.classList.add('bg-brand-surface');
      });

      if (!isOpen) {
        item.classList.add('open');
        icon.classList.add('rotate-45', 'bg-brand-amber');
        icon.classList.remove('bg-brand-surface');
      }
    });
  });
})();
