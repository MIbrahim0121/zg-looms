// ZGHighLevelDevs Loom Videos Showcase logic

// Default sample video URL used if local video is not yet present
const DEFAULT_SAMPLE_VIDEO = "https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4";
// Initial Video Data based on user screenshot
const videoData = [
  {
    id: "Redirect article",
    title: "Redirect Article and Create New pages",
    category: "Redirect",
    level: "Beginner",
    duration: "5 min",
    // durationSeconds: 115,
    videoUrl: "https://www.loom.com/share/cdd28c15b43446ad825fffa4498f23ef", // User can upload to videos/new-lead.mp4
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="19" y1="8" x2="19" y2="14"></line><line x1="22" y1="11" x2="16" y2="11"></line></svg>`
  },
  {
    id: "Redirecting btns",
    title: "Redirecting Follow Buttons",
    category: "Redirect",
    level: "Beginner",
    duration: "2m 7s",
    // durationSeconds: 127,
    videoUrl: "https://www.loom.com/share/8b682cde60284facb406a41844033b29",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><line x1="9" y1="17" x2="15" y2="7"></line></svg>`
  },
  {
    id: "Editing code",
    title: "Editing two code sections in website",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 44s",
    durationSeconds: 104,
    videoUrl: "https://www.loom.com/share/4915ae7e2ec64283b2748d9c44d50068",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>`
  },
  {
    id: "Edit article",
    title: "How to edit Articles",
    category: "Editing",
    level: "Beginner",
    duration: "3m 39s",
    durationSeconds: 219,
    videoUrl: "https://www.loom.com/share/ad945750911a44d8ade9d09df0e31479",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M9 16l2 2 4-4"></path></svg>`
  },
  {
    id: "Edit article",
    title: "How to Add Code Boxes and Links",
    category: "Editing",
    level: "Beginner",
    duration: "3m 39s",
    durationSeconds: 219,
    videoUrl: "https://www.loom.com/share/357de1995e7441749ad8ceda61c3a253",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line><path d="M9 16l2 2 4-4"></path></svg>`
  },
  {
    id: "Add media files",
    title: "Add Media Files to QR Codes",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/0116ed50a9644b63ab61cc9e5a3bd75c",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  {
    id: "How to Edit Hyperlinked and Edit Home Clone Page",
    title: "How to Edit Hyperlinked and Edit Home Clone Page",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/a1a60dbf32a14b41af3186fabff775b0",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  {
    id: "How to Edit Articles Page",
    title: "How to Edit Articles Page",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/f8a0bb8604044cc4a90dfbdbc3b715d3",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  {
    id: "Edit About Us Page Without Coding",
    title: "Edit About Us Page Without Coding",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/d3c09d130528403e855c56c5c26e54b8",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  {
    id: "Editing the Contact Page Without Code",
    title: "Editing the Contact Page Without Code",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/09e60509cca84779ba30f423be2367d5",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  {
    id: "Editing Archive and Library Page",
    title: "Editing Archive and Library Page",
    category: "Editing",
    level: "Intermediate",
    duration: "1m 26s",
    durationSeconds: 70,
    videoUrl: "https://www.loom.com/share/54c8a09347a24cec80f94ab72bf65c1d",
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><line x1="17" y1="11" x2="22" y2="16"></line><line x1="22" y1="11" x2="17" y2="16"></line></svg>`
  },
  // {
  //   id: "site-visit-booked",
  //   title: "Site Visit Booked",
  //   category: "Bookings",
  //   level: "Intermediate",
  //   duration: "1m 39s",
  //   durationSeconds: 99,
  //   videoUrl: "videos/site-visit-booked.mp4",
  //   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2a8 8 0 0 0-8 8c0 5.25 8 12 8 12s8-6.75 8-12a8 8 0 0 0-8-8z"></path><circle cx="12" cy="10" r="3"></circle></svg>`
  // },
  // {
  //   id: "quote-sent",
  //   title: "Quote Sent – Quote Lost – Quote FollowUp",
  //   category: "Quotes",
  //   level: "Advanced",
  //   duration: "3m 28s",
  //   durationSeconds: 208,
  //   videoUrl: "videos/quote-sent.mp4",
  //   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>`
  // },
  // {
  //   id: "quote-won",
  //   title: "Quote Won",
  //   category: "Quotes",
  //   level: "Intermediate",
  //   duration: "0m 50s",
  //   durationSeconds: 50,
  //   videoUrl: "videos/quote-won.mp4",
  //   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="7"></circle><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"></polyline></svg>`
  // },
  // {
  //   id: "job-in-progress",
  //   title: "Job In Progress – Job Completed",
  //   category: "Jobs",
  //   level: "Advanced",
  //   duration: "1m 27s",
  //   durationSeconds: 87,
  //   videoUrl: "videos/job-in-progress.mp4",
  //   icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path></svg>`
  // }
];

// App State
let activeFilter = "All";
let searchQuery = "";

// Elements
const cardsGrid = document.getElementById("cardsGrid");
const filtersTabs = document.getElementById("filtersTabs");
const searchInput = document.getElementById("searchInput");
const statsModules = document.getElementById("statsModules");
const statsDuration = document.getElementById("statsDuration");
const videoModal = document.getElementById("videoModal");
const modalVideoPlayer = document.getElementById("modalVideoPlayer");
const modalTitle = document.getElementById("modalTitle");
const closeModalBtn = document.getElementById("closeModalBtn");
let filterButtons = [];

// Initialize application
document.addEventListener("DOMContentLoaded", () => {
  renderCards();
  setupFilters();
  setupSearch();
  setupModal();
});

function matchesActiveFilter(video, filterValue) {
  if (filterValue === "All") return true;

  const normalizedFilter = filterValue.toLowerCase();
  const category = (video.category || "").toLowerCase();
  const id = (video.id || "").toLowerCase();

  return category === normalizedFilter || id === normalizedFilter || category.includes(normalizedFilter) || id.includes(normalizedFilter);
}

function isLoomLink(url) {
  return /(^|\.)loom\.com\//i.test(url || "");
}

// Render the grid of cards
function renderCards() {
  cardsGrid.innerHTML = "";

  // Filter videoData
  const filteredData = videoData.filter(video => {
    const matchesFilter = matchesActiveFilter(video, activeFilter);
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (video.category || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (video.id || "").toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.level.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Update statistics based on dynamic rendering
  updateStats(filteredData);

  if (filteredData.length === 0) {
    cardsGrid.innerHTML = `
      <div class="no-results">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="no-results-icon">
          <circle cx="12" cy="12" r="10"></circle><line x1="8" y1="12" x2="16" y2="12"></line>
        </svg>
        <p>No video guides match your search terms.</p>
      </div>
    `;
    return;
  }

  filteredData.forEach(video => {
    const card = document.createElement("div");
    card.className = "video-card";
    
    // Add custom borders based on level or category for high aesthetic value
    card.setAttribute("data-category", video.category.toLowerCase());
    card.setAttribute("data-level", video.level.toLowerCase());
    const previewLabel = isLoomLink(video.videoUrl) ? "Open Loom video" : "Plays Local video";

    card.innerHTML = `
      <div class="card-header">
        <div class="badge-group">
          <span class="badge badge-category badge-${video.category.toLowerCase()}">${video.category.toUpperCase()}</span>
          <span class="badge badge-level"><span class="level-indicator level-${video.level.toLowerCase()}"></span>${video.level}</span>
        </div>
        <div class="card-icon">
          ${video.icon}
        </div>
      </div>
      
      <h3 class="card-title">${video.title}</h3>
      
      <div class="video-preview-container" onclick="openVideoPlayer('${video.title}', '${video.videoUrl}')">
        <div class="play-btn-circle">
          <svg viewBox="0 0 24 24" fill="currentColor" class="play-icon">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        </div>
        <div class="waveform-animation">
          <span class="bar bar-1"></span>
          <span class="bar bar-2"></span>
          <span class="bar bar-3"></span>
          <span class="bar bar-4"></span>
          <span class="bar bar-5"></span>
        </div>
        <span class="plays-label">${previewLabel}</span>
      </div>
      
      <div class="card-footer">
        <span class="duration-tag">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="duration-icon">
            <circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline>
          </svg>
          ${video.duration}
        </span>
      </div>
    `;
    cardsGrid.appendChild(card);
  });
}

// Update Statistics dynamically
function updateStats(dataList) {
  // Modules count
  statsModules.textContent = `${dataList.length} ${dataList.length === 1 ? 'Stage' : 'Stages'}`;

  // Total Duration Calculation
  const totalSeconds = dataList.reduce((acc, curr) => acc + curr.durationSeconds, 0);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  
  if (totalSeconds > 0) {
    statsDuration.textContent = `${minutes} mins ${seconds} secs`;
  } else {
    statsDuration.textContent = `0 mins 0 secs`;
  }
}

function buildFilterOptions() {
  const options = ["All"];
  const seen = new Set(options);

  videoData.forEach(video => {
    const category = video.category?.trim();
    if (category && !seen.has(category)) {
      seen.add(category);
      options.push(category);
    }
  });

  return options;
}

// Set up Category Filtering tabs
function setupFilters() {
  const filterOptions = buildFilterOptions();
  filtersTabs.innerHTML = "";
  filterButtons = [];

  filterOptions.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = `filter-btn${index === 0 ? " active" : ""}`;
    button.setAttribute("data-filter", option);
    button.setAttribute("role", "tab");
    button.setAttribute("aria-selected", index === 0 ? "true" : "false");
    button.textContent = option;

    button.addEventListener("click", () => {
      filterButtons.forEach(btn => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-selected", "true");
      activeFilter = button.getAttribute("data-filter");
      renderCards();
    });

    filtersTabs.appendChild(button);
    filterButtons.push(button);
  });
}

// Set up Search inputs
function setupSearch() {
  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderCards();
  });
}

// Setup Lightbox Modal actions
function setupModal() {
  closeModalBtn.addEventListener("click", closeVideoPlayer);
  
  // Close on outer click
  videoModal.addEventListener("click", (e) => {
    if (e.target === videoModal) {
      closeVideoPlayer();
    }
  });

  // Close on ESC keypress
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && videoModal.classList.contains("active")) {
      closeVideoPlayer();
    }
  });
}

// Open Lightbox Video Player
function openVideoPlayer(title, url) {
  if (isLoomLink(url)) {
    window.location.href = url;
    return;
  }

  modalTitle.textContent = title;
  
  // Create dynamic source
  const source = document.createElement("source");
  source.src = url;
  source.type = "video/mp4";
  
  // Error handling if local file isn't uploaded yet - fall back to sample
  const fallbackSource = document.createElement("source");
  fallbackSource.src = DEFAULT_SAMPLE_VIDEO;
  fallbackSource.type = "video/mp4";

  modalVideoPlayer.innerHTML = "";
  modalVideoPlayer.appendChild(source);
  modalVideoPlayer.appendChild(fallbackSource);
  
  videoModal.classList.add("active");
  modalVideoPlayer.load();
  modalVideoPlayer.play().catch(error => {
    console.log("Autoplay blocked or video error: ", error);
  });
}

// Close Lightbox Video Player
function closeVideoPlayer() {
  videoModal.classList.remove("active");
  modalVideoPlayer.pause();
  modalVideoPlayer.innerHTML = "";
}
