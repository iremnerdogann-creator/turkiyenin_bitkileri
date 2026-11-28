// Anadolu Florası — Etkileşimli Uygulama Mantığı (26 Tür, Sesli Rehber, Takvim, Rozetler & Eşleştirme Oyunu)

(function () {
  const STORAGE_KEY = 'anadolu_florasi_learned_v2';
  const FAV_STORAGE_KEY = 'anadolu_florasi_favs_v1';
  const BADGE_STORAGE_KEY = 'anadolu_florasi_badges_v1';

  const state = {
    activeView: 'explore',
    searchQuery: '',
    selectedCategory: 'all',
    selectedRegion: 'all',
    selectedSeason: 'all',
    selectedMonth: null, // 1..12 or null
    favoritesOnly: false,
    learnedIds: loadSet(STORAGE_KEY, 'anadolu_florasi_learned_v1'),
    favoriteIds: loadSet(FAV_STORAGE_KEY),
    unlockedBadgeIds: loadSet(BADGE_STORAGE_KEY),
    currentModalPlantId: null,
    isSpeaking: false,
    // Map view state
    mapActiveRegion: 'all',
    mapSelectedPlantId: 'eber-sarisi',
    // Compare view state
    compareA: 'ters-lale',
    compareB: 'eber-sarisi',
    // Learn subview state
    learnMode: 'quiz',
    quiz: null,
    // Memory match game state
    memory: null,
    // Flashcard state
    fcOrder: PLANTS.map((p) => p.id),
    fcIndex: 0,
    fcFlipped: false
  };

  // Pick a deterministic "Plant of the Day" based on calendar day
  const featuredPlantOfDay = PLANTS[new Date().getDate() % PLANTS.length];

  function loadSet(key, fallbackKey) {
    try {
      const raw = localStorage.getItem(key) || (fallbackKey ? localStorage.getItem(fallbackKey) : null);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? new Set(parsed) : new Set();
    } catch {
      return new Set();
    }
  }

  function saveSet(key, set) {
    try {
      localStorage.setItem(key, JSON.stringify([...set]));
    } catch {
      // ignore storage errors
    }
  }

  function trLower(str) {
    return (str || '').toLocaleLowerCase('tr-TR');
  }

  function getPlantById(id) {
    return PLANTS.find((p) => p.id === id) || PLANTS[0];
  }

  function showToast(message) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      toast.style.transition = '0.25s ease';
      setTimeout(() => toast.remove(), 260);
    }, 3000);
  }

  // =========================================================
  // WEB SPEECH API TURKISH VOICE NARRATION
  // =========================================================
  function stopSpeech() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    state.isSpeaking = false;
    const btn = document.getElementById('btnModalVoice');
    if (btn) {
      btn.classList.remove('speaking');
      btn.innerHTML = '🔊 Sesli Dinle';
    }
  }

  function speakPlant(plant) {
    if (!('speechSynthesis' in window)) {
      showToast('Tarayıcın sesli anlatımı desteklemiyor.');
      return;
    }
    if (state.isSpeaking) {
      stopSpeech();
      return;
    }
    stopSpeech();
    const text = `${plant.name}. Bilimsel adı ${plant.latinName}. ${plant.summary} Doğada nasıl tanırsın? ${plant.identification[0].detail} Biliyor muydun? ${plant.funFact}`;
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'tr-TR';
    utter.rate = 0.98;
    utter.onstart = () => {
      state.isSpeaking = true;
      const btn = document.getElementById('btnModalVoice');
      if (btn) {
        btn.classList.add('speaking');
        btn.innerHTML = '⏹️ Durdur';
      }
    };
    utter.onend = () => stopSpeech();
    utter.onerror = () => stopSpeech();
    window.speechSynthesis.speak(utter);
  }

  // =========================================================
  // PROGRESS, FAVORITES & BOTANIST PASSPORT BADGES
  // =========================================================
  function updateProgressUI() {
    const learnedCount = state.learnedIds.size;
    const total = PLANTS.length;
    const pct = Math.round((learnedCount / total) * 100);

    document.getElementById('progressCount').textContent = `${learnedCount} / ${total}`;
    document.getElementById('progressBarFill').style.width = `${pct}%`;
    document.getElementById('favCountNum').textContent = state.favoriteIds.size;

    let rank = '🌱 Meraklı Kaşif';
    if (learnedCount >= total) {
      rank = '🏆 Anadolu Flora Ustası';
    } else if (learnedCount >= 18) {
      rank = '🌺 Flora Uzmanı';
    } else if (learnedCount >= 11) {
      rank = '🌿 Anadolu Botanikçisi';
    } else if (learnedCount >= 5) {
      rank = '🔍 Doğa Gözlemcisi';
    }
    document.getElementById('botanistRank').textContent = rank;

    // Check newly unlocked badges
    BOTANIST_BADGES.forEach((b) => {
      if (b.check(state.learnedIds) && !state.unlockedBadgeIds.has(b.id)) {
        state.unlockedBadgeIds.add(b.id);
        saveSet(BADGE_STORAGE_KEY, state.unlockedBadgeIds);
        showToast(`🏅 Yeni Rozet Kazandın: ${b.icon} ${b.title}!`);
      }
    });
  }

  function toggleLearned(plantId) {
    const plant = getPlantById(plantId);
    if (state.learnedIds.has(plantId)) {
      state.learnedIds.delete(plantId);
      showToast(`"${plant.name}" öğrenilenlerden çıkarıldı.`);
    } else {
      state.learnedIds.add(plantId);
      if (state.learnedIds.size === PLANTS.length) {
        showToast(`🏆 İnanılmaz! Tüm ${PLANTS.length} Türkiye bitkisini öğrendin — Anadolu Flora Ustası oldun!`);
      } else {
        showToast(`✅ Harika! "${plant.name}" öğrenildi (${state.learnedIds.size}/${PLANTS.length})`);
      }
    }
    saveSet(STORAGE_KEY, state.learnedIds);
    updateProgressUI();
    renderSpeciesRibbon();
    renderPlantGrid();
    if (state.currentModalPlantId === plantId) {
      renderModalContent(plant);
    }
    if (state.activeView === 'map') {
      renderMapSidePanel(getPlantById(state.mapSelectedPlantId));
    }
  }

  function toggleFavorite(plantId, e) {
    if (e) e.stopPropagation();
    const plant = getPlantById(plantId);
    if (state.favoriteIds.has(plantId)) {
      state.favoriteIds.delete(plantId);
      showToast(`🤍 "${plant.name}" favorilerden çıkarıldı.`);
    } else {
      state.favoriteIds.add(plantId);
      showToast(`❤️ "${plant.name}" favori herbaryumuna eklendi!`);
    }
    saveSet(FAV_STORAGE_KEY, state.favoriteIds);
    updateProgressUI();
    renderPlantGrid();
    if (state.currentModalPlantId === plantId) {
      renderModalContent(plant);
    }
  }

  function openBadgesModal() {
    const modal = document.getElementById('badgesModal');
    const unlockedCount = BOTANIST_BADGES.filter((b) => b.check(state.learnedIds)).length;

    const badgesHtml = BOTANIST_BADGES.map((b) => {
      const unlocked = b.check(state.learnedIds);
      return `
        <div class="badge-card ${unlocked ? 'unlocked' : 'locked'}">
          <div class="badge-medal" style="background:${b.gradient}">${b.icon}</div>
          <div>
            <h4>${b.title} ${unlocked ? '✅' : '🔒'}</h4>
            <p>${b.desc}</p>
          </div>
        </div>`;
    }).join('');

    document.getElementById('badgesModalBody').innerHTML = `
      <div class="badges-hero">
        <h2 id="badgesModalTitle">🏆 Anadolu Botanikçi Pasaportun</h2>
        <p>
          Öğrenilen Tür: <strong>${state.learnedIds.size} / ${PLANTS.length}</strong> &nbsp;·&nbsp;
          Favori Türler: <strong>${state.favoriteIds.size}</strong> &nbsp;·&nbsp;
          Kazanılan Rozet: <strong>${unlockedCount} / ${BOTANIST_BADGES.length}</strong>
        </p>
      </div>
      <div class="badges-grid">${badgesHtml}</div>
    `;
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeBadgesModal() {
    document.getElementById('badgesModal').classList.add('hidden');
    document.body.style.overflow = '';
  }

  // =========================================================
  // NAVIGATION
  // =========================================================
  function switchView(viewName, subLearnMode) {
    stopSpeech();
    state.activeView = viewName;
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    document.querySelectorAll('.view-section').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });

    if (viewName === 'map') {
      renderMapView();
    } else if (viewName === 'compare') {
      renderCompareView();
    } else if (viewName === 'quiz') {
      if (subLearnMode) switchLearnSubMode(subLearnMode);
      if (!state.quiz) initQuiz();
      if (!state.memory) initMemoryGame();
      renderFlashcard();
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function switchLearnSubMode(mode) {
    state.learnMode = mode;
    document.querySelectorAll('.sub-tab').forEach((t) => {
      t.classList.toggle('active', t.dataset.learnMode === mode);
    });
    ['quiz', 'memory', 'flashcards'].forEach((m) => {
      document.getElementById(`learn-${m}`).classList.toggle('active', m === mode);
    });
    if (mode === 'memory' && !state.memory) initMemoryGame();
    if (mode === 'flashcards') renderFlashcard();
  }

  // =========================================================
  // COLORFUL SPECIES VISUAL RIBBON & 12-MONTH BLOOM WHEEL
  // =========================================================
  function renderSpeciesRibbon() {
    const track = document.getElementById('speciesRibbonTrack');
    track.innerHTML = PLANTS.map((plant) => {
      const learned = state.learnedIds.has(plant.id);
      const isFeatured = plant.id === featuredPlantOfDay.id;
      const shortName = plant.name
        .replace('Anadolu ', '')
        .replace('Karadeniz ', '')
        .replace('Safranbolu ', '')
        .replace('Isparta ', '')
        .replace('Gaziantep ', '')
        .replace('İzmir / ', '')
        .replace(' (Hambeles)', '');
      return `
        <button class="ribbon-avatar-btn"
                data-ribbon-id="${plant.id}"
                title="${isFeatured ? '⭐ Günün Öne Çıkan Türü: ' : ''}${plant.name} (${plant.provinces[0]})"
                style="--rb-gradient:${plant.theme.gradient}; --rb-soft:${plant.theme.softBg}">
          <span class="ribbon-avatar-ring">
            <img src="${plant.image}" alt="${plant.name}" loading="lazy" />
            ${isFeatured ? '<span class="ribbon-star" title="Günün Türü">★</span>' : ''}
            ${learned ? '<span class="ribbon-check">✓</span>' : ''}
          </span>
          <span class="ribbon-name">${shortName}</span>
        </button>
      `;
    }).join('');

    track.querySelectorAll('.ribbon-avatar-btn').forEach((btn) => {
      btn.addEventListener('click', () => openPlantModal(btn.dataset.ribbonId));
    });
  }

  function getMonthSeasonTheme(monthNum) {
    if ([12, 1, 2].includes(monthNum)) return { color: '#0284C7', soft: '#F0F9FF', border: '#BAE6FD', icon: '❄️' };
    if ([3, 4, 5].includes(monthNum)) return { color: '#10B981', soft: '#ECFDF5', border: '#A7F3D0', icon: '🌸' };
    if ([6, 7, 8].includes(monthNum)) return { color: '#D97706', soft: '#FFFBEB', border: '#FDE68A', icon: '☀️' };
    return { color: '#C2410C', soft: '#FFF7ED', border: '#FED7AA', icon: '🍂' };
  }

  function renderBloomWheel() {
    const grid = document.getElementById('bloomWheelGrid');
    const clearBtn = document.getElementById('clearMonthBtn');
    const sub = document.getElementById('bloomMonthSubtitle');

    clearBtn.classList.toggle('hidden', state.selectedMonth === null);
    if (state.selectedMonth) {
      const mCount = PLANTS.filter((p) => p.bloomMonths.includes(state.selectedMonth)).length;
      sub.textContent = `${MONTHS[state.selectedMonth - 1]} ayında çiçek açan ${mCount} Anadolu türü filtreleniyor!`;
    } else {
      sub.textContent = 'Bir aya tıkla, o ayda Anadolu doğasında hangi bitkilerin çiçek açtığını gör!';
    }

    grid.innerHTML = MONTHS.map((label, idx) => {
      const mNum = idx + 1;
      const count = PLANTS.filter((p) => p.bloomMonths.includes(mNum)).length;
      const st = getMonthSeasonTheme(mNum);
      const active = state.selectedMonth === mNum;
      return `
        <button class="bloom-month-btn ${active ? 'active' : ''}"
                data-month="${mNum}"
                style="--bm-color:${st.color}; --bm-soft:${st.soft}; --bm-border:${st.border}">
          <span class="bm-name">${st.icon} ${label}</span>
          <span class="bm-count">${count} tür</span>
        </button>
      `;
    }).join('');

    grid.querySelectorAll('.bloom-month-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = Number(btn.dataset.month);
        state.selectedMonth = state.selectedMonth === m ? null : m;
        renderBloomWheel();
        renderPlantGrid();
      });
    });
  }

  // =========================================================
  // EXPLORER VIEW & FILTERS
  // =========================================================
  function renderFilterChips() {
    const catWrap = document.getElementById('categoryFilters');
    catWrap.innerHTML = Object.values(CATEGORIES)
      .map(
        (cat) => `
        <button class="chip-btn ${state.selectedCategory === cat.id ? 'active' : ''}"
                data-cat="${cat.id}"
                style="--chip-color: ${cat.color}">
          <span>${cat.icon}</span> ${cat.label}
        </button>`
      )
      .join('');

    const regWrap = document.getElementById('regionFilters');
    const regions = [
      { id: 'all', label: 'Tüm Bölgeler', color: '#334155', icon: '🗺️' },
      { id: 'akdeniz', label: 'Akdeniz Florası', color: PHYTO_REGIONS.akdeniz.color, icon: '☀️' },
      { id: 'avrupa-sibirya', label: 'Avrupa-Sibirya', color: PHYTO_REGIONS['avrupa-sibirya'].color, icon: '🌧️' },
      { id: 'iran-turan', label: 'İran-Turan', color: PHYTO_REGIONS['iran-turan'].color, icon: '⛰️' }
    ];
    regWrap.innerHTML = regions
      .map(
        (r) => `
        <button class="chip-btn ${state.selectedRegion === r.id ? 'active' : ''}"
                data-region="${r.id}"
                style="--chip-color: ${r.color}">
          <span>${r.icon}</span> ${r.label}
        </button>`
      )
      .join('');

    catWrap.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedCategory = btn.dataset.cat;
        renderFilterChips();
        renderPlantGrid();
      });
    });

    regWrap.querySelectorAll('.chip-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.selectedRegion = btn.dataset.region;
        renderFilterChips();
        renderPlantGrid();
      });
    });
  }

  function matchesSeason(plant, season) {
    if (season === 'all') return true;
    const seasonMap = {
      winter: [12, 1, 2],
      spring: [3, 4, 5],
      summer: [6, 7, 8],
      autumn: [9, 10, 11]
    };
    const months = seasonMap[season] || [];
    return plant.bloomMonths.some((m) => months.includes(m));
  }

  function getFilteredPlants() {
    const q = trLower(state.searchQuery.trim());
    return PLANTS.filter((p) => {
      if (state.favoritesOnly && !state.favoriteIds.has(p.id)) return false;
      if (state.selectedMonth !== null && !p.bloomMonths.includes(state.selectedMonth)) return false;
      if (state.selectedCategory !== 'all' && !p.categories.includes(state.selectedCategory)) {
        return false;
      }
      if (state.selectedRegion !== 'all' && p.phytoRegion !== state.selectedRegion) {
        return false;
      }
      if (!matchesSeason(p, state.selectedSeason)) {
        return false;
      }
      if (q) {
        const haystack = trLower(
          [
            p.name,
            p.latinName,
            p.family,
            p.geoRegion,
            p.provinces.join(' '),
            p.localNames.join(' '),
            p.summary,
            p.habitat
          ].join(' ')
        );
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function formatBloomRange(months) {
    if (!months.length) return '-';
    if (months.length === 1) return MONTHS[months[0] - 1];
    const contiguous = months.every((m, idx) => idx === 0 || m === months[idx - 1] + 1);
    if (!contiguous) {
      return months.map((m) => MONTHS[m - 1]).join(', ');
    }
    return `${MONTHS[months[0] - 1]}–${MONTHS[months[months.length - 1] - 1]}`;
  }

  function renderPlantGrid() {
    const filtered = getFilteredPlants();
    const grid = document.getElementById('plantGrid');
    const emptyState = document.getElementById('emptyState');
    const countText = document.getElementById('resultsCountText');
    const resetBtn = document.getElementById('resetFiltersBtn');
    const favBtn = document.getElementById('favFilterBtn');

    favBtn.classList.toggle('active', state.favoritesOnly);

    const hasActiveFilters =
      state.searchQuery.trim() !== '' ||
      state.selectedCategory !== 'all' ||
      state.selectedRegion !== 'all' ||
      state.selectedSeason !== 'all' ||
      state.selectedMonth !== null ||
      state.favoritesOnly;

    resetBtn.classList.toggle('hidden', !hasActiveFilters);
    countText.textContent = `${filtered.length} bitki türü gösteriliyor (toplam ${PLANTS.length})`;

    if (filtered.length === 0) {
      grid.innerHTML = '';
      emptyState.classList.remove('hidden');
      return;
    }

    emptyState.classList.add('hidden');
    grid.innerHTML = filtered
      .map((plant) => {
        const region = PHYTO_REGIONS[plant.phytoRegion];
        const isLearned = state.learnedIds.has(plant.id);
        const isFav = state.favoriteIds.has(plant.id);
        const isFeatured = plant.id === featuredPlantOfDay.id;
        const swatchesHtml = plant.theme.swatches
          .map(
            (s) =>
              `<span class="swatch-dot" style="background:${s.hex}" title="${s.name}"></span>`
          )
          .join('');

        return `
          <article class="plant-card"
                   data-id="${plant.id}"
                   tabindex="0"
                   role="button"
                   aria-label="${plant.name} detaylarını aç"
                   style="
                     --plant-primary: ${plant.theme.primary};
                     --plant-secondary: ${plant.theme.secondary};
                     --plant-soft: ${plant.theme.softBg};
                     --plant-border: ${plant.theme.border};
                     --plant-gradient: ${plant.theme.gradient};
                   ">
            <div class="card-accent-bar"></div>
            <div class="card-media">
              <img src="${plant.image}" alt="${plant.name} (${plant.latinName}) botanik görseli" loading="lazy" />
              <div class="card-badges-top">
                <span class="badge-pill badge-region" style="--badge-color:${region.color}">
                  ${region.shortName}
                </span>
                ${
                  isFeatured
                    ? '<span class="badge-pill badge-endemic">⭐ Günün Türü</span>'
                    : plant.endemic
                    ? '<span class="badge-pill badge-endemic">✨ Endemik</span>'
                    : `<span class="badge-pill badge-region" style="--badge-color:${plant.conservation.color}">${plant.conservation.code}</span>`
                }
              </div>
              <button class="card-fav-btn ${isFav ? 'is-fav' : ''}" data-fav-id="${plant.id}" aria-label="Favorilere ekle/çıkar" title="${isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}">
                ${isFav ? '❤️' : '🤍'}
              </button>
              ${isLearned ? '<span class="badge-learned">✓ Öğrenildi</span>' : ''}
            </div>

            <div class="card-body">
              <div class="card-title-row">
                <h3 class="card-title">${plant.name}</h3>
              </div>
              <div class="card-latin">${plant.latinName}</div>

              <div class="swatch-mini-strip" aria-label="Doğal renk paleti">
                ${swatchesHtml}
                <span class="swatch-caption">Doğal Renk Paleti</span>
              </div>

              <div class="card-meta-tags">
                <span class="meta-mini">📍 ${plant.provinces[0]}</span>
                <span class="meta-mini">📅 ${formatBloomRange(plant.bloomMonths)}</span>
                <span class="meta-mini">⛰️ ${plant.stats.altitudeMin}–${plant.stats.altitudeMax} m</span>
              </div>

              <p class="card-excerpt">${plant.summary}</p>

              <div class="card-footer-cta">
                <span class="card-family">${plant.family.split(' ')[0]}</span>
                <span class="card-open-pill" style="background:${plant.theme.gradient}">İncele & Öğren →</span>
              </div>
            </div>
          </article>
        `;
      })
      .join('');

    grid.querySelectorAll('.plant-card').forEach((card) => {
      const open = () => openPlantModal(card.dataset.id);
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    grid.querySelectorAll('.card-fav-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => toggleFavorite(btn.dataset.favId, e));
    });
  }

  function resetAllFilters() {
    state.searchQuery = '';
    state.selectedCategory = 'all';
    state.selectedRegion = 'all';
    state.selectedSeason = 'all';
    state.selectedMonth = null;
    state.favoritesOnly = false;
    document.getElementById('searchInput').value = '';
    document.getElementById('clearSearchBtn').classList.add('hidden');
    document.getElementById('seasonFilter').value = 'all';
    renderBloomWheel();
    renderFilterChips();
    renderPlantGrid();
  }

  // =========================================================
  // DYNAMIC SPECIES-THEMED DETAIL MODAL (+ VOICE NARRATION)
  // =========================================================
  function openPlantModal(plantId) {
    stopSpeech();
    const plant = getPlantById(plantId);
    state.currentModalPlantId = plant.id;
    const modal = document.getElementById('plantModal');
    renderModalContent(plant);
    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closePlantModal() {
    stopSpeech();
    document.getElementById('plantModal').classList.add('hidden');
    document.body.style.overflow = '';
    state.currentModalPlantId = null;
  }

  function stepModalPlant(delta) {
    if (!state.currentModalPlantId) return;
    const idx = PLANTS.findIndex((p) => p.id === state.currentModalPlantId);
    const nextIdx = (idx + delta + PLANTS.length) % PLANTS.length;
    openPlantModal(PLANTS[nextIdx].id);
  }

  function renderModalContent(plant) {
    const panel = document.getElementById('modalPanel');
    panel.style.setProperty('--panel-primary', plant.theme.primary);
    panel.style.setProperty('--panel-secondary', plant.theme.secondary);
    panel.style.setProperty('--panel-soft', plant.theme.softBg);
    panel.style.setProperty('--panel-border', plant.theme.border);
    panel.style.setProperty('--panel-badge-text', plant.theme.badgeText);
    panel.style.setProperty('--panel-gradient', plant.theme.gradient);

    const region = PHYTO_REGIONS[plant.phytoRegion];
    const isLearned = state.learnedIds.has(plant.id);
    const isFav = state.favoriteIds.has(plant.id);

    const calendarHtml = MONTHS.map((m, idx) => {
      const active = plant.bloomMonths.includes(idx + 1);
      return `<div class="month-cell ${active ? 'blooming' : ''}" title="${m}: ${active ? 'Çiçeklenme dönemi' : 'Dinlenme / büyüme'}">${m}</div>`;
    }).join('');

    const swatchesHtml = plant.theme.swatches
      .map(
        (s) => `
        <div class="swatch-item">
          <span class="swatch-chip" style="background:${s.hex}"></span>
          <span>${s.name}</span>
        </div>`
      )
      .join('');

    const cluesHtml = plant.identification
      .map(
        (c) => `
        <div class="id-clue-card">
          <div class="id-clue-head"><span>${c.icon}</span> ${c.part}</div>
          <p>${c.detail}</p>
        </div>`
      )
      .join('');

    document.getElementById('modalBody').innerHTML = `
      <div class="detail-banner-bar"></div>
      <div class="detail-layout">
        <div class="detail-visual-col">
          <div class="detail-artwork-frame">
            <img src="${plant.image}" alt="${plant.name} botanik illüstrasyonu" />
          </div>

          <div class="palette-box">
            <h4>🎨 Bitkinin Doğal Renk DNA’sı</h4>
            <div class="swatch-grid">${swatchesHtml}</div>
          </div>

          <div class="calendar-box">
            <h4>📅 12 Aylık Çiçeklenme Takvimi</h4>
            <div class="bloom-months-grid">${calendarHtml}</div>
          </div>

          <div class="conservation-box">
            <h4>🛡️ Koruma Durumu</h4>
            <div class="conservation-badge-row">
              <span class="iucn-code" style="background:${plant.conservation.color}">${plant.conservation.code}</span>
              <strong style="font-size:0.84rem">${plant.conservation.label}</strong>
            </div>
            <p>${plant.conservation.note}</p>
          </div>
        </div>

        <div class="detail-info-col">
          <div class="detail-header">
            <div class="detail-tags">
              <span class="detail-tag" style="background:${region.softBg}; color:${region.color}; border:1px solid ${region.border}">
                🗺️ ${region.name}
              </span>
              <span class="detail-tag" style="background:${plant.theme.softBg}; color:${plant.theme.badgeText}; border:1px solid ${plant.theme.border}">
                ${plant.endemic ? '✨ Türkiye Endemiği' : '🌿 Doğal Anadolu Türü'}
              </span>
            </div>
            <h2 id="modalPlantName">${plant.name}</h2>
            <div class="detail-latin-line">${plant.latinName} · ${plant.family}</div>
            <div class="local-names">
              <strong>Yöresel Adları:</strong> ${plant.localNames.join(', ')} &nbsp;|&nbsp;
              <strong>Başlıca İller:</strong> ${plant.provinces.join(', ')}
            </div>
          </div>

          <div class="detail-stats-row">
            <div class="stat-tile">
              <span class="st-k">⛰️ Rakım</span>
              <span class="st-v">${plant.stats.altitudeMin}–${plant.stats.altitudeMax} m</span>
            </div>
            <div class="stat-tile">
              <span class="st-k">📏 Boy</span>
              <span class="st-v">${plant.stats.heightText}</span>
            </div>
            <div class="stat-tile">
              <span class="st-k">⏳ Yaşam Süresi</span>
              <span class="st-v">${plant.stats.lifespan}</span>
            </div>
            <div class="stat-tile">
              <span class="st-k">☀️ Işık / Su</span>
              <span class="st-v">${plant.stats.sunlight}</span>
            </div>
          </div>

          <div>
            <h3 class="detail-section-title">📖 Tür Hakkında & Yaşam Alanı</h3>
            <p class="detail-summary">${plant.summary}</p>
            <p class="detail-summary" style="margin-top:8px; color:var(--ink-secondary); font-size:0.86rem;">
              <strong>Yaşam Alanı:</strong> ${plant.habitat}
            </p>
          </div>

          <div>
            <h3 class="detail-section-title">🔍 Doğada Nasıl Tanırsın? (Saha İpuçları)</h3>
            <div class="id-clues-grid">${cluesHtml}</div>
          </div>

          <div class="eco-grid">
            <div class="eco-card">
              <h5>🌍 Ekolojik Önemi</h5>
              <p>${plant.ecologyAndUses.ecology}</p>
            </div>
            <div class="eco-card">
              <h5>🏺 Kültür & Kullanım</h5>
              <p>${plant.ecologyAndUses.humanUse}</p>
            </div>
          </div>

          <div class="fun-fact-box">
            <div class="fun-fact-icon">💡</div>
            <div>
              <strong>Biliyor muydun?</strong>
              <p>${plant.funFact}</p>
            </div>
          </div>
        </div>
      </div>

      <div class="detail-footer-bar">
        <div class="nav-step-group">
          <button class="btn-step" id="btnModalPrev">← Önceki</button>
          <button class="btn-step" id="btnModalNext">Sonraki →</button>
          <button class="btn-voice" id="btnModalVoice">🔊 Sesli Dinle</button>
        </div>
        <div class="detail-action-right">
          <button class="btn-step" id="btnModalFav">${isFav ? '❤️ Favoride' : '🤍 Favorile'}</button>
          <button class="btn-step" id="btnModalMap">🗺️ Harita</button>
          <button class="btn-step" id="btnModalCompare">⚖️ Kıyasla</button>
          <button class="btn-learn-toggle ${isLearned ? 'is-learned' : ''}" id="btnModalLearn">
            ${isLearned ? '✓ Öğrenildi' : '✓ Öğrendim'}
          </button>
        </div>
      </div>
    `;

    document.getElementById('btnModalPrev').addEventListener('click', () => stepModalPlant(-1));
    document.getElementById('btnModalNext').addEventListener('click', () => stepModalPlant(1));
    document.getElementById('btnModalVoice').addEventListener('click', () => speakPlant(plant));
    document.getElementById('btnModalFav').addEventListener('click', () => toggleFavorite(plant.id));
    document.getElementById('btnModalLearn').addEventListener('click', () => toggleLearned(plant.id));
    document.getElementById('btnModalMap').addEventListener('click', () => {
      state.mapActiveRegion = 'all';
      state.mapSelectedPlantId = plant.id;
      closePlantModal();
      switchView('map');
    });
    document.getElementById('btnModalCompare').addEventListener('click', () => {
      state.compareA = plant.id;
      if (state.compareB === plant.id) {
        state.compareB = PLANTS.find((p) => p.id !== plant.id).id;
      }
      closePlantModal();
      switchView('compare');
    });
  }

  // =========================================================
  // ACCURATE INTERACTIVE TURKEY FLORA MAP VIEW (26 PINS)
  // =========================================================
  function getPinLabelAttrs(p) {
    const pos = p.mapCoords.labelPos || 'top';
    const x = p.mapCoords.x;
    const y = p.mapCoords.y;
    const shortLabel = p.name
      .replace('Anadolu ', '')
      .replace('Karadeniz ', '')
      .replace('Safranbolu ', '')
      .replace('Isparta ', '')
      .replace('Gaziantep ', '')
      .replace('İzmir / ', '')
      .replace(' (Hambeles)', '');

    if (pos === 'bottom') return { x, y: y + 20, anchor: 'middle', text: shortLabel };
    if (pos === 'left') return { x: x - 13, y: y + 4, anchor: 'end', text: shortLabel };
    if (pos === 'right') return { x: x + 13, y: y + 4, anchor: 'start', text: shortLabel };
    return { x, y: y - 13, anchor: 'middle', text: shortLabel };
  }

  function renderMapView() {
    const cardsWrap = document.getElementById('mapRegionCards');
    cardsWrap.innerHTML = Object.values(PHYTO_REGIONS)
      .map((r) => {
        const count = PLANTS.filter((p) => p.phytoRegion === r.id).length;
        const active = state.mapActiveRegion === r.id;
        return `
          <div class="region-info-card ${active ? 'active' : ''}"
               data-map-region="${r.id}"
               style="--r-color:${r.color}; --r-soft:${r.softBg}; --r-border:${r.border}">
            <h3>
              <span>${r.shortName}</span>
              <span style="font-size:0.78rem; background:${r.color}; color:#fff; padding:2px 9px; border-radius:999px;">${count} Tür</span>
            </h3>
            <p>${r.description}</p>
            <span class="region-climate-tag">🌤️ ${r.climate}</span>
          </div>`;
      })
      .join('');

    cardsWrap.querySelectorAll('.region-info-card').forEach((card) => {
      card.addEventListener('click', () => {
        const reg = card.dataset.mapRegion;
        state.mapActiveRegion = state.mapActiveRegion === reg ? 'all' : reg;
        const match = PLANTS.find(
          (p) => state.mapActiveRegion === 'all' || p.phytoRegion === state.mapActiveRegion
        );
        if (match) state.mapSelectedPlantId = match.id;
        renderMapView();
      });
    });

    document.querySelectorAll('.phyto-zone').forEach((z) => {
      const zName = z.dataset.zone;
      z.classList.toggle('dimmed', state.mapActiveRegion !== 'all' && state.mapActiveRegion !== zName);
      z.classList.toggle('highlighted', state.mapActiveRegion === zName);
    });

    const sortedPins = [...PLANTS].sort((a, b) =>
      a.id === state.mapSelectedPlantId ? 1 : b.id === state.mapSelectedPlantId ? -1 : 0
    );

    const pinsLayer = document.getElementById('mapPinsLayer');
    pinsLayer.innerHTML = sortedPins
      .map((p) => {
        const visible = state.mapActiveRegion === 'all' || p.phytoRegion === state.mapActiveRegion;
        const selected = state.mapSelectedPlantId === p.id;
        const opacity = visible ? 1 : 0.14;
        const r = selected ? 11.2 : 7.4;
        const lbl = getPinLabelAttrs(p);
        return `
          <g class="map-pin-group" data-pin-id="${p.id}" style="opacity:${opacity}" filter="url(#pinShadow)">
            <title>${p.name} — ${p.provinces[0]}</title>
            ${
              selected
                ? `<circle class="pin-pulse" cx="${p.mapCoords.x}" cy="${p.mapCoords.y}" r="14" fill="${p.theme.primary}" opacity="0.5"/>`
                : ''
            }
            <g class="pin-core">
              <circle cx="${p.mapCoords.x}" cy="${p.mapCoords.y}" r="${r}" fill="${p.theme.primary}" stroke="#FFFFFF" stroke-width="2.4"/>
              <circle cx="${p.mapCoords.x}" cy="${p.mapCoords.y}" r="${selected ? 3.4 : 2.1}" fill="#FFFFFF"/>
            </g>
            ${
              visible
                ? `<text x="${lbl.x}" y="${lbl.y}" text-anchor="${lbl.anchor}" class="map-pin-label" style="${selected ? `fill:${p.theme.primary}; font-size:11.5px;` : ''}">${lbl.text}</text>`
                : ''
            }
          </g>
        `;
      })
      .join('');

    pinsLayer.querySelectorAll('.map-pin-group').forEach((g) => {
      g.addEventListener('click', () => {
        state.mapSelectedPlantId = g.dataset.pinId;
        renderMapView();
      });
    });

    const visiblePlants = PLANTS.filter(
      (p) => state.mapActiveRegion === 'all' || p.phytoRegion === state.mapActiveRegion
    );
    const regTitle =
      state.mapActiveRegion === 'all'
        ? `Tüm Türkiye’deki Türler (${visiblePlants.length})`
        : `${PHYTO_REGIONS[state.mapActiveRegion].shortName} Türleri (${visiblePlants.length})`;
    document.getElementById('mapStripLabel').textContent = regTitle;

    const strip = document.getElementById('mapSpeciesStrip');
    strip.innerHTML = visiblePlants
      .map(
        (p) => `
        <button class="map-mini-pill ${state.mapSelectedPlantId === p.id ? 'active' : ''}"
                data-strip-id="${p.id}"
                style="--mp-primary:${p.theme.primary}; --mp-border:${p.theme.border}; --mp-soft:${p.theme.softBg}">
          <img src="${p.image}" alt="${p.name}" />
          <span>${p.name}</span>
        </button>`
      )
      .join('');

    strip.querySelectorAll('.map-mini-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.mapSelectedPlantId = btn.dataset.stripId;
        renderMapView();
      });
    });

    renderMapSidePanel(getPlantById(state.mapSelectedPlantId));
  }

  function renderMapSidePanel(plant) {
    const panel = document.getElementById('mapSidePanel');
    const region = PHYTO_REGIONS[plant.phytoRegion];
    const isLearned = state.learnedIds.has(plant.id);

    panel.style.setProperty('--side-primary', plant.theme.primary);
    panel.style.setProperty('--side-soft', plant.theme.softBg);
    panel.style.setProperty('--side-border', plant.theme.border);
    panel.style.setProperty('--side-gradient', plant.theme.gradient);

    panel.innerHTML = `
      <div class="map-preview-banner"></div>
      <div class="map-preview-img">
        <img src="${plant.image}" alt="${plant.name}" style="object-position: center 22%;" />
        ${isLearned ? '<span class="badge-learned">✓ Öğrenildi</span>' : ''}
      </div>
      <div class="map-preview-body">
        <span class="detail-tag" style="background:${region.softBg}; color:${region.color}; border:1px solid ${region.border}">
          ${region.shortName} · ${plant.geoRegion}
        </span>
        <h3>${plant.name}</h3>
        <div class="map-preview-latin">${plant.latinName}</div>

        <div class="swatch-mini-strip" style="margin-bottom:10px;">
          ${plant.theme.swatches.map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.name}"></span>`).join('')}
          <span class="swatch-caption">Türün Doğal Renkleri</span>
        </div>

        <div class="map-provinces-wrap">
          ${plant.provinces.map((pr) => `<span class="province-pill">📍 ${pr}</span>`).join('')}
        </div>

        <p style="font-size:0.84rem; color:var(--ink-secondary); margin:0 0 12px;">${plant.summary}</p>
        <p style="font-size:0.8rem; color:var(--ink-muted); margin:0 0 16px;">
          <strong>⛰️ Rakım:</strong> ${plant.stats.altitudeMin}–${plant.stats.altitudeMax} m &nbsp;·&nbsp;
          <strong>📅 Çiçeklenme:</strong> ${formatBloomRange(plant.bloomMonths)}
        </p>

        <button class="btn-learn-toggle" id="btnMapOpenDetail" style="width:100%; background:${plant.theme.gradient}">
          📖 Tam Öğrenme Panelini Aç →
        </button>
      </div>
    `;

    document.getElementById('btnMapOpenDetail').addEventListener('click', () => {
      openPlantModal(plant.id);
    });
  }

  // =========================================================
  // COMPARISON LAB VIEW
  // =========================================================
  function populateCompareSelects() {
    const selA = document.getElementById('compareSelectA');
    const selB = document.getElementById('compareSelectB');
    const optionsHtml = PLANTS.map(
      (p) => `<option value="${p.id}">${p.name} (${p.geoRegion})</option>`
    ).join('');
    selA.innerHTML = optionsHtml;
    selB.innerHTML = optionsHtml;
    selA.value = state.compareA;
    selB.value = state.compareB;
  }

  function renderCompareView() {
    populateCompareSelects();
    const pA = getPlantById(state.compareA);
    const pB = getPlantById(state.compareB);
    const regA = PHYTO_REGIONS[pA.phytoRegion];
    const regB = PHYTO_REGIONS[pB.phytoRegion];

    const boxA = document.getElementById('compareBoxA');
    boxA.style.setProperty('--sel-border', pA.theme.border);
    boxA.style.setProperty('--sel-color', pA.theme.primary);

    const boxB = document.getElementById('compareBoxB');
    boxB.style.setProperty('--sel-border', pB.theme.border);
    boxB.style.setProperty('--sel-color', pB.theme.primary);

    const maxAlt = 2800;
    const altBar = (p) => {
      const left = Math.round((p.stats.altitudeMin / maxAlt) * 100);
      const width = Math.max(8, Math.round(((p.stats.altitudeMax - p.stats.altitudeMin) / maxAlt) * 100));
      return `
        <div class="altitude-bar-row">
          <strong style="color:${p.theme.primary}; font-size:0.86rem;">${p.name}</strong>
          <div class="altitude-track">
            <div class="altitude-fill" style="left:${left}%; width:${width}%; background:${p.theme.gradient}"></div>
          </div>
          <span style="font-size:0.8rem; font-weight:800;">${p.stats.altitudeMin}–${p.stats.altitudeMax} m</span>
        </div>`;
    };

    const overlapCalendar = MONTHS.map((m, i) => {
      const monthNum = i + 1;
      const inA = pA.bloomMonths.includes(monthNum);
      const inB = pB.bloomMonths.includes(monthNum);
      let bg = '#F4F2EC';
      let color = '#6E8276';
      let note = '';
      if (inA && inB) {
        bg = `linear-gradient(135deg, ${pA.theme.primary} 50%, ${pB.theme.primary} 50%)`;
        color = '#FFFFFF';
        note = 'İkisi de açar!';
      } else if (inA) {
        bg = pA.theme.primary;
        color = '#FFFFFF';
        note = pA.name;
      } else if (inB) {
        bg = pB.theme.primary;
        color = '#FFFFFF';
        note = pB.name;
      }
      return `<div class="month-cell" style="background:${bg}; color:${color}; padding:8px 3px;" title="${m} ${note}">${m}</div>`;
    }).join('');

    const dnaBlock = (p) => `
      <div>
        <div style="font-size:0.82rem; font-weight:800; color:${p.theme.primary}; margin-bottom:6px;">${p.name} Renk DNA’sı</div>
        <div class="dna-bar-stack">
          ${p.theme.swatches.map((s) => `<div class="dna-segment" style="background:${s.hex}" title="${s.name} (${s.hex})"></div>`).join('')}
        </div>
        <div style="display:flex; justify-content:space-between; gap:6px; margin-top:5px; flex-wrap:wrap; font-size:0.72rem; color:var(--ink-muted); font-weight:700;">
          ${p.theme.swatches.map((s) => `<span>● ${s.name}</span>`).join('')}
        </div>
      </div>`;

    const heroCard = (p, reg) => `
      <div class="compare-plant-hero" style="--c-border:${p.theme.border}; --c-soft:${p.theme.softBg}">
        <div style="height:8px; background:${p.theme.gradient}"></div>
        <div class="compare-hero-top">
          <img src="${p.image}" alt="${p.name}" style="object-position:center 22%;" />
          <div>
            <span class="detail-tag" style="background:#fff; color:${reg.color}; border:1px solid ${reg.border}; display:inline-block; margin-bottom:6px;">
              ${reg.shortName}
            </span>
            <h3>${p.name}</h3>
            <div style="font-style:italic; font-weight:700; color:${p.theme.primary}; font-size:0.85rem; margin-bottom:8px;">
              ${p.latinName}
            </div>
            <div class="swatch-mini-strip" style="margin-bottom:10px;">
              ${p.theme.swatches.map((s) => `<span class="swatch-dot" style="background:${s.hex}" title="${s.name}"></span>`).join('')}
            </div>
            <button class="btn-step" data-open-modal="${p.id}" style="padding:6px 12px; font-size:0.77rem;">Detayları Gör</button>
          </div>
        </div>
      </div>`;

    document.getElementById('compareContent').innerHTML = `
      <div class="compare-hero-pair">
        ${heroCard(pA, regA)}
        ${heroCard(pB, regB)}
      </div>

      <div class="compare-visual-card">
        <h4>🎨 Doğal Renk Paleti Karşılaştırması</h4>
        <div class="color-dna-compare">
          ${dnaBlock(pA)}
          ${dnaBlock(pB)}
        </div>
      </div>

      <div class="compare-visual-card">
        <h4>⛰️ Rakım (Yükseklik) Karşılaştırması (0 m – 2800 m)</h4>
        ${altBar(pA)}
        ${altBar(pB)}
      </div>

      <div class="compare-visual-card">
        <h4>📅 Ortak Çiçeklenme Takvimi</h4>
        <p style="font-size:0.8rem; color:var(--ink-muted); margin:-6px 0 12px;">
          <span style="color:${pA.theme.primary}; font-weight:800;">■ ${pA.name}</span> &nbsp;&nbsp;
          <span style="color:${pB.theme.primary}; font-weight:800;">■ ${pB.name}</span> &nbsp;&nbsp;
          <span>(İki renkli kutular aynı ayda çiçek açtıklarını gösterir)</span>
        </p>
        <div class="bloom-months-grid" style="grid-template-columns: repeat(12, 1fr);">
          ${overlapCalendar}
        </div>
      </div>

      <div class="compare-visual-card" style="padding:0; overflow-x:auto;">
        <table class="compare-table">
          <tbody>
            <tr>
              <th>Familya</th>
              <td>${pA.family}</td>
              <td>${pB.family}</td>
            </tr>
            <tr>
              <th>Coğrafi Bölge & İller</th>
              <td><strong>${pA.geoRegion}</strong><br/><small>${pA.provinces.join(', ')}</small></td>
              <td><strong>${pB.geoRegion}</strong><br/><small>${pB.provinces.join(', ')}</small></td>
            </tr>
            <tr>
              <th>Endemizm & Koruma</th>
              <td><strong style="color:${pA.conservation.color}">${pA.conservation.label}</strong><br/><small>${pA.endemicNote}</small></td>
              <td><strong style="color:${pB.conservation.color}">${pB.conservation.label}</strong><br/><small>${pB.endemicNote}</small></td>
            </tr>
            <tr>
              <th>Boy & Yaşam Süresi</th>
              <td>${pA.stats.heightText} · ${pA.stats.lifespan}</td>
              <td>${pB.stats.heightText} · ${pB.stats.lifespan}</td>
            </tr>
            <tr>
              <th>Işık & Su Tercihi</th>
              <td>${pA.stats.sunlight} / ${pA.stats.water}</td>
              <td>${pB.stats.sunlight} / ${pB.stats.water}</td>
            </tr>
            <tr>
              <th>En Belirgin Tanıma İpucu</th>
              <td>${pA.identification[0].icon} ${pA.identification[0].detail}</td>
              <td>${pB.identification[0].icon} ${pB.identification[0].detail}</td>
            </tr>
            <tr>
              <th>İlginç Bilgi</th>
              <td>💡 ${pA.funFact}</td>
              <td>💡 ${pB.funFact}</td>
            </tr>
          </tbody>
        </table>
      </div>
    `;

    document.querySelectorAll('[data-open-modal]').forEach((btn) => {
      btn.addEventListener('click', () => openPlantModal(btn.dataset.openModal));
    });
  }

  // =========================================================
  // QUIZ ENGINE
  // =========================================================
  function shuffle(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function buildQuizQuestions() {
    const questions = [];
    const shuffledPlants = shuffle(PLANTS);

    // 4 Visual ID questions
    shuffledPlants.slice(0, 4).forEach((target) => {
      const distractors = shuffle(PLANTS.filter((p) => p.id !== target.id)).slice(0, 3);
      const opts = shuffle([target, ...distractors]);
      questions.push({
        typeLabel: '🖼️ Görsel Tanıma Sorusu',
        question: 'Bu botanik görseldeki Türkiye bitki türü hangisidir?',
        image: target.image,
        options: opts.map((o) => `${o.name} (${o.latinName.split(' ')[0]})`),
        correctIndex: opts.findIndex((o) => o.id === target.id),
        explanation: `${target.name} (${target.latinName}): ${target.quizHint}`,
        accent: target.theme.primary,
        border: target.theme.border
      });
    });

    // 3 Clue / Hint questions
    shuffledPlants.slice(4, 7).forEach((target) => {
      const distractors = shuffle(PLANTS.filter((p) => p.id !== target.id)).slice(0, 3);
      const opts = shuffle([target, ...distractors]);
      questions.push({
        typeLabel: '🔍 Saha İpucu & Bölge Sorusu',
        question: `Hangi bitki türü anlatılıyor? "${target.quizHint}"`,
        image: null,
        options: opts.map((o) => o.name),
        correctIndex: opts.findIndex((o) => o.id === target.id),
        explanation: `Doğru cevap ${target.name}! Başlıca yetiştiği iller: ${target.provinces.join(', ')}.`,
        accent: target.theme.primary,
        border: target.theme.border
      });
    });

    // 3 Conceptual Turkish Flora questions
    shuffle(EXTRA_CONCEPT_QUESTIONS)
      .slice(0, 3)
      .forEach((cq) => {
        questions.push({
          typeLabel: '🌿 Botanik & Ekoloji Bilgisi',
          question: cq.question,
          image: null,
          options: cq.options,
          correctIndex: cq.correctIndex,
          explanation: cq.explanation,
          accent: cq.accent,
          border: '#BBF7D0'
        });
      });

    return shuffle(questions);
  }

  function initQuiz() {
    state.quiz = {
      questions: buildQuizQuestions(),
      index: 0,
      score: 0,
      streak: 0,
      answered: false,
      selectedOption: null
    };
    renderQuiz();
  }

  function renderQuiz() {
    const wrap = document.getElementById('quizContainer');
    const qState = state.quiz;

    if (qState.index >= qState.questions.length) {
      const pct = Math.round((qState.score / qState.questions.length) * 100);
      let badge = '🌱 Güzel Başlangıç!';
      let trophy = '🌿';
      if (pct >= 90) {
        badge = '🏆 Anadolu Flora Ustası!';
        trophy = '🏆';
      } else if (pct >= 70) {
        badge = '🌟 Başarılı Doğa Gözlemcisi!';
        trophy = '🌟';
      }
      wrap.innerHTML = `
        <div class="quiz-card quiz-result-card">
          <div class="result-trophy">${trophy}</div>
          <h3 style="font-family:var(--font-display); font-size:1.8rem; margin:0 0 6px;">${badge}</h3>
          <p style="font-size:1.05rem; color:var(--ink-secondary); margin:0 0 20px;">
            ${qState.questions.length} sorudan <strong>${qState.score}</strong> doğru yaptın (<strong>%${pct}</strong> başarı).
          </p>
          <div style="display:flex; justify-content:center; gap:12px; flex-wrap:wrap;">
            <button class="btn-surprise" id="btnRestartQuiz">🔄 Yeni Sorularla Tekrar Çöz</button>
            <button class="btn-step" id="btnTryMemory">🧩 Eşleştirme Oyunu Oyna</button>
          </div>
        </div>
      `;
      document.getElementById('btnRestartQuiz').addEventListener('click', initQuiz);
      document.getElementById('btnTryMemory').addEventListener('click', () => switchLearnSubMode('memory'));
      return;
    }

    const q = qState.questions[qState.index];
    const progressPct = Math.round((qState.index / qState.questions.length) * 100);
    const letters = ['A', 'B', 'C', 'D'];

    wrap.innerHTML = `
      <div class="quiz-card" style="--q-accent:${q.accent}; --q-border:${q.border}">
        <div class="quiz-header-bar">
          <span style="font-weight:800; font-size:0.86rem;">Soru ${qState.index + 1} / ${qState.questions.length}</span>
          <div class="quiz-metrics">
            <span>✅ Puan: ${qState.score}</span>
            <span>🔥 Seri: ${qState.streak}</span>
          </div>
        </div>
        <div class="quiz-progress-strip">
          <div class="quiz-progress-inner" style="width:${progressPct}%"></div>
        </div>

        <div class="quiz-body">
          <span class="quiz-type-badge">${q.typeLabel}</span>
          <h3 class="quiz-question-text">${q.question}</h3>

          ${
            q.image
              ? `<div class="quiz-visual-box"><img src="${q.image}" alt="Tahmin edilecek bitki görseli" style="object-position:center 22%;" /></div>`
              : ''
          }

          <div class="quiz-options-grid">
            ${q.options
              .map((opt, idx) => {
                let cls = 'quiz-opt-btn';
                if (qState.answered) {
                  if (idx === q.correctIndex) cls += ' correct';
                  else if (idx === qState.selectedOption) cls += ' wrong';
                }
                return `
                  <button class="${cls}" data-opt="${idx}" ${qState.answered ? 'disabled' : ''}>
                    <span class="quiz-opt-letter">${letters[idx]}</span>
                    <span>${opt}</span>
                  </button>
                `;
              })
              .join('')}
          </div>

          ${
            qState.answered
              ? `
                <div class="quiz-feedback ${qState.selectedOption === q.correctIndex ? 'fb-correct' : 'fb-wrong'}">
                  <div style="flex:1; min-width:220px;">
                    <strong>${qState.selectedOption === q.correctIndex ? '🎉 Doğru Cevap!' : '💡 Öğrenme Notu:'}</strong>
                    <p style="margin:4px 0 0; font-size:0.86rem;">${q.explanation}</p>
                  </div>
                  <button class="btn-surprise" id="btnNextQuestion">
                    ${qState.index + 1 === qState.questions.length ? 'Sonuçları Gör 🏆' : 'Sonraki Soru →'}
                  </button>
                </div>
              `
              : ''
          }
        </div>
      </div>
    `;

    wrap.querySelectorAll('.quiz-opt-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (qState.answered) return;
        const chosen = Number(btn.dataset.opt);
        qState.answered = true;
        qState.selectedOption = chosen;
        if (chosen === q.correctIndex) {
          qState.score += 1;
          qState.streak += 1;
        } else {
          qState.streak = 0;
        }
        renderQuiz();
      });
    });

    const nextBtn = document.getElementById('btnNextQuestion');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        qState.index += 1;
        qState.answered = false;
        qState.selectedOption = null;
        renderQuiz();
      });
    }
  }

  // =========================================================
  // BOTANICAL VISUAL MEMORY MATCH GAME (6 PAIRS = 12 CARDS)
  // =========================================================
  function initMemoryGame() {
    const picked = shuffle(PLANTS).slice(0, 6);
    const deck = [];
    picked.forEach((p) => {
      deck.push({ uid: `${p.id}-img`, plantId: p.id, kind: 'image', flipped: false, matched: false });
      deck.push({ uid: `${p.id}-name`, plantId: p.id, kind: 'name', flipped: false, matched: false });
    });
    state.memory = {
      deck: shuffle(deck),
      firstIdx: null,
      secondIdx: null,
      locked: false,
      moves: 0,
      matches: 0,
      lastFact: 'Görsel kart ile doğru bitki adını eşleştir! Her eşleşmede yeni bir botanik bilgi açılır.'
    };
    renderMemoryGame();
  }

  function renderMemoryGame() {
    const wrap = document.getElementById('memoryWorkspace');
    const m = state.memory;
    const isWon = m.matches === 6;

    wrap.innerHTML = `
      <div class="memory-hud">
        <div class="memory-stats">
          <span>🧩 Eşleşme: <strong>${m.matches} / 6</strong></span>
          <span>👆 Hamle: <strong>${m.moves}</strong></span>
        </div>
        <button class="btn-surprise" id="btnResetMemory" style="padding:8px 16px; font-size:0.84rem;">
          🔄 Yeni 6 Türle Oyna
        </button>
      </div>

      <div class="mem-fact-banner">
        ${
          isWon
            ? `🏆 <strong>Tebrikler!</strong> Tüm 6 bitki görselini yalnızca <strong>${m.moves} hamlede</strong> eşleştirdin! Yeni 6 Anadolu türüyle tekrar oynayabilirsin.`
            : `💡 ${m.lastFact}`
        }
      </div>

      <div class="memory-grid">
        ${m.deck
          .map((card, idx) => {
            const p = getPlantById(card.plantId);
            const cls = `mem-card-scene ${card.flipped ? 'flipped' : ''} ${card.matched ? 'matched' : ''}`;
            return `
              <div class="${cls}"
                   data-mem-idx="${idx}"
                   style="--mc-border:${p.theme.border}; --mc-soft:${p.theme.softBg}; --mc-gradient:${p.theme.gradient}">
                <div class="mem-card-inner">
                  <div class="mem-face mem-back">
                    <span>🌿</span>
                    <small>ANADOLU FLORASI</small>
                  </div>
                  ${
                    card.kind === 'image'
                      ? `<div class="mem-face mem-front type-image"><img src="${p.image}" alt="${p.name}" /></div>`
                      : `<div class="mem-face mem-front type-name">
                           <strong>${p.name}</strong>
                           <small>${p.latinName}</small>
                           <span style="font-size:0.7rem; margin-top:6px; background:rgba(255,255,255,0.22); padding:2px 8px; border-radius:999px;">📍 ${p.provinces[0]}</span>
                         </div>`
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    document.getElementById('btnResetMemory').addEventListener('click', initMemoryGame);
    wrap.querySelectorAll('.mem-card-scene').forEach((el) => {
      el.addEventListener('click', () => handleMemoryClick(Number(el.dataset.memIdx)));
    });
  }

  function handleMemoryClick(idx) {
    const m = state.memory;
    const card = m.deck[idx];
    if (m.locked || card.flipped || card.matched) return;

    card.flipped = true;
    if (m.firstIdx === null) {
      m.firstIdx = idx;
      renderMemoryGame();
      return;
    }

    m.secondIdx = idx;
    m.moves += 1;
    m.locked = true;
    renderMemoryGame();

    const first = m.deck[m.firstIdx];
    const second = m.deck[m.secondIdx];

    if (first.plantId === second.plantId && first.kind !== second.kind) {
      const p = getPlantById(first.plantId);
      first.matched = true;
      second.matched = true;
      m.matches += 1;
      m.lastFact = `🎉 ${p.name} eşleşti! ${p.funFact}`;
      m.firstIdx = null;
      m.secondIdx = null;
      m.locked = false;
      setTimeout(() => renderMemoryGame(), 260);
    } else {
      setTimeout(() => {
        first.flipped = false;
        second.flipped = false;
        m.firstIdx = null;
        m.secondIdx = null;
        m.locked = false;
        renderMemoryGame();
      }, 850);
    }
  }

  // =========================================================
  // 3D FLASHCARDS
  // =========================================================
  function renderFlashcard() {
    const wrap = document.getElementById('flashcardWorkspace');
    const plant = getPlantById(state.fcOrder[state.fcIndex]);
    const region = PHYTO_REGIONS[plant.phytoRegion];
    const isLearned = state.learnedIds.has(plant.id);

    wrap.innerHTML = `
      <div class="fc-top-bar">
        <span>Kart ${state.fcIndex + 1} / ${state.fcOrder.length}</span>
        <span>${isLearned ? '✅ Öğrenildi' : '📖 Çalışılıyor'}</span>
      </div>

      <div class="fc-scene" id="fcScene" style="--fc-border:${plant.theme.border}; --fc-soft:${plant.theme.softBg}">
        <div class="fc-card ${state.fcFlipped ? 'flipped' : ''}" id="fcCard">
          <div class="fc-face fc-front">
            <div style="height:7px; background:${plant.theme.gradient}"></div>
            <div class="fc-front-img">
              <img src="${plant.image}" alt="Hafıza kartı bitki görseli" style="object-position:center 22%;" />
            </div>
            <div class="fc-front-footer">
              <div class="swatch-mini-strip" style="margin:0;">
                ${plant.theme.swatches.map((s) => `<span class="swatch-dot" style="background:${s.hex}"></span>`).join('')}
              </div>
              <strong style="font-size:0.95rem; color:var(--ink-primary);">Bu Türkiye bitki türünü hatırlıyor musun?</strong>
              <span style="font-size:0.78rem; color:var(--ink-muted);">Cevabı görmek için karta tıkla ↻</span>
            </div>
          </div>

          <div class="fc-face fc-back">
            <div>
              <span class="detail-tag" style="background:${region.softBg}; color:${region.color}; border:1px solid ${region.border}">
                ${region.shortName} · ${plant.provinces[0]}
              </span>
              <h3 style="margin-top:10px;">${plant.name}</h3>
              <div style="font-style:italic; font-weight:700; color:${plant.theme.primary}; margin-bottom:12px;">
                ${plant.latinName}
              </div>
              <p style="font-size:0.86rem; color:var(--ink-secondary); margin:0 0 12px;">
                <strong>🔍 Ayırt Edici İpucu:</strong> ${plant.quizHint}
              </p>
              <p style="font-size:0.83rem; color:var(--ink-secondary); margin:0;">
                <strong>💡 İlginç Bilgi:</strong> ${plant.funFact}
              </p>
            </div>
            <div style="font-size:0.78rem; color:var(--ink-muted); border-top:1px dashed var(--border-soft); padding-top:10px;">
              📅 Çiçeklenme: <strong>${formatBloomRange(plant.bloomMonths)}</strong> &nbsp;·&nbsp;
              ⛰️ Rakım: <strong>${plant.stats.altitudeMin}–${plant.stats.altitudeMax} m</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="fc-controls">
        <button class="btn-step" id="fcPrev">← Önceki</button>
        <button class="btn-step" id="fcFlipBtn">↻ Kartı Çevir</button>
        <button class="btn-learn-toggle" id="fcMarkKnown" style="background:${plant.theme.gradient}">
          ${isLearned ? '✓ Zaten Öğrenildi' : '✅ Biliyorum & Sonraki'}
        </button>
        <button class="btn-step" id="fcShuffle">🔀 Karıştır</button>
      </div>
    `;

    const flip = () => {
      state.fcFlipped = !state.fcFlipped;
      document.getElementById('fcCard').classList.toggle('flipped', state.fcFlipped);
    };

    document.getElementById('fcScene').addEventListener('click', flip);
    document.getElementById('fcFlipBtn').addEventListener('click', flip);
    document.getElementById('fcPrev').addEventListener('click', () => {
      state.fcIndex = (state.fcIndex - 1 + state.fcOrder.length) % state.fcOrder.length;
      state.fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById('fcMarkKnown').addEventListener('click', () => {
      if (!state.learnedIds.has(plant.id)) {
        toggleLearned(plant.id);
      }
      state.fcIndex = (state.fcIndex + 1) % state.fcOrder.length;
      state.fcFlipped = false;
      renderFlashcard();
    });
    document.getElementById('fcShuffle').addEventListener('click', () => {
      state.fcOrder = shuffle(PLANTS.map((p) => p.id));
      state.fcIndex = 0;
      state.fcFlipped = false;
      renderFlashcard();
      showToast(`🔀 ${PLANTS.length} hafıza kartı karıştırıldı!`);
    });
  }

  // =========================================================
  // EVENT WIRING & BOOTSTRAP
  // =========================================================
  function bindEvents() {
    document.querySelectorAll('.nav-pill').forEach((btn) => {
      btn.addEventListener('click', () => switchView(btn.dataset.view));
    });
    document.getElementById('brandHome').addEventListener('click', () => switchView('explore'));
    document.getElementById('progressWidget').addEventListener('click', openBadgesModal);
    document.getElementById('closeBadgesBtn').addEventListener('click', closeBadgesModal);
    document.getElementById('badgesModal').addEventListener('click', (e) => {
      if (e.target.id === 'badgesModal') closeBadgesModal();
    });

    document.getElementById('btnRandomPlant').addEventListener('click', () => {
      const unlearned = PLANTS.filter((p) => !state.learnedIds.has(p.id));
      const pool = unlearned.length > 0 ? unlearned : PLANTS;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      openPlantModal(pick.id);
    });
    document.getElementById('btnJumpMap').addEventListener('click', () => switchView('map'));
    document.getElementById('btnJumpMemory').addEventListener('click', () => switchView('quiz', 'memory'));
    document.getElementById('btnMapShowAll').addEventListener('click', () => {
      state.mapActiveRegion = 'all';
      renderMapView();
    });

    document.getElementById('clearMonthBtn').addEventListener('click', () => {
      state.selectedMonth = null;
      renderBloomWheel();
      renderPlantGrid();
    });

    document.getElementById('favFilterBtn').addEventListener('click', () => {
      state.favoritesOnly = !state.favoritesOnly;
      renderPlantGrid();
    });

    const searchInput = document.getElementById('searchInput');
    const clearBtn = document.getElementById('clearSearchBtn');
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      clearBtn.classList.toggle('hidden', !state.searchQuery);
      renderPlantGrid();
    });
    clearBtn.addEventListener('click', () => {
      state.searchQuery = '';
      searchInput.value = '';
      clearBtn.classList.add('hidden');
      renderPlantGrid();
    });
    document.getElementById('seasonFilter').addEventListener('change', (e) => {
      state.selectedSeason = e.target.value;
      renderPlantGrid();
    });
    document.getElementById('resetFiltersBtn').addEventListener('click', resetAllFilters);
    document.getElementById('emptyResetBtn').addEventListener('click', resetAllFilters);

    document.getElementById('closeModalBtn').addEventListener('click', closePlantModal);
    document.getElementById('plantModal').addEventListener('click', (e) => {
      if (e.target.id === 'plantModal') closePlantModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        if (state.currentModalPlantId) closePlantModal();
        if (!document.getElementById('badgesModal').classList.contains('hidden')) closeBadgesModal();
      }
      if (!state.currentModalPlantId) return;
      if (e.key === 'ArrowRight') stepModalPlant(1);
      if (e.key === 'ArrowLeft') stepModalPlant(-1);
    });

    document.getElementById('compareSelectA').addEventListener('change', (e) => {
      state.compareA = e.target.value;
      renderCompareView();
    });
    document.getElementById('compareSelectB').addEventListener('change', (e) => {
      state.compareB = e.target.value;
      renderCompareView();
    });
    document.getElementById('btnRandomCompare').addEventListener('click', () => {
      const picks = shuffle(PLANTS);
      state.compareA = picks[0].id;
      state.compareB = picks[1].id;
      renderCompareView();
    });

    document.querySelectorAll('.sub-tab').forEach((tab) => {
      tab.addEventListener('click', () => switchLearnSubMode(tab.dataset.learnMode));
    });

    document.querySelectorAll('.phyto-zone').forEach((zone) => {
      zone.addEventListener('click', () => {
        const z = zone.dataset.zone;
        state.mapActiveRegion = state.mapActiveRegion === z ? 'all' : z;
        renderMapView();
      });
    });
  }

  function init() {
    updateProgressUI();
    renderSpeciesRibbon();
    renderBloomWheel();
    renderFilterChips();
    renderPlantGrid();
    bindEvents();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
