// ===== Image Data =====
const prefix = 'LINE_ALBUM_1130119小奈良休閒農場動展查核_260514_';

const animalCards = [
  { img: `${prefix}30.jpg`, title: '可愛雞群', desc: '農場裡的活潑雞群', badge: 'POPULAR' },
  { img: `${prefix}50.jpg`, title: '療癒小狗', desc: '溫馴可愛的毛小孩', badge: 'NEW' },
  { img: `${prefix}14.jpg`, title: '草地小鳥', desc: '自由漫步的鳥兒', badge: '' },
  { img: `${prefix}19.jpg`, title: '園區鹿群', desc: '溫馴的小鹿', badge: 'BEST' },
  { img: `${prefix}22.jpg`, title: '農場動物', desc: '多樣化的動物體驗', badge: '' },
  { img: `${prefix}23.jpg`, title: '動物近拍', desc: '近距離觀察', badge: '' },
  { img: `${prefix}27.jpg`, title: '園區巡禮', desc: '農場設施一覽', badge: '' },
  { img: `${prefix}44.jpg`, title: '動物照護', desc: '專業動物照護', badge: 'NEW' },
];

const birdCards = [
  { img: `${prefix}20.jpg`, title: '白腹錦雞', desc: '珍貴觀賞鳥類', badge: 'RARE' },
  { img: `${prefix}21.jpg`, title: '錦雞園區', desc: '美麗羽毛的驕傲', badge: '' },
  { img: `${prefix}15.jpg`, title: '鳥類棲息', desc: '自然生態環境', badge: '' },
  { img: `${prefix}16.jpg`, title: '禽鳥舍', desc: '寬敞的活動空間', badge: '' },
];

const farmCards = [
  { img: `${prefix}2.jpg`, title: '園區入口', desc: '歡迎光臨', badge: '' },
  { img: `${prefix}3.jpg`, title: '農場景觀', desc: '綠意盎然', badge: '' },
  { img: `${prefix}4.jpg`, title: '設施查核', desc: '安全第一', badge: '' },
  { img: `${prefix}6.jpg`, title: '飼養環境', desc: '整潔的動物居所', badge: '' },
  { img: `${prefix}7.jpg`, title: '飼料管理', desc: '營養均衡的飲食', badge: '' },
  { img: `${prefix}8.jpg`, title: '環境清潔', desc: '定期消毒維護', badge: '' },
  { img: `${prefix}9.jpg`, title: '安全圍欄', desc: '動物安全保障', badge: '' },
  { img: `${prefix}10.jpg`, title: '紀錄檢查', desc: '詳實記錄管理', badge: '' },
];

const instaImages = [];
for (let i = 25; i <= 39; i++) {
  instaImages.push(`${prefix}${i}.jpg`);
}

// ===== All gallery images for lightbox =====
const allImages = [];
[...animalCards, ...birdCards, ...farmCards].forEach(c => allImages.push(c.img));
instaImages.forEach(img => allImages.push(img));

let lightboxIndex = 0;

// ===== Render Product Cards =====
function renderCards(containerId, cards) {
  const grid = document.getElementById(containerId);
  if (!grid) return;
  grid.innerHTML = cards.map((card, i) => `
    <div class="product-card fade-in" onclick="openLightbox('${card.img}')">
      <div class="product-card-img">
        <img src="${card.img}" alt="${card.title}" loading="lazy">
        ${card.badge ? `<span class="product-card-badge ${card.badge === 'NEW' ? 'new' : card.badge === 'POPULAR' ? 'sale' : ''}">${card.badge}</span>` : ''}
        <div class="product-card-wishlist">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
        </div>
      </div>
      <div class="product-card-info">
        <div class="product-card-title">${card.title}</div>
        <div class="product-card-desc">${card.desc}</div>
      </div>
    </div>
  `).join('');
}

// ===== Render Instagram Grid =====
function renderInsta() {
  const grid = document.getElementById('instaGrid');
  if (!grid) return;
  grid.innerHTML = instaImages.slice(0, 10).map(img => `
    <div class="instagram-item" onclick="openLightbox('${img}')">
      <img src="${img}" alt="Gallery" loading="lazy">
    </div>
  `).join('');
}

// ===== Hero Carousel =====
let heroIndex = 0;
const heroTrack = document.getElementById('heroTrack');
const slides = document.querySelectorAll('.hero-slide');
const dotsContainer = document.getElementById('heroDots');

function initHero() {
  slides.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.className = `hero-dot${i === 0 ? ' active' : ''}`;
    dot.onclick = () => goToSlide(i);
    dotsContainer.appendChild(dot);
  });
  setInterval(() => heroSlide(1), 5000);
}

function goToSlide(i) {
  heroIndex = i;
  heroTrack.style.transform = `translateX(-${heroIndex * 100}%)`;
  document.querySelectorAll('.hero-dot').forEach((d, j) => d.classList.toggle('active', j === heroIndex));
}

window.heroSlide = function(dir) {
  heroIndex = (heroIndex + dir + slides.length) % slides.length;
  goToSlide(heroIndex);
};

// ===== Lightbox =====
window.openLightbox = function(src) {
  lightboxIndex = allImages.indexOf(src);
  if (lightboxIndex === -1) lightboxIndex = 0;
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeLightbox = function() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
};

window.lightboxNav = function(dir) {
  lightboxIndex = (lightboxIndex + dir + allImages.length) % allImages.length;
  document.getElementById('lightboxImg').src = allImages[lightboxIndex];
};

document.getElementById('lightbox').addEventListener('click', function(e) {
  if (e.target === this) closeLightbox();
});

document.addEventListener('keydown', function(e) {
  const lb = document.getElementById('lightbox');
  if (!lb.classList.contains('active')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') lightboxNav(-1);
  if (e.key === 'ArrowRight') lightboxNav(1);
});

// ===== Scroll Effects =====
const scrollTop = document.getElementById('scrollTop');
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
  scrollTop.classList.toggle('visible', window.scrollY > 400);
  header.classList.toggle('scrolled', window.scrollY > 10);
});

// ===== Intersection Observer for Fade-in =====
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

function observeFadeIns() {
  document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== Marquee =====
function initMarquee() {
  const text = '🌿 小奈良休閒農場 — 與動物零距離互動 — 親子同樂好去處 — 新北市最療癒的休閒農場 — 營業時間 AM 9:30 ~ PM 5:30 — 歡迎團體預約 — ';
  document.getElementById('marqueeText').textContent = text + text;
}

// ===== Category Filter =====
document.querySelectorAll('.category-pill').forEach(pill => {
  pill.addEventListener('click', () => {
    document.querySelectorAll('.category-pill').forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

// ===== Init =====
document.addEventListener('DOMContentLoaded', () => {
  renderCards('animalGrid', animalCards);
  renderCards('birdGrid', birdCards);
  renderCards('farmGrid', farmCards);
  renderInsta();
  initHero();
  initMarquee();
  observeFadeIns();
});
