// ── NAVBAR SCROLL ─────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveNav();
});

// ── HAMBURGER ──────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('nav-links');
hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  hamburger.classList.toggle('open');
});
navLinks.querySelectorAll('.nav-link').forEach(l => l.addEventListener('click', () => {
  navLinks.classList.remove('open');
}));

// ── ACTIVE NAV LINK ────────────────────────────────────
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const scrollY  = window.scrollY + 80;
  sections.forEach(s => {
    const top = s.offsetTop, h = s.offsetHeight;
    const link = document.querySelector(`.nav-link[href="#${s.id}"]`);
    if (link) link.classList.toggle('active', scrollY >= top && scrollY < top + h);
  });
}

// ── DUPLICATE TICKER FOR SEAMLESS LOOP ─────────────────
(function() {
  const track = document.getElementById('ticker-track');
  track.innerHTML += track.innerHTML;
})();

// ── FORECAST DATA ──────────────────────────────────────
const forecastData = [
  { day:'Today',  icon:'🌤️', hi:28, lo:19, rain:20 },
  { day:'Tue',    icon:'⛅', hi:26, lo:18, rain:35 },
  { day:'Wed',    icon:'🌧️', hi:22, lo:16, rain:80 },
  { day:'Thu',    icon:'🌦️', hi:24, lo:17, rain:55 },
  { day:'Fri',    icon:'🌤️', hi:27, lo:18, rain:15 },
  { day:'Sat',    icon:'☀️', hi:30, lo:20, rain:5  },
  { day:'Sun',    icon:'☀️', hi:31, lo:21, rain:5  },
];
const fgrid = document.getElementById('forecast-grid');
forecastData.forEach(d => {
  fgrid.innerHTML += `<div class="forecast-day">
    <div class="fd-day">${d.day}</div>
    <div class="fd-icon">${d.icon}</div>
    <div class="fd-temp-high">${d.hi}°</div>
    <div class="fd-temp-low">${d.lo}°</div>
    <div class="fd-rain">💧${d.rain}%</div>
  </div>`;
});

// ── SCHEMES DATA ───────────────────────────────────────
const schemes = [
  { tag:'subsidy', color:'#10b981', icon:'🌾', name:'PM-KISAN', desc:'Direct income support of ₹6,000/year in three equal installments directly to farmers\' bank accounts.', benefit:'₹6,000 / Year', link:'#' },
  { tag:'insurance', color:'#3b82f6', icon:'🛡️', name:'PMFBY – Crop Insurance', desc:'Comprehensive crop insurance against natural calamities, pests and diseases at subsidised premiums.', benefit:'Up to 100% Loss Coverage', link:'#' },
  { tag:'subsidy', color:'#f59e0b', icon:'💧', name:'PMKSY – Water Mission', desc:'50% subsidy on drip and sprinkler irrigation equipment to promote water-efficient farming.', benefit:'50% Subsidy', link:'#' },
  { tag:'loan', color:'#8b5cf6', icon:'💳', name:'Kisan Credit Card', desc:'Flexible credit for crop production, post-harvest expenses, and allied activities at 4% interest.', benefit:'Loan up to ₹3 Lakh @ 4%', link:'#' },
  { tag:'technology', color:'#06b6d4', icon:'☀️', name:'PM-Kusum Yojana', desc:'90% subsidy on solar-powered irrigation pumps to reduce electricity dependency and farming costs.', benefit:'90% Subsidy on Solar Pumps', link:'#' },
  { tag:'subsidy', color:'#ef4444', icon:'🚜', name:'SMAM – Farm Machinery', desc:'50–80% subsidy on farm machinery for small and marginal farmers to mechanise agriculture.', benefit:'50–80% Machine Subsidy', link:'#' },
  { tag:'loan', color:'#14b8a6', icon:'🏦', name:'Agri Infrastructure Fund', desc:'₹1 lakh crore fund for post-harvest infra and community farming assets with 3% interest subvention.', benefit:'3% Interest Subvention', link:'#' },
  { tag:'technology', color:'#f97316', icon:'🌿', name:'PKVY – Organic Farming', desc:'₹50,000/hectare support over 3 years for farmers adopting certified organic farming practices.', benefit:'₹50,000 / Hectare', link:'#' },
  { tag:'insurance', color:'#ec4899', icon:'🌦️', name:'RWBCIS – Weather Insurance', desc:'Weather-based crop insurance using automated weather stations for objective assessment of losses.', benefit:'Rainfall Index Coverage', link:'#' },
];

const tagLabels = { subsidy:'Subsidy', insurance:'Insurance', loan:'Loan & Credit', technology:'Technology' };
const sgrid = document.getElementById('schemes-grid');

function renderSchemes(filter) {
  const list = filter === 'all' ? schemes : schemes.filter(s => s.tag === filter);
  sgrid.innerHTML = list.map(s => `
    <div class="scheme-card" style="--sc-color:${s.color}">
      <span class="scheme-tag" style="background:color-mix(in srgb,${s.color} 15%,white);color:${s.color}">${tagLabels[s.tag]}</span>
      <h3>${s.icon} ${s.name}</h3>
      <p>${s.desc}</p>
      <div class="scheme-benefit">🎁 ${s.benefit}</div><br/>
      <a href="${s.link}" class="scheme-apply-btn">Apply / Know More →</a>
    </div>`).join('');
}
renderSchemes('all');

document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderSchemes(btn.dataset.filter);
  });
});

// ── MARKET DATA ────────────────────────────────────────
const marketData = [
  { emoji:'🌾', name:'Wheat',      variety:'Sharbati',    mandi:'Amritsar',  state:'Punjab',       price:2350, msp:2275, trend:'up'     },
  { emoji:'🌽', name:'Rice (Paddy)',variety:'Basmati 1121',mandi:'Karnal',    state:'Haryana',      price:3800, msp:2300, trend:'up'     },
  { emoji:'🌱', name:'Soybean',    variety:'JS-335',      mandi:'Indore',    state:'Madhya Pradesh',price:4550, msp:4600, trend:'down'   },
  { emoji:'🧅', name:'Onion',      variety:'Nashik Red',  mandi:'Nashik',    state:'Maharashtra',  price:1850, msp:null,  trend:'stable' },
  { emoji:'🍅', name:'Tomato',     variety:'Hybrid',      mandi:'Pune',      state:'Maharashtra',  price:3200, msp:null,  trend:'up'     },
  { emoji:'🌿', name:'Cotton',     variety:'BT Cotton',   mandi:'Akola',     state:'Maharashtra',  price:6800, msp:7121, trend:'down'   },
  { emoji:'🟡', name:'Mustard',    variety:'Pusa Bold',   mandi:'Alwar',     state:'Rajasthan',    price:5450, msp:5650, trend:'stable' },
  { emoji:'🟤', name:'Chana',      variety:'Desi',        mandi:'Bikaner',   state:'Rajasthan',    price:5200, msp:5440, trend:'down'   },
  { emoji:'🌾', name:'Maize',      variety:'Yellow',      mandi:'Davangere', state:'Karnataka',    price:1950, msp:2090, trend:'up'     },
  { emoji:'🟢', name:'Moong Dal',  variety:'SML-668',     mandi:'Jaipur',    state:'Rajasthan',    price:7800, msp:8682, trend:'stable' },
];

const trendIcon  = { up:'↑ Rising', down:'↓ Falling', stable:'→ Stable' };
const trendClass = { up:'trend-up',   down:'trend-down',   stable:'trend-stable' };
const priceClass = { up:'price-up',   down:'price-down',   stable:'price-stable' };

function renderMarket(data) {
  const tbody = document.getElementById('market-tbody');
  tbody.innerHTML = data.map(r => `
    <tr>
      <td class="crop-name"><span class="crop-emoji">${r.emoji}</span>${r.name}</td>
      <td>${r.variety}</td>
      <td>${r.mandi}</td>
      <td>${r.state}</td>
      <td class="${priceClass[r.trend]}">₹${r.price.toLocaleString('en-IN')}</td>
      <td>${r.msp ? '₹'+r.msp.toLocaleString('en-IN') : '—'}</td>
      <td><span class="trend-badge ${trendClass[r.trend]}">${trendIcon[r.trend]}</span></td>
    </tr>`).join('');
}
renderMarket(marketData);

const search  = document.getElementById('crop-search');
const stateF  = document.getElementById('market-state-filter');
function filterMarket() {
  const q = search.value.toLowerCase();
  const s = stateF.value;
  renderMarket(marketData.filter(r =>
    r.name.toLowerCase().includes(q) &&
    (s === 'all' || r.state === s)
  ));
}
search.addEventListener('input', filterMarket);
stateF.addEventListener('change', filterMarket);

// ── CROP ADVISOR FORM ──────────────────────────────────
const cropRecs = {
  'Kharif (Jun–Oct)': {
    'Alluvial Soil':       [['🌾 Rice',      'High Yield Expected','₹35,000–50,000/acre'],['🌽 Maize','Medium Yield','₹18,000–28,000/acre'],['🌿 Sugarcane','Long Duration','₹60,000+/acre']],
    'Black (Regur) Soil':  [['🟡 Soybean','Excellent Fit','₹22,000–32,000/acre'],['🌻 Sunflower','Good Yield','₹18,000–25,000/acre'],['🌿 Cotton','Cash Crop','₹40,000–60,000/acre']],
    'default':             [['🌶️ Chilli','High Value Crop','₹50,000–80,000/acre'],['🥜 Groundnut','Oil Crop','₹25,000–35,000/acre'],['🌱 Moong','Quick Harvest','₹15,000–22,000/acre']],
  },
  'Rabi (Nov–Mar)': {
    'Alluvial Soil':       [['🌾 Wheat','Prime Season','₹28,000–40,000/acre'],['🟤 Chickpea','Low Water','₹18,000–26,000/acre'],['🌿 Mustard','Oil Crop','₹20,000–30,000/acre']],
    'Black (Regur) Soil':  [['🌾 Sorghum','Drought Tolerant','₹15,000–22,000/acre'],['🟤 Lentil','Protein Rich','₹18,000–24,000/acre'],['🌿 Safflower','Hardy Crop','₹14,000–20,000/acre']],
    'default':             [['🧅 Onion','High Demand','₹40,000–70,000/acre'],['🥔 Potato','Staple Crop','₹35,000–55,000/acre'],['🥕 Carrot','Quick Returns','₹30,000–45,000/acre']],
  },
  'default': {
    'default': [['🌿 Aloe Vera','Drought Tolerant','₹50,000–1,00,000/acre'],['🍈 Muskmelon','High Value','₹30,000–45,000/acre'],['🌽 Sweet Corn','Quick Cash','₹22,000–32,000/acre']],
  },
};

document.getElementById('advisor-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn    = document.getElementById('submit-btn');
  const btnTxt = document.getElementById('btn-text');
  const loader = document.getElementById('btn-loader');
  btnTxt.classList.add('hidden');
  loader.classList.remove('hidden');
  btn.disabled = true;

  setTimeout(() => {
    const season = document.getElementById('season').value;
    const soil   = document.getElementById('soil').value;
    const seasRecs = cropRecs[season] || cropRecs['default'];
    const recs = seasRecs[soil] || seasRecs['default'] || cropRecs['default']['default'];
    const container = document.getElementById('result-crops');
    container.innerHTML = recs.map((r, i) => `
      <div class="result-crop-item">
        <span class="rc-rank">#${i+1}</span>
        <div>
          <div class="rc-name">${r[0]}</div>
          <div class="rc-detail">${r[1]} &nbsp;|&nbsp; Est. Income: ${r[2]}</div>
        </div>
      </div>`).join('');
    document.getElementById('form-result').classList.remove('hidden');
    btnTxt.classList.remove('hidden');
    loader.classList.add('hidden');
    btn.disabled = false;
    document.getElementById('form-result').scrollIntoView({ behavior:'smooth', block:'nearest' });
  }, 2000);
});

// ── CONTACT FORM ───────────────────────────────────────
document.getElementById('contact-form').addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = '✅ Message Sent! We\'ll contact you soon.';
  btn.style.background = '#059669';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Message 📤';
    btn.style.background = '';
    btn.disabled = false;
    this.reset();
  }, 4000);
});

// ── INTERSECTION OBSERVER ANIMATIONS ──────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.feature-card, .scheme-card, .float-card, .contact-method').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(24px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});
