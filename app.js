(() => {
  const data = window.TRIP_DATA;
  const imagePath = (name) => `assets/images/${name}.webp`;
  const icons = {
    plane: '<path d="m3 16 18-8-7 8 1 5-2 1-3-5-5 2-2-1Z"/><path d="m10 14-4-4-3-1 2-2 5 1"/>',
    car: '<path d="m5 16-1-5 2-5h12l2 5-1 5M4 11h16M7 16v2m10-2v2"/><circle cx="8" cy="14" r="1"/><circle cx="16" cy="14" r="1"/>',
    food: '<path d="M7 3v7m-3-7v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 3-2 7 0 9h3V3h-3Zm0 9v9"/>',
    dessert: '<path d="M6 10h12l-1 10H7L6 10Zm2-3a4 4 0 0 1 8 0M4 10h16M9 14h.01M15 16h.01"/>',
    bed: '<path d="M4 20V9l8-5 8 5v11M8 20v-7h8v7M2 20h20"/>',
    walk: '<circle cx="13" cy="4" r="2"/><path d="m7 21 3-6m6 6-3-6-1-4-3 3H5m7-3 3 3h4"/>',
    camera: '<path d="M4 7h4l2-3h4l2 3h4v13H4V7Z"/><circle cx="12" cy="13" r="4"/>',
    beach: '<path d="M3 18c3-2 5 2 8 0s5 2 10 0M3 22c3-2 5 2 8 0s5 2 10 0M13 14 5 5a8 8 0 0 1 14 0l-6 9Zm0 0v5"/>',
    sight: '<path d="M3 21h18M5 18h14M6 18V9m4 9V9m4 9V9m4 9V9M3 9h18L12 3 3 9Z"/>',
    firework: '<path d="m12 3 1.5 5.5L19 10l-5.5 1.5L12 17l-1.5-5.5L5 10l5.5-1.5L12 3Zm7 12 .7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15Z"/>',
    pin: '<path d="M20 10c0 6-8 11-8 11S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V4H4v12h4"/>',
    route: '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h3a3 3 0 0 0 3-3V9a3 3 0 0 1 3-3"/>',
    check: '<path d="m5 12 4 4L19 6"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.sight}</svg>`;
  const mapUrl = (keyword) => `https://uri.amap.com/search?keyword=${encodeURIComponent(keyword)}&callnative=1`;
  const mapButton = (keyword) => `<a class="button secondary" href="${mapUrl(keyword)}" target="_blank" rel="noopener noreferrer">${icon('pin')}导航</a>`;
  const copyButton = (text, label = '复制地址') => `<button class="button secondary" type="button" data-copy="${text.replaceAll('"', '&quot;')}">${icon('copy')}${label}</button>`;

  const dayTabs = document.getElementById('day-tabs');
  const dayPanels = document.getElementById('day-panels');
  dayTabs.innerHTML = data.days.map((day, index) => `
    <button class="day-tab ${index === 0 ? 'active' : ''}" type="button" data-day="${day.id}" aria-selected="${index === 0}">
      <span>${day.number} · ${day.weekday}</span><strong>${day.date}</strong><small>${day.lunar}</small>
    </button>`).join('');

  dayPanels.innerHTML = data.days.map((day, index) => `
    <article class="day-panel ${index === 0 ? 'active' : ''}" id="${day.id}" data-panel="${day.id}" ${index !== 0 ? 'aria-hidden="true"' : ''}>
      <div class="day-panel-layout">
        <div class="day-cover">
          <img ${index === 0 ? 'src' : 'data-src'}="${imagePath(day.image)}" alt="${day.alt}" loading="${index === 0 ? 'eager' : 'lazy'}">
          <div class="day-cover-content">
            <span class="day-number">${day.number} / ${day.date} / ${day.lunar} / ${day.city}</span>
            <h3>${day.title}</h3><p>${day.subtitle}</p>
            <div class="day-meta"><span>${day.stay}</span><span>${day.pace}</span></div>
          </div>
        </div>
        <div class="day-route">${icon('route')}<div><strong>今日路线</strong><span>${day.route}</span></div></div>
        <div class="day-alert">${day.notice}</div>
        <div class="timeline">
          ${day.timeline.map((item) => `
            <div class="timeline-item">
              <time class="timeline-time">${item.time}</time>
              <span class="timeline-icon">${icon(item.icon)}</span>
              <div class="timeline-content">
                <h4>${item.title}</h4><p>${item.text}</p>
                ${item.meal ? `<p class="meal-note">${item.meal}</p>` : ''}
                ${item.tags ? `<div class="tags">${item.tags.map((tag) => `<span class="tag">${tag}</span>`).join('')}</div>` : ''}
                ${item.nav || item.link ? `<div class="action-row">${item.nav ? mapButton(item.nav) : ''}${item.link ? `<a class="button" href="${item.link}">查看烟花执行卡 →</a>` : ''}</div>` : ''}
              </div>
            </div>`).join('')}
        </div>
        <div class="day-photos">
          ${day.photos.map((photo) => `<button class="photo-button" type="button" data-image="${photo.asset}" data-caption="${photo.caption}"><img data-src="${imagePath(photo.asset)}" alt="${photo.caption}" loading="lazy"><span>${photo.caption}</span></button>`).join('')}
        </div>
        <div class="day-footer"><strong>${day.stay}</strong><span>${day.pace}</span></div>
      </div>
    </article>`).join('');

  function loadImage(image) {
    if (!image.dataset.src) return;
    image.src = image.dataset.src;
    delete image.dataset.src;
  }

  function openDay(id, updateHash = true) {
    if (!data.days.some((day) => day.id === id)) return;
    document.querySelectorAll('.day-tab').forEach((button) => {
      const active = button.dataset.day === id;
      button.classList.toggle('active', active);
      button.setAttribute('aria-selected', String(active));
      if (active) button.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    });
    document.querySelectorAll('.day-panel').forEach((panel) => {
      const active = panel.dataset.panel === id;
      panel.classList.toggle('active', active);
      panel.setAttribute('aria-hidden', String(!active));
      if (active) panel.querySelectorAll('img[data-src]').forEach(loadImage);
    });
    if (updateHash) history.replaceState(null, '', `#${id}`);
  }
  dayTabs.addEventListener('click', (event) => {
    const button = event.target.closest('[data-day]');
    if (button) openDay(button.dataset.day);
  });
  document.addEventListener('click', (event) => {
    const trigger = event.target.closest('[data-open-day]');
    if (trigger) {
      event.preventDefault();
      openDay(trigger.dataset.openDay);
      document.getElementById('itinerary').scrollIntoView({ behavior: 'smooth' });
    }
  });

  const restaurantList = document.getElementById('restaurant-list');
  restaurantList.innerHTML = data.foods.map((food) => `
    <details class="restaurant-card" data-city="${food.city}">
      <summary>
        <div>
          <div class="restaurant-title"><h3>${food.name}</h3><span class="restaurant-type">${food.type}</span></div>
          <div class="restaurant-meta">${food.city} · ${food.area}｜${food.price}</div>
          <div class="restaurant-dishes">推荐｜${food.dishes}</div>
        </div><span class="restaurant-plus">＋</span>
      </summary>
      <div class="restaurant-detail">
        <p><strong>地址</strong>｜${food.address}</p><p><strong>怎么点</strong>｜${food.tip}</p>
        <div class="restaurant-actions">${mapButton(`${food.name} ${food.city === '南澳岛' ? '南澳县' : food.city}`)}${copyButton(food.address)}<a class="source-mini" href="${food.source}" target="_blank" rel="noopener noreferrer">资料来源 ↗</a></div>
      </div>
    </details>`).join('');

  const foodCount = document.getElementById('food-count');
  function filterFood(city) {
    let count = 0;
    document.querySelectorAll('.restaurant-card').forEach((card) => {
      const visible = city === '全部' || card.dataset.city === city;
      card.hidden = !visible;
      if (visible) count += 1;
    });
    foodCount.textContent = `${count}家主备`;
    document.querySelectorAll('#food-filters button').forEach((button) => button.classList.toggle('active', button.dataset.city === city));
  }
  document.getElementById('food-filters').addEventListener('click', (event) => {
    const button = event.target.closest('[data-city]');
    if (button) filterFood(button.dataset.city);
  });
  filterFood('全部');

  document.getElementById('hotel-list').innerHTML = data.hotels.map((hotel) => `
    <article class="hotel-card">
      <span class="hotel-night">${hotel.night} · ${hotel.city}</span><h3>${hotel.name}</h3>
      <p class="hotel-full">${hotel.full}</p><p class="hotel-address">${hotel.address}</p><p class="hotel-note">${hotel.note}</p>
      <div class="action-row">${mapButton(hotel.full)}${copyButton(hotel.address)}</div>
    </article>`).join('');

  const checklist = [
    ['南澳入岛预约已办理', '核对车牌、02.08入岛日期和通行窗口；保存预约截图。'],
    ['主选餐厅已确认春节营业', '同时确认12人座位、宝宝椅和至少一家备选。'],
    ['官塘烟花点位已双重确认', '许可零售点＋安全空地；了解2027临时规定。'],
    ['两个航班已复核', 'MU2883与9C8633时刻、航站楼、春秋行李额。'],
    ['17座左右送机车已预约', '02.11 13:15酒店上车，婴儿车与行李计入空间。'],
    ['幼儿用品已收齐', '安全座椅、轻便婴儿车、常用药、隔音耳罩。']
  ];
  const checklistRoot = document.getElementById('trip-checklist');
  let savedChecks = [];
  try { savedChecks = JSON.parse(localStorage.getItem('chaoshan-checks-v1') || '[]'); } catch (_) { savedChecks = []; }
  checklistRoot.innerHTML = checklist.map((item, index) => `
    <label class="check-item"><input type="checkbox" data-check="${index}" ${savedChecks.includes(index) ? 'checked' : ''}>
      <span class="custom-check">${icon('check')}</span><span class="check-text"><strong>${item[0]}</strong><small>${item[1]}</small></span>
    </label>`).join('');
  function updateChecks() {
    const checked = [...checklistRoot.querySelectorAll('input:checked')].map((input) => Number(input.dataset.check));
    document.getElementById('check-progress').textContent = `${checked.length} / ${checklist.length}`;
    try { localStorage.setItem('chaoshan-checks-v1', JSON.stringify(checked)); } catch (_) { /* private browsing */ }
  }
  checklistRoot.addEventListener('change', updateChecks);
  document.getElementById('reset-checklist').addEventListener('click', () => {
    checklistRoot.querySelectorAll('input').forEach((input) => { input.checked = false; });
    updateChecks();
    showToast('勾选已重置');
  });
  updateChecks();

  const lightbox = document.getElementById('lightbox');
  const lightboxImage = lightbox.querySelector('img');
  const lightboxCaption = lightbox.querySelector('p');
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-image]');
    if (!button) return;
    lightboxImage.src = imagePath(button.dataset.image);
    lightboxImage.alt = button.dataset.caption || '行程图片';
    lightboxCaption.textContent = button.dataset.caption || '';
    if (typeof lightbox.showModal === 'function') lightbox.showModal();
    else lightbox.setAttribute('open', '');
  });
  lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
  lightbox.addEventListener('click', (event) => { if (event.target === lightbox) lightbox.close(); });

  let toastTimer;
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
    } catch (_) {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      textarea.remove();
    }
    showToast('已复制，可粘贴使用');
  }
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-copy]');
    if (button) copyText(button.dataset.copy);
  });

  async function shareGuide() {
    const shareData = {
      title: '潮汕，慢慢吃｜三家春节旅行指南',
      text: '2027.02.07—02.11，汕头·南澳岛·潮州，12人的5天4晚美食慢游。',
      url: location.href.split('#')[0]
    };
    if (navigator.share) {
      try { await navigator.share(shareData); return; } catch (error) { if (error.name === 'AbortError') return; }
    }
    await copyText(`${shareData.title}\n${shareData.text}\n${shareData.url}`);
  }
  document.getElementById('share-button').addEventListener('click', shareGuide);
  document.getElementById('footer-share').addEventListener('click', shareGuide);

  const departure = new Date('2027-02-07T00:00:00+08:00');
  const returnDate = new Date('2027-02-12T00:00:00+08:00');
  const now = new Date();
  const countdown = document.getElementById('countdown');
  if (now < departure) countdown.textContent = `距出发还有 ${Math.ceil((departure - now) / 86400000)} 天 · 收藏这份指南，出发前再看一次`;
  else if (now < returnDate) countdown.textContent = '旅途进行中 · 点日期查看今日安排';
  else countdown.textContent = '山海有回味 · 这份指南留作三家的旅行纪念';

  const sections = [...document.querySelectorAll('#itinerary, #food, #fireworks, #stay, #tips')];
  const navLinks = [...document.querySelectorAll('.bottom-nav a')];
  let navTicking = false;
  function updateBottomNav() {
    const marker = window.innerHeight * .36;
    let current = sections[0];
    sections.forEach((section) => {
      if (section.getBoundingClientRect().top <= marker) current = section;
    });
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`));
    navTicking = false;
  }
  window.addEventListener('scroll', () => {
    if (!navTicking) {
      navTicking = true;
      requestAnimationFrame(updateBottomNav);
    }
  }, { passive: true });
  updateBottomNav();

  const creditNames = {
    park: '汕头小公园', bridge: '南澳大桥与长山尾灯塔', bay: '青澳湾', natural: '北回归线自然之门',
    lighthouse: '三囱崖灯塔', guangji: '潮州广济桥', kaiyuan: '潮州开元寺', 'thai-temple': '潮州泰佛殿',
    beef: '潮汕牛肉火锅', seafood: '南澳海味', 'lu-goose': '潮州卤鹅', oyster: '蚝烙', foodstreet: '汕头美食',
    yamunian: '潮州甜汤', guotiao: '潮汕粿条汤', changfen: '潮汕肠粉', fruits: '甘草水果', fireworks: '春节烟花', hero: '首页组合图'
  };
  fetch('assets/images/sources.json')
    .then((response) => response.ok ? response.json() : [])
    .then((credits) => {
      document.getElementById('image-credits').innerHTML = credits.filter((credit) => credit.source_page).map((credit) => {
        const key = credit.asset.split('/').pop().replace('.webp', '');
        return `<a href="${credit.source_page}" target="_blank" rel="noopener noreferrer">${creditNames[key] || key}｜图片来源 ↗</a>`;
      }).join('');
    })
    .catch(() => { document.getElementById('image-credits').textContent = '图片原始出处记录见项目 assets/images/sources.json。'; });

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        loadImage(entry.target);
        imageObserver.unobserve(entry.target);
      });
    }, { rootMargin: '320px 0px' });
    document.querySelectorAll('img[data-src]').forEach((image) => imageObserver.observe(image));
  } else {
    document.querySelectorAll('img[data-src]').forEach(loadImage);
  }

  const hash = location.hash.slice(1);
  if (data.days.some((day) => day.id === hash)) openDay(hash, false);
  else if (now >= departure && now < returnDate) {
    const today = data.days.find((day) => {
      const [, month, date] = day.date.match(/(\d+)\.(\d+)/);
      return Number(month) === now.getMonth() + 1 && Number(date) === now.getDate() && now.getFullYear() === 2027;
    });
    if (today) openDay(today.id, false);
  }
})();
