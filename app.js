// AuraPlay Kids Application Logic

document.addEventListener("DOMContentLoaded", () => {
  // --- APPLICATION STATE ---
  let state = {
    activeTab: "home",
    activeProfile: { id: "p1", name: "Luna 🦄", avatar: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=150&h=150&q=80", type: "magic" },
    watchlist: [],
    carouselIndex: 0,
    carouselTimer: null,
    currentMovie: null,
    videoPlayer: {
      isMuted: false,
      previousVolume: 0.8,
      isFullscreen: false,
      xrayActive: false
    }
  };

  // Kids profile configuration
  const PROFILES = {
    p1: { id: "p1", name: "Luna 🦄", avatar: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=150&h=150&q=80", type: "magic" },
    p2: { id: "p2", name: "Leo 🦁", avatar: "https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&w=150&h=150&q=80", type: "adventure" },
    p3: { id: "p3", name: "Nova 🚀", avatar: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=150&h=150&q=80", type: "learning" }
  };

  // --- SELECTORS ---
  const sidebarMenu = document.querySelectorAll(".sidebar-menu .menu-item");
  const tabContents = document.querySelectorAll(".tab-content");
  const searchBox = document.getElementById("search-box");
  const searchPanel = document.getElementById("search-panel");
  const navProfileAvatar = document.getElementById("nav-profile-avatar");
  const navProfileName = document.getElementById("nav-profile-name");
  
  // Modals
  const profileModal = document.getElementById("profile-modal");
  const detailsModal = document.getElementById("details-modal");
  const playerModal = document.getElementById("player-modal");
  
  // Profiles Elements
  const profileCards = document.querySelectorAll(".profile-card");
  const openProfilesBtn = document.getElementById("open-profiles-btn");
  const manageProfilesCloseBtn = document.getElementById("manage-profiles-close-btn");
  
  // Carousel Elements
  const heroTrack = document.getElementById("hero-track");
  const heroIndicators = document.getElementById("hero-indicators");
  
  // Custom Player Elements
  const videoEl = document.getElementById("video-element");
  const playerVideoTitle = document.getElementById("player-video-title");
  const playerPlayBtn = document.getElementById("player-play-btn");
  const playPauseIcon = document.getElementById("play-pause-icon");
  const seekbarControl = document.getElementById("seekbar-control");
  const seekbarProgress = document.getElementById("seekbar-progress");
  const playerTimeDisplay = document.getElementById("player-time-display");
  const playerVolumeBtn = document.getElementById("player-volume-btn");
  const playerVolumeIcon = document.getElementById("player-volume-icon");
  const volumeSlider = document.getElementById("volume-slider");
  const volumeSliderProgress = document.getElementById("volume-slider-progress");
  const playerFullscreenBtn = document.getElementById("player-fullscreen-btn");
  const playerFullscreenIcon = document.getElementById("player-fullscreen-icon");
  const playerBackBtn = document.getElementById("player-back-btn");
  const playerRewindBtn = document.getElementById("player-rewind-btn");
  const playerForwardBtn = document.getElementById("player-forward-btn");
  const xrayPanelToggle = document.getElementById("xray-panel-toggle");
  const xrayDrawer = document.getElementById("xray-drawer");
  const pauseXrayStrip = document.getElementById("pause-xray-strip");
  const pauseXrayStripRow = document.getElementById("pause-xray-strip-row");
  const playerControlsOverlay = document.getElementById("player-controls-overlay");

  // X-Ray Sync UI
  const xraySceneActors = document.getElementById("xray-scene-actors");
  const xraySceneMusic = document.getElementById("xray-scene-music");
  const xraySceneTrivia = document.getElementById("xray-scene-trivia");

  // Details Modal UI
  const closeDetailsBtn = document.getElementById("close-details-btn");
  const modalBannerImg = document.getElementById("modal-banner-img");
  const modalTitleText = document.getElementById("modal-title-text");
  const modalRatingBadge = document.getElementById("modal-rating-badge");
  const modalYearText = document.getElementById("modal-year-text");
  const modalDurationText = document.getElementById("modal-duration-text");
  const modalTypeBadge = document.getElementById("modal-type-badge");
  const modalPlayBtn = document.getElementById("modal-play-btn");
  const modalWatchlistBtn = document.getElementById("modal-watchlist-btn");
  const modalWatchlistIcon = document.getElementById("modal-watchlist-icon");
  const modalWatchlistText = document.getElementById("modal-watchlist-text");
  const modalDescText = document.getElementById("modal-desc-text");
  const modalCastRow = document.getElementById("modal-cast-row");
  const modalSidePanel = document.getElementById("modal-side-panel");
  const modalEpisodesList = document.getElementById("modal-episodes-list");
  const sidePanelTitle = document.getElementById("side-panel-title");

  // Favorites Empty state
  const watchlistEmptyState = document.getElementById("watchlist-empty-state");

  // --- CORE START ---
  initApp();

  function initApp() {
    loadProfileState();
    renderHeroCarousel();
    renderShelves();
    setupEventListeners();
  }

  // --- PROFILE MANAGEMENT ---
  function loadProfileState() {
    // Check local storage for active profile
    const cachedProfile = localStorage.getItem("auraplay_kids_profile");
    if (cachedProfile && PROFILES[cachedProfile]) {
      state.activeProfile = PROFILES[cachedProfile];
    }
    
    // Apply profile appearance
    navProfileAvatar.src = state.activeProfile.avatar;
    navProfileName.textContent = state.activeProfile.name;
    
    // Load Watchlist
    const cachedWatchlist = localStorage.getItem(`auraplay_kids_watchlist_${state.activeProfile.id}`);
    state.watchlist = cachedWatchlist ? JSON.parse(cachedWatchlist) : [];
  }

  function switchProfile(profileId) {
    if (PROFILES[profileId]) {
      state.activeProfile = PROFILES[profileId];
      localStorage.setItem("auraplay_kids_profile", profileId);
      
      // Update UI components
      navProfileAvatar.src = state.activeProfile.avatar;
      navProfileName.textContent = state.activeProfile.name;
      
      // Load and refresh watchlist
      const cachedWatchlist = localStorage.getItem(`auraplay_kids_watchlist_${state.activeProfile.id}`);
      state.watchlist = cachedWatchlist ? JSON.parse(cachedWatchlist) : [];
      
      // Hide modal
      profileModal.classList.add("hidden");
      
      // Re-render components with kids specific sorts
      renderHeroCarousel();
      renderShelves();
      renderWatchlistTab();
      
      // Switch tab home
      switchTab("home");
    }
  }

  // Sort and filter content items based on profile type
  function getSortedItems() {
    let rawItems = window.MOCK_DATA.items;
    
    // Luna loves Magic/Music
    if (state.activeProfile.type === "magic") {
      const preferred = rawItems.filter(item => item.genres.includes("Magical") || item.genres.includes("Music"));
      const others = rawItems.filter(item => !item.genres.includes("Magical") && !item.genres.includes("Music"));
      return [...preferred, ...others];
    }
    // Leo loves Adventure/Comedy
    if (state.activeProfile.type === "adventure") {
      const preferred = rawItems.filter(item => item.genres.includes("Adventure") || item.genres.includes("Comedy"));
      const others = rawItems.filter(item => !item.genres.includes("Adventure") && !item.genres.includes("Comedy"));
      return [...preferred, ...others];
    }
    // Nova loves Learning/Animals
    if (state.activeProfile.type === "learning") {
      const preferred = rawItems.filter(item => item.genres.includes("Learning") || item.genres.includes("Animals"));
      const others = rawItems.filter(item => !item.genres.includes("Learning") && !item.genres.includes("Animals"));
      return [...preferred, ...others];
    }
    
    return rawItems;
  }

  // --- NAVIGATION TAB ROUTING ---
  function switchTab(tabId) {
    state.activeTab = tabId;
    
    // Highlight nav items
    sidebarMenu.forEach(item => {
      if (item.dataset.tab === tabId) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });

    // Toggle Content Panes
    tabContents.forEach(content => {
      if (content.id === `${tabId}-tab`) {
        content.classList.add("active");
      } else {
        content.classList.remove("active");
      }
    });

    // Renders per tab
    if (tabId === "movies") {
      renderCategoryGrid("movie", "grid-movies");
    } else if (tabId === "shows") {
      renderCategoryGrid("show", "grid-shows");
    } else if (tabId === "sports") {
      renderSportsGrid();
    } else if (tabId === "watchlist") {
      renderWatchlistTab();
    }
    
    document.querySelector(".main-content").scrollTop = 0;
  }

  // --- CAROUSEL BANNERS ---
  function renderHeroCarousel() {
    heroTrack.innerHTML = "";
    heroIndicators.innerHTML = "";
    clearInterval(state.carouselTimer);
    
    const bannerItems = window.MOCK_DATA.banners;

    bannerItems.forEach((banner, idx) => {
      const slide = document.createElement("div");
      slide.className = "carousel-slide";
      slide.style.backgroundImage = `url('${banner.backdrop}')`;
      
      slide.innerHTML = `
        <div class="carousel-info-box">
          <div class="carousel-badge">${banner.badge}</div>
          <div class="carousel-logo">${banner.logo}</div>
          <h1 class="carousel-title">${banner.title}</h1>
          <p class="carousel-desc">${banner.description}</p>
          <div class="carousel-actions">
            <button class="btn-primary hero-play-btn" data-id="${banner.id}">
              <svg><use href="#icon-play"></use></svg>
              <span>Play Cartoon</span>
            </button>
            <button class="btn-secondary hero-info-btn" data-id="${banner.id}">
              <span>What's inside?</span>
            </button>
          </div>
        </div>
      `;
      heroTrack.appendChild(slide);

      const dot = document.createElement("li");
      dot.className = `indicator-dot ${idx === 0 ? "active" : ""}`;
      dot.dataset.index = idx;
      heroIndicators.appendChild(dot);
    });

    const dots = document.querySelectorAll(".indicator-dot");
    dots.forEach(dot => {
      dot.addEventListener("click", (e) => {
        setCarouselSlide(parseInt(e.target.dataset.index));
      });
    });

    const heroPlays = document.querySelectorAll(".hero-play-btn");
    heroPlays.forEach(btn => {
      btn.addEventListener("click", () => {
        const item = window.MOCK_DATA.items.find(i => i.id === btn.dataset.id);
        if (item) playVideo(item);
      });
    });

    const heroInfos = document.querySelectorAll(".hero-info-btn");
    heroInfos.forEach(btn => {
      btn.addEventListener("click", () => {
        const item = window.MOCK_DATA.items.find(i => i.id === btn.dataset.id);
        if (item) openDetails(item);
      });
    });

    state.carouselIndex = 0;
    state.carouselTimer = setInterval(rotateCarousel, 6000);
  }

  function setCarouselSlide(index) {
    state.carouselIndex = index;
    heroTrack.style.transform = `translateX(-${index * 100}%)`;
    
    const dots = document.querySelectorAll(".indicator-dot");
    dots.forEach((dot, idx) => {
      if (idx === index) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  function rotateCarousel() {
    const totalSlides = heroTrack.children.length;
    if (totalSlides > 0) {
      let nextIndex = (state.carouselIndex + 1) % totalSlides;
      setCarouselSlide(nextIndex);
    }
  }

  // --- RENDER CONTENT SHELVES ---
  function renderShelves() {
    const items = getSortedItems();

    // 1. Popular Cartoons shelf
    const popularItems = items.filter(item => item.category === "Popular Cartoons");
    renderShelfRow(popularItems, "row-trending", "horizontal");

    // 2. Magical Movies
    const magicMovies = items.filter(item => item.category === "Magical Movies" || item.type === "movie");
    renderShelfRow(magicMovies, "row-top-movies", "vertical");

    // 3. Learn & Play
    const learningItems = items.filter(item => item.category === "Learn & Play" || item.genres.includes("Learning"));
    renderShelfRow(learningItems, "row-regional", "horizontal");

    // 4. Live Cartoon Games
    const liveGames = items.filter(item => item.type === "sports");
    renderShelfRow(liveGames, "row-sports-live", "horizontal");
  }

  function renderShelfRow(itemsList, rowId, styleType) {
    const rowEl = document.getElementById(rowId);
    rowEl.innerHTML = "";

    if (itemsList.length === 0) {
      rowEl.parentElement.parentElement.style.display = "none";
      return;
    } else {
      rowEl.parentElement.parentElement.style.display = "block";
    }

    itemsList.forEach(item => {
      const card = document.createElement("div");
      card.className = styleType === "vertical" ? "card-vertical" : "card-horizontal";
      card.dataset.id = item.id;
      
      const ratingMarkup = item.rating === "LIVE" ? `<span class="card-rating-live">LIVE GAME</span>` : `<span class="card-rating-badge">★ ${item.rating}</span>`;
      
      card.innerHTML = `
        <div class="card-inner" style="background-image: url('${styleType === 'vertical' ? item.poster : item.backdrop}');">
          <div class="card-metadata">
            <div class="card-tag">${item.hub.toUpperCase()}</div>
            <div class="card-title">${item.title}</div>
            <div class="card-details-row">
              ${ratingMarkup}
              <span>${item.year}</span>
              <span>${item.duration || item.liveScore?.time || ""}</span>
            </div>
          </div>
        </div>
      `;

      card.addEventListener("click", () => openDetails(item));
      rowEl.appendChild(card);
    });
  }

  // --- RENDER GRID TABS ---
  function renderCategoryGrid(type, containerId) {
    const container = document.getElementById(containerId);
    container.innerHTML = "";
    
    const items = getSortedItems().filter(item => item.type === type);

    items.forEach(item => {
      const cardWrap = document.createElement("div");
      cardWrap.className = "grid-card-wrap";
      cardWrap.innerHTML = `
        <div class="card-horizontal" data-id="${item.id}">
          <div class="card-inner" style="background-image: url('${item.backdrop}');">
            <div class="card-metadata">
              <div class="card-tag">${item.hub.toUpperCase()}</div>
              <div class="card-title">${item.title}</div>
              <div class="card-details-row">
                <span class="card-rating-badge">★ ${item.rating}</span>
                <span>${item.year}</span>
                <span>${item.duration}</span>
              </div>
            </div>
          </div>
        </div>
      `;
      cardWrap.querySelector(".card-horizontal").addEventListener("click", () => openDetails(item));
      container.appendChild(cardWrap);
    });
  }

  // Games Scoreboard Grid
  function renderSportsGrid() {
    const container = document.getElementById("grid-sports");
    container.innerHTML = "";
    
    const games = window.MOCK_DATA.items.filter(item => item.type === "sports");
    
    const liveMatch = games.find(g => g.rating === "LIVE");
    if (liveMatch) {
      document.getElementById("live-ticker-wrap").style.display = "flex";
      document.getElementById("ticker-team-a").textContent = `${liveMatch.liveScore.teamA}`;
      document.getElementById("ticker-team-b").textContent = `${liveMatch.liveScore.teamB}`;
      document.getElementById("ticker-score-a").textContent = liveMatch.liveScore.teamAScore;
      document.getElementById("ticker-score-b").textContent = liveMatch.liveScore.teamBScore;
      document.getElementById("ticker-match-time").textContent = `${liveMatch.liveScore.sport} - ${liveMatch.liveScore.time}`;
      
      const tickerBtn = document.getElementById("ticker-watch-live-btn");
      const newTickerBtn = tickerBtn.cloneNode(true);
      tickerBtn.parentNode.replaceChild(newTickerBtn, tickerBtn);
      newTickerBtn.addEventListener("click", () => playVideo(liveMatch));
    } else {
      document.getElementById("live-ticker-wrap").style.display = "none";
    }

    games.forEach(item => {
      const cardWrap = document.createElement("div");
      cardWrap.className = "grid-card-wrap";
      cardWrap.innerHTML = `
        <div class="card-horizontal" data-id="${item.id}">
          <div class="card-inner" style="background-image: url('${item.backdrop}');">
            <div class="card-metadata">
              <div class="card-tag">GAMES</div>
              <div class="card-title">${item.title}</div>
              <div class="card-details-row">
                <span class="card-rating-live">LIVE</span>
                <span>${item.year}</span>
                <span>${item.liveScore ? item.liveScore.time : "Highlights"}</span>
              </div>
            </div>
          </div>
        </div>
      `;
      cardWrap.querySelector(".card-horizontal").addEventListener("click", () => openDetails(item));
      container.appendChild(cardWrap);
    });
  }

  // Watchlist Favorites Renders
  function renderWatchlistTab() {
    const container = document.getElementById("grid-watchlist");
    container.innerHTML = "";

    const items = window.MOCK_DATA.items.filter(item => state.watchlist.includes(item.id));

    if (items.length === 0) {
      watchlistEmptyState.style.display = "flex";
      container.style.display = "none";
      return;
    }

    watchlistEmptyState.style.display = "none";
    container.style.display = "grid";

    items.forEach(item => {
      const cardWrap = document.createElement("div");
      cardWrap.className = "grid-card-wrap";
      cardWrap.innerHTML = `
        <div class="card-horizontal" data-id="${item.id}">
          <div class="card-inner" style="background-image: url('${item.backdrop}');">
            <div class="card-metadata">
              <div class="card-tag">${item.hub.toUpperCase()}</div>
              <div class="card-title">${item.title}</div>
              <div class="card-details-row">
                <span class="card-rating-badge">★ ${item.rating}</span>
                <span>${item.year}</span>
                <span>${item.duration}</span>
              </div>
            </div>
          </div>
        </div>
      `;
      cardWrap.querySelector(".card-horizontal").addEventListener("click", () => openDetails(item));
      container.appendChild(cardWrap);
    });
  }

  // --- FUZZY SEARCH SUGGESTIONS ---
  function triggerSearch(query) {
    if (!query) {
      searchPanel.classList.remove("active");
      return;
    }

    const items = getSortedItems();
    const results = items.filter(item => {
      const queryLower = query.toLowerCase();
      const matchTitle = item.title.toLowerCase().includes(queryLower);
      const matchGenre = item.genres.some(g => g.toLowerCase().includes(queryLower));
      const matchHub = item.hub.toLowerCase().includes(queryLower);
      const matchCast = item.cast ? item.cast.some(c => c.name.toLowerCase().includes(queryLower)) : false;
      return matchTitle || matchGenre || matchHub || matchCast;
    });

    renderSearchResults(results);
  }

  function renderSearchResults(results) {
    searchPanel.innerHTML = "";
    
    if (results.length === 0) {
      searchPanel.innerHTML = `<div style="padding: 10px; color: var(--text-muted); font-size: 0.85rem;">No cartoons found. Try other keywords!</div>`;
      searchPanel.classList.add("active");
      return;
    }

    searchPanel.classList.add("active");
    results.slice(0, 5).forEach(item => {
      const itemEl = document.createElement("div");
      itemEl.className = "search-result-item";
      itemEl.innerHTML = `
        <img src="${item.poster}" class="search-result-poster">
        <div class="search-result-info">
          <span class="search-result-title">${item.title}</span>
          <span class="search-result-meta">${item.hub.toUpperCase()} • ★ ${item.rating} • ${item.year}</span>
        </div>
      `;
      itemEl.addEventListener("click", () => {
        searchPanel.classList.remove("active");
        searchBox.value = "";
        openDetails(item);
      });
      searchPanel.appendChild(itemEl);
    });
  }

  // --- DETAILS OVERLAY MODAL ---
  function openDetails(item) {
    state.currentMovie = item;
    
    detailsModal.classList.add("active");
    
    modalBannerImg.style.backgroundImage = `url('${item.backdrop}')`;
    modalTitleText.textContent = item.title;
    modalRatingBadge.textContent = item.rating === "LIVE" ? "LIVE GAME" : `★ ${item.rating}`;
    modalYearText.textContent = item.year;
    modalDurationText.textContent = item.duration || item.liveScore?.time || "";
    modalTypeBadge.textContent = item.hub.toUpperCase();
    modalDescText.textContent = item.description;

    updateWatchlistButtonState();

    // Characters list row
    modalCastRow.innerHTML = "";
    if (item.cast && item.cast.length > 0) {
      item.cast.forEach(actor => {
        const actorCard = document.createElement("div");
        actorCard.className = "cast-card";
        actorCard.innerHTML = `
          <img src="${actor.photo}" class="cast-avatar">
          <div class="cast-name">${actor.name}</div>
          <div class="cast-character">${actor.character}</div>
        `;
        modalCastRow.appendChild(actorCard);
      });
    } else {
      modalCastRow.innerHTML = `<div style="color: var(--text-muted); font-size: 0.85rem;">Character spotlights coming soon!</div>`;
    }

    // Episodes list for Cartoon Series
    modalEpisodesList.innerHTML = "";
    if (item.type === "show" && item.episodes && item.episodes.length > 0) {
      modalSidePanel.style.display = "block";
      sidePanelTitle.textContent = "Episodes";
      
      item.episodes.forEach(ep => {
        const epCard = document.createElement("div");
        epCard.className = "episode-card";
        epCard.innerHTML = `
          <div class="episode-thumbnail-dummy">EP ${ep.ep}</div>
          <div class="episode-details">
            <div class="episode-title-row">
              <span class="episode-title">${ep.title}</span>
              <span class="episode-duration">${ep.duration}</span>
            </div>
            <span class="episode-desc">${ep.description}</span>
          </div>
        `;
        epCard.addEventListener("click", () => {
          detailsModal.classList.remove("active");
          playVideo(item);
        });
        modalEpisodesList.appendChild(epCard);
      });
    } else if (item.type === "sports") {
      modalSidePanel.style.display = "block";
      sidePanelTitle.textContent = "Obstacle Details";
      modalEpisodesList.innerHTML = `
        <div style="background: rgba(255,255,255,0.02); border-radius: var(--border-radius-md); padding: 16px; font-size: 0.85rem; color: var(--text-muted); line-height: 1.5;">
          <strong>Location:</strong> Balloon Valley Arena<br>
          <strong>Commentator:</strong> Olaf ⛄<br>
          <strong>Tournament:</strong> Grand Balloon Cup Final
        </div>
      `;
    } else {
      // Related magic items
      modalSidePanel.style.display = "block";
      sidePanelTitle.textContent = "More Magical Stories";
      
      const related = window.MOCK_DATA.items.filter(i => i.id !== item.id && i.type === item.type).slice(0, 2);
      related.forEach(rel => {
        const relCard = document.createElement("div");
        relCard.className = "episode-card";
        relCard.innerHTML = `
          <div class="episode-thumbnail-dummy" style="background-image: url('${rel.backdrop}'); background-size: cover; width: 90px;"></div>
          <div class="episode-details">
            <div class="episode-title-row">
              <span class="episode-title">${rel.title}</span>
            </div>
            <span class="episode-desc">${rel.genres.join(", ")} • ★ ${rel.rating}</span>
          </div>
        `;
        relCard.addEventListener("click", () => {
          openDetails(rel);
        });
        modalEpisodesList.appendChild(relCard);
      });
    }
  }

  function updateWatchlistButtonState() {
    const isWatchlist = state.watchlist.includes(state.currentMovie.id);
    if (isWatchlist) {
      modalWatchlistIcon.innerHTML = `<use href="#icon-check"></use>`;
      modalWatchlistText.textContent = "In Favorites";
      modalWatchlistBtn.style.color = "var(--color-accent-pink)";
      modalWatchlistBtn.style.borderColor = "var(--color-accent-pink)";
    } else {
      modalWatchlistIcon.innerHTML = `<use href="#icon-plus"></use>`;
      modalWatchlistText.textContent = "Save to Favorites";
      modalWatchlistBtn.style.color = "var(--text-main)";
      modalWatchlistBtn.style.borderColor = "rgba(255,255,255,0.15)";
    }
  }

  function toggleWatchlist() {
    const movieId = state.currentMovie.id;
    const index = state.watchlist.indexOf(movieId);
    
    if (index > -1) {
      state.watchlist.splice(index, 1);
    } else {
      state.watchlist.push(movieId);
    }
    
    localStorage.setItem(`auraplay_kids_watchlist_${state.activeProfile.id}`, JSON.stringify(state.watchlist));
    updateWatchlistButtonState();
    
    if (state.activeTab === "watchlist") {
      renderWatchlistTab();
    }
  }

  // --- KIDS CUSTOM VIDEO PLAYER ---
  function playVideo(item) {
    state.currentMovie = item;
    playerVideoTitle.textContent = item.title;
    
    videoEl.querySelector("source").src = item.videoUrl;
    videoEl.load();
    
    playerModal.classList.add("active");
    
    videoEl.play();
    updatePlayPauseButton(true);
    
    videoEl.volume = state.videoPlayer.previousVolume;
    updateVolumeSlider(state.videoPlayer.previousVolume);

    state.videoPlayer.xrayActive = false;
    xrayPanelToggle.classList.remove("active");
    xrayDrawer.classList.remove("active");
    
    xraySceneActors.innerHTML = "";
    xraySceneMusic.innerHTML = "";
    xraySceneTrivia.innerHTML = "";
    pauseXrayStrip.classList.remove("active");
  }

  function closeVideoPlayer() {
    videoEl.pause();
    playerModal.classList.remove("active");
    
    if (document.fullscreenElement) {
      document.exitFullscreen();
    }
  }

  // Pause play modifiers
  function togglePlayPause() {
    if (videoEl.paused || videoEl.ended) {
      videoEl.play();
      updatePlayPauseButton(true);
    } else {
      videoEl.pause();
      updatePlayPauseButton(false);
    }
  }

  function updatePlayPauseButton(isPlaying) {
    if (isPlaying) {
      playPauseIcon.innerHTML = `<path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/>`;
      pauseXrayStrip.classList.remove("active");
    } else {
      playPauseIcon.innerHTML = `<use href="#icon-play"></use>`;
      showPauseXrayStrip(); // Show Character Spotlight when paused
    }
  }

  function showPauseXrayStrip() {
    if (!state.currentMovie.xray) return;
    
    const currTime = videoEl.currentTime;
    const activeScene = state.currentMovie.xray.find(scene => 
      currTime >= scene.timestampStart && currTime <= scene.timestampEnd
    );
    
    if (activeScene && activeScene.actors.length > 0) {
      pauseXrayStripRow.innerHTML = "";
      
      activeScene.actors.forEach(actor => {
        const actorCard = document.createElement("div");
        actorCard.className = "xray-actor-item";
        actorCard.style.padding = "8px 16px";
        actorCard.innerHTML = `
          <img src="${actor.photo}" class="xray-actor-img" style="width: 36px; height: 36px;">
          <div>
            <div style="font-family: var(--font-display); font-size: 0.85rem; font-weight: 600;">${actor.name}</div>
            <div style="font-size: 0.75rem; color: var(--text-muted);">${actor.character}</div>
          </div>
        `;
        pauseXrayStripRow.appendChild(actorCard);
      });
      pauseXrayStrip.classList.add("active");
    }
  }

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  }

  function handleVideoTimeupdate() {
    const cur = videoEl.currentTime;
    const dur = videoEl.duration || 0;
    
    const percentage = (cur / dur) * 100;
    seekbarProgress.style.width = `${percentage}%`;
    
    playerTimeDisplay.textContent = `${formatTime(cur)} / ${formatTime(dur)}`;
    
    syncXrayTimeline(cur);
  }

  // --- DYNAMIC LYRICS AND DID-YOU-KNOW SYNC ---
  function syncXrayTimeline(currentTime) {
    if (!state.currentMovie.xray) {
      xrayPanelToggle.style.display = "none";
      return;
    }
    
    xrayPanelToggle.style.display = "flex";
    
    const activeScene = state.currentMovie.xray.find(scene => 
      currentTime >= scene.timestampStart && currentTime <= scene.timestampEnd
    );

    if (activeScene) {
      xrayPanelToggle.style.borderColor = "var(--color-accent-pink)";
      
      // Who's On Screen?
      xraySceneActors.innerHTML = "";
      if (activeScene.actors.length > 0) {
        activeScene.actors.forEach(actor => {
          const item = document.createElement("div");
          item.className = "xray-actor-item";
          item.innerHTML = `
            <img src="${actor.photo}" class="xray-actor-img">
            <div>
              <div style="font-family: var(--font-display); font-size: 0.9rem; font-weight: 600;">${actor.name}</div>
              <div style="font-size: 0.75rem; color: var(--text-muted);">${actor.character}</div>
            </div>
          `;
          xraySceneActors.appendChild(item);
        });
      } else {
        xraySceneActors.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted);">Marlin or Nemo swimming around!</div>`;
      }

      // Sing-Along lyrics block
      if (activeScene.sceneMusic) {
        xraySceneMusic.style.display = "flex";
        xraySceneMusic.innerHTML = `
          <div class="music-note-icon">🎵</div>
          <div>
            <div class="xray-music-title" style="color: var(--color-accent-pink);">${activeScene.sceneMusic.title}</div>
            <div class="xray-music-artist" style="font-size: 0.85rem; font-weight: 600; margin-top: 4px;">${activeScene.trivia}</div>
          </div>
        `;
      } else {
        xraySceneMusic.style.display = "none";
      }

      // Did You Know learning facts
      if (activeScene.trivia) {
        xraySceneTrivia.style.display = "block";
        xraySceneTrivia.innerHTML = `
          <div style="font-family: var(--font-display); color: var(--color-accent); font-weight: 600; margin-bottom: 6px;">💡 LEARN FACT</div>
          <span>${activeScene.trivia}</span>
        `;
      } else {
        xraySceneTrivia.style.display = "none";
      }
      
    } else {
      xrayPanelToggle.style.borderColor = "rgba(255, 82, 123, 0.4)";
      xraySceneActors.innerHTML = `<div style="font-size: 0.85rem; color: var(--text-muted);">Enjoy the Cartoon!</div>`;
      xraySceneMusic.style.display = "none";
      xraySceneTrivia.innerHTML = `
        <div style="font-family: var(--font-display); color: var(--color-accent); font-weight: 600; margin-bottom: 6px;">✨ Sing & Learn</div>
        <span>Watch the cartoon timeline to unlock sing-along lyrics and did-you-know learning facts!</span>
      `;
    }
  }

  function handleSeek(e) {
    const rect = seekbarControl.getBoundingClientRect();
    const pos = (e.clientX - rect.left) / rect.width;
    videoEl.currentTime = pos * videoEl.duration;
  }

  function toggleMute() {
    if (videoEl.muted) {
      videoEl.muted = false;
      state.videoPlayer.isMuted = false;
      updateVolumeSlider(state.videoPlayer.previousVolume);
      playerVolumeIcon.innerHTML = `<use href="#icon-volume-up"></use>`;
    } else {
      videoEl.muted = true;
      state.videoPlayer.isMuted = true;
      updateVolumeSlider(0);
      playerVolumeIcon.innerHTML = `<use href="#icon-volume-off"></use>`;
    }
  }

  function handleVolumeChange(e) {
    const rect = volumeSlider.getBoundingClientRect();
    let val = (e.clientX - rect.left) / rect.width;
    val = Math.max(0, Math.min(1, val));
    
    videoEl.volume = val;
    videoEl.muted = false;
    state.videoPlayer.previousVolume = val;
    state.videoPlayer.isMuted = val === 0;
    
    updateVolumeSlider(val);
    
    if (val === 0) {
      playerVolumeIcon.innerHTML = `<use href="#icon-volume-off"></use>`;
    } else {
      playerVolumeIcon.innerHTML = `<use href="#icon-volume-up"></use>`;
    }
  }

  function updateVolumeSlider(value) {
    volumeSliderProgress.style.width = `${value * 100}%`;
  }

  function toggleFullscreen() {
    const container = document.getElementById("player-container-el");
    if (!document.fullscreenElement) {
      container.requestFullscreen().then(() => {
        state.videoPlayer.isFullscreen = true;
        playerFullscreenIcon.innerHTML = `<use href="#icon-fullscreen-exit"></use>`;
      }).catch(err => {
        console.error("Fullscreen error", err);
      });
    } else {
      document.exitFullscreen().then(() => {
        state.videoPlayer.isFullscreen = false;
        playerFullscreenIcon.innerHTML = `<use href="#icon-fullscreen"></use>`;
      });
    }
  }

  function toggleXrayDrawer() {
    state.videoPlayer.xrayActive = !state.videoPlayer.xrayActive;
    
    if (state.videoPlayer.xrayActive) {
      xrayPanelToggle.classList.add("active");
      xrayDrawer.classList.add("active");
      playerControlsOverlay.classList.add("active");
    } else {
      xrayPanelToggle.classList.remove("active");
      xrayDrawer.classList.remove("active");
      playerControlsOverlay.classList.remove("active");
    }
  }

  // --- EVENT HANDLERS ---
  function setupEventListeners() {
    sidebarMenu.forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const tab = item.dataset.tab;
        switchTab(tab);
      });
    });

    const hubCards = document.querySelectorAll(".hub-card");
    hubCards.forEach(card => {
      card.addEventListener("click", () => {
        const hubId = card.dataset.hub;
        
        if (hubId === "learn") {
          // Open learn content on learning tab
          switchTab("sports");
        } else if (hubId === "anime") {
          // Open cartoons tab
          switchTab("shows");
        } else {
          // Open Disney/Pixar on Magic Movies tab
          switchTab("movies");
        }
      });
    });

    openProfilesBtn.addEventListener("click", () => {
      profileModal.classList.remove("hidden");
    });
    
    manageProfilesCloseBtn.addEventListener("click", () => {
      profileModal.classList.add("hidden");
    });

    profileCards.forEach(card => {
      card.addEventListener("click", () => {
        switchProfile(card.dataset.profileId);
      });
    });

    searchBox.addEventListener("input", (e) => {
      triggerSearch(e.target.value.trim());
    });

    document.addEventListener("click", (e) => {
      if (!searchBox.contains(e.target) && !searchPanel.contains(e.target)) {
        searchPanel.classList.remove("active");
      }
    });

    closeDetailsBtn.addEventListener("click", () => {
      detailsModal.classList.remove("active");
    });

    modalPlayBtn.addEventListener("click", () => {
      detailsModal.classList.remove("active");
      playVideo(state.currentMovie);
    });

    modalWatchlistBtn.addEventListener("click", () => {
      toggleWatchlist();
    });

    playerPlayBtn.addEventListener("click", togglePlayPause);
    videoEl.addEventListener("click", togglePlayPause);
    videoEl.addEventListener("timeupdate", handleVideoTimeupdate);
    seekbarControl.addEventListener("click", handleSeek);
    
    playerVolumeBtn.addEventListener("click", toggleMute);
    volumeSlider.addEventListener("click", handleVolumeChange);
    
    playerFullscreenBtn.addEventListener("click", toggleFullscreen);
    playerBackBtn.addEventListener("click", closeVideoPlayer);
    
    playerRewindBtn.addEventListener("click", () => {
      videoEl.currentTime = Math.max(0, videoEl.currentTime - 10);
    });
    
    playerForwardBtn.addEventListener("click", () => {
      videoEl.currentTime = Math.min(videoEl.duration, videoEl.currentTime + 10);
    });

    xrayPanelToggle.addEventListener("click", toggleXrayDrawer);

    const nextButtons = document.querySelectorAll(".shelf-nav-btn.nav-btn-next");
    const prevButtons = document.querySelectorAll(".shelf-nav-btn.nav-btn-prev");

    nextButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const row = btn.parentElement.querySelector(".shelf-row");
        row.scrollBy({ left: 340, behavior: 'smooth' });
      });
    });

    prevButtons.forEach(btn => {
      btn.addEventListener("click", () => {
        const row = btn.parentElement.querySelector(".shelf-row");
        row.scrollBy({ left: -340, behavior: 'smooth' });
      });
    });

    detailsModal.addEventListener("click", (e) => {
      if (e.target === detailsModal) {
        detailsModal.classList.remove("active");
      }
    });
  }

});
