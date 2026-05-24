// ===== Body parts data: health benefits of quitting smoking per organ =====
const BODY_PARTS = {
  brain: {
    title: "Brain",
    subtitle: "Sharper mind, lower stroke risk",
    icon: "🧠",
    label: "Brain",
    benefits: [
      "Nicotine receptors begin returning to normal within weeks, reducing cravings.",
      "Risk of stroke drops to that of a non-smoker within 5–15 years.",
      "Improved oxygen delivery sharpens focus, memory, and reaction time.",
      "Lower risk of dementia and cognitive decline later in life.",
      "Better mood regulation as dopamine levels stabilize naturally."
    ],
    timeline: [
      { when: "2 weeks", what: "Brain chemistry begins rebalancing" },
      { when: "3 months", what: "Cravings and irritability decrease sharply" },
      { when: "5 years", what: "Stroke risk halves" },
      { when: "15 years", what: "Stroke risk equals a non-smoker's" }
    ]
  },
  mouth: {
    title: "Mouth & Throat",
    subtitle: "Fresher breath, restored senses",
    icon: "👄",
    label: "Mouth & Throat",
    benefits: [
      "Sense of taste and smell return within 48 hours — food becomes flavorful again.",
      "Risk of mouth, throat, and esophageal cancer drops by 50% within 5 years.",
      "Gum disease and tooth loss risk decreases significantly.",
      "Breath, teeth, and tongue stain dramatically improve.",
      "Reduced inflammation in the throat — fewer sore throats and infections."
    ],
    timeline: [
      { when: "48 hours", what: "Taste and smell start returning" },
      { when: "1 year", what: "Gum tissue begins healing" },
      { when: "5 years", what: "Oral cancer risk cut in half" },
      { when: "10 years", what: "Risk approaches non-smoker levels" }
    ]
  },
  lungs: {
    title: "Lungs",
    subtitle: "Breathe deep, breathe clean",
    icon: "🫁",
    label: "Lungs",
    benefits: [
      "Cilia in the lungs regrow, clearing mucus and reducing infection risk.",
      "Lung capacity improves up to 30% within 1–9 months.",
      "Coughing, wheezing, and shortness of breath decrease dramatically.",
      "Risk of lung cancer drops by 50% after 10 years smoke-free.",
      "Lower risk of COPD, emphysema, and chronic bronchitis progression."
    ],
    timeline: [
      { when: "2 weeks", what: "Lung function starts improving" },
      { when: "1–9 months", what: "Coughing and breathlessness ease" },
      { when: "1 year", what: "Lung function 30% better" },
      { when: "10 years", what: "Lung cancer risk halved" }
    ]
  },
  heart: {
    title: "Heart",
    subtitle: "Stronger beat, cleaner arteries",
    icon: "❤️",
    label: "Heart",
    benefits: [
      "Heart rate and blood pressure drop within 20 minutes of your last cigarette.",
      "Carbon monoxide leaves your blood within 12 hours — oxygen levels normalize.",
      "Risk of heart attack drops sharply within 24 hours.",
      "Risk of coronary heart disease cut in half after 1 year.",
      "After 15 years, risk of heart disease matches a non-smoker."
    ],
    timeline: [
      { when: "20 minutes", what: "Heart rate drops" },
      { when: "12 hours", what: "Carbon monoxide leaves blood" },
      { when: "1 year", what: "Heart disease risk cut 50%" },
      { when: "15 years", what: "Risk equals a non-smoker" }
    ]
  },
  stomach: {
    title: "Stomach & Digestion",
    subtitle: "Healed lining, better digestion",
    icon: "🌀",
    label: "Stomach",
    benefits: [
      "Risk of stomach ulcers decreases as stomach acid normalizes.",
      "Lower risk of stomach, pancreatic, and colorectal cancers.",
      "Acid reflux and heartburn typically improve within weeks.",
      "Better nutrient absorption — more energy from the same meals.",
      "Improved gut microbiome diversity, supporting overall immunity."
    ],
    timeline: [
      { when: "1 month", what: "Stomach lining begins healing" },
      { when: "6 months", what: "Ulcer risk decreases significantly" },
      { when: "10 years", what: "Pancreatic cancer risk drops" }
    ]
  },
  liver: {
    title: "Liver",
    subtitle: "Detoxified and regenerating",
    icon: "🍃",
    label: "Liver",
    benefits: [
      "Liver begins clearing nicotine and toxins within hours of quitting.",
      "Reduced risk of fatty liver disease and liver inflammation.",
      "Better medication metabolism — many drugs work as intended again.",
      "Lower risk of liver cancer (smokers face up to 50% higher risk).",
      "Liver regenerates remarkably — function improves within months."
    ],
    timeline: [
      { when: "72 hours", what: "Nicotine fully clears the body" },
      { when: "3 months", what: "Liver enzymes normalize" },
      { when: "5 years", what: "Liver cancer risk drops" }
    ]
  },
  skin: {
    title: "Skin",
    subtitle: "Younger glow, faster healing",
    icon: "✨",
    label: "Skin",
    benefits: [
      "Blood flow to skin improves within weeks — natural color returns.",
      "Collagen production increases, reducing wrinkles and sagging.",
      "Wounds heal up to 25% faster.",
      "Lower risk of psoriasis, eczema flare-ups, and skin cancer.",
      "Skin loses its grey, dull tone and regains a healthy glow."
    ],
    timeline: [
      { when: "2 weeks", what: "Circulation to skin improves" },
      { when: "1 month", what: "Skin tone visibly brightens" },
      { when: "1 year", what: "Wrinkles slow noticeably" }
    ]
  },
  blood: {
    title: "Blood & Circulation",
    subtitle: "Flowing free, oxygen-rich",
    icon: "🩸",
    label: "Circulation",
    benefits: [
      "Blood thickness and clotting risk drop within weeks.",
      "Circulation in hands and feet improves by 30% within 2–12 weeks.",
      "Risk of deep vein thrombosis (DVT) and blood clots falls.",
      "Cold hands and feet warm up as small vessels reopen.",
      "Walking, exercising, and physical activity become much easier."
    ],
    timeline: [
      { when: "2 weeks", what: "Circulation begins improving" },
      { when: "3 months", what: "Cold extremities resolve" },
      { when: "1 year", what: "Risk of clots drops significantly" }
    ]
  },
  hands: {
    title: "Hands & Fingers",
    subtitle: "Clean nails, steady grip",
    icon: "🖐️",
    label: "Hands",
    benefits: [
      "Yellow stains on fingers and nails fade as new tissue grows.",
      "Improved circulation eliminates cold, numb fingertips.",
      "Tremors and shaky hands (a nicotine side effect) stop.",
      "Grip strength and dexterity improve with better oxygenation.",
      "Lower risk of Buerger's disease (a smoking-related vascular condition)."
    ],
    timeline: [
      { when: "1 week", what: "Tremors subside" },
      { when: "2 weeks", what: "Warmth returns to fingertips" },
      { when: "6 months", what: "Nail stains fully grow out" }
    ]
  },
  eyes: {
    title: "Eyes",
    subtitle: "Clearer vision, brighter whites",
    icon: "👁️",
    label: "Eyes",
    benefits: [
      "Risk of macular degeneration (a leading cause of blindness) drops sharply.",
      "Lower risk of cataracts — smokers are 2x more likely to develop them.",
      "Eye whites brighten as inflammation decreases.",
      "Dry eyes and irritation from smoke exposure resolve.",
      "Better night vision as retinal blood flow improves."
    ],
    timeline: [
      { when: "1 month", what: "Eye irritation clears" },
      { when: "1 year", what: "Night vision improves" },
      { when: "10 years", what: "Cataract risk normalizes" }
    ]
  },
  bones: {
    title: "Bones",
    subtitle: "Denser, stronger structure",
    icon: "🦴",
    label: "Bones",
    benefits: [
      "Bone density loss slows, then stabilizes.",
      "Lower risk of osteoporosis and hip fractures, especially after 60.",
      "Fractures heal faster — bone-forming cells work better without nicotine.",
      "Reduced back pain (smokers have higher rates of spinal disc issues).",
      "Better calcium absorption supports lifelong skeletal health."
    ],
    timeline: [
      { when: "3 months", what: "Calcium absorption improves" },
      { when: "1 year", what: "Bone density loss slows" },
      { when: "10 years", what: "Fracture risk drops" }
    ]
  },
  immune: {
    title: "Immune System",
    subtitle: "Stronger defenses",
    icon: "🛡️",
    label: "Immune System",
    benefits: [
      "White blood cell count normalizes within weeks.",
      "Fewer colds, flu, and respiratory infections.",
      "Vaccinations work more effectively.",
      "Wound healing accelerates by up to 25%.",
      "Lower chronic inflammation — the root cause of many diseases."
    ],
    timeline: [
      { when: "2 weeks", what: "White cells start to recover" },
      { when: "3 months", what: "Infection frequency drops" },
      { when: "1 year", what: "Immune function near normal" }
    ]
  }
};

const QUOTES = [
  "Quitting smoking is the single best thing you can do for your health.",
  "Every cigarette you don't smoke is a victory.",
  "Your body has incredible powers of healing — you just have to give it a chance.",
  "The best time to quit was yesterday. The next best time is right now.",
  "You are stronger than any craving. It will pass — you will remain.",
  "Healing isn't linear, but every smoke-free hour is progress.",
  "The lungs you save might be the ones that hike a mountain at 70.",
  "Don't put another cigarette to your lips, and you've already won the next 5 minutes."
];

// ===== DOM refs =====
const bodySvg = document.getElementById('bodySvg');
const floatingLabel = document.getElementById('floatingLabel');
const infoDefault = document.getElementById('infoDefault');
const infoDetail = document.getElementById('infoDetail');
const infoIcon = document.getElementById('infoIcon');
const infoTitle = document.getElementById('infoTitle');
const infoSubtitle = document.getElementById('infoSubtitle');
const infoBenefits = document.getElementById('infoBenefits');
const infoTimeline = document.getElementById('infoTimeline');
const stage = document.querySelector('.body-stage');

// ===== Hover & click logic =====
const parts = document.querySelectorAll('.part');
let activePart = null;
let hoverTimer = null;

parts.forEach(p => {
  p.addEventListener('mouseenter', (e) => {
    const key = p.dataset.part;
    const data = BODY_PARTS[key];
    if (!data) return;
    floatingLabel.textContent = data.label;
    floatingLabel.classList.add('show');
    // Highlight all parts that share the same data-part key (some organs are multi-shape)
    document.querySelectorAll(`.part[data-part="${key}"]`).forEach(x => x.classList.add('active'));
    showDetail(key);
  });

  p.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    floatingLabel.style.left = (e.clientX - rect.left) + 'px';
    floatingLabel.style.top  = (e.clientY - rect.top)  + 'px';
  });

  p.addEventListener('mouseleave', () => {
    floatingLabel.classList.remove('show');
    document.querySelectorAll(`.part[data-part="${p.dataset.part}"]`).forEach(x => x.classList.remove('active'));
    // small delay so flicking between two shapes of same organ doesn't reset
    clearTimeout(hoverTimer);
    hoverTimer = setTimeout(() => {
      if (!document.querySelector('.part:hover')) showDefault();
    }, 250);
  });

  // Touch / click — pin the panel
  p.addEventListener('click', (e) => {
    e.stopPropagation();
    const key = p.dataset.part;
    showDetail(key);
    activePart = key;
  });
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.part')) {
    activePart = null;
  }
});

function showDetail(key) {
  const data = BODY_PARTS[key];
  if (!data) return;

  infoDefault.hidden = true;
  infoDetail.hidden = false;
  // restart fade animation
  infoDetail.style.animation = 'none';
  void infoDetail.offsetWidth;
  infoDetail.style.animation = '';

  infoIcon.textContent = data.icon;
  infoTitle.textContent = data.title;
  infoSubtitle.textContent = data.subtitle;

  infoBenefits.innerHTML = data.benefits.map(b => `
    <div class="benefit">
      <div class="benefit-check">✓</div>
      <div class="benefit-text">${b}</div>
    </div>
  `).join('');

  if (data.timeline && data.timeline.length) {
    infoTimeline.innerHTML = `
      <div class="timeline-title">Recovery timeline</div>
      <div class="timeline-list">
        ${data.timeline.map(t => `
          <div class="timeline-item">
            <div class="timeline-when">${t.when}</div>
            <div class="timeline-what">${t.what}</div>
          </div>
        `).join('')}
      </div>
    `;
  } else {
    infoTimeline.innerHTML = '';
  }
}

function showDefault() {
  if (activePart) return; // a part is pinned via click
  infoDefault.hidden = false;
  infoDetail.hidden = true;
}

// ===== Quit tracker =====
const quitDateInput = document.getElementById('quitDate');
const daysNum  = document.getElementById('daysNum');
const hoursNum = document.getElementById('hoursNum');
const cigsNum  = document.getElementById('cigsNum');
const moneyNum = document.getElementById('moneyNum');

// Configurable assumptions (could expose as settings)
const CIGS_PER_DAY = 20;        // typical pack
const COST_PER_PACK = 8;        // USD-ish

const savedQuit = localStorage.getItem('quitDate');
if (savedQuit) quitDateInput.value = savedQuit;

quitDateInput.addEventListener('change', () => {
  localStorage.setItem('quitDate', quitDateInput.value);
  updateTracker();
});

function updateTracker() {
  if (!quitDateInput.value) {
    daysNum.textContent = '0';
    hoursNum.textContent = '0';
    cigsNum.textContent = '0';
    moneyNum.textContent = '$0';
    return;
  }
  const start = new Date(quitDateInput.value);
  const now = new Date();
  const diffMs = Math.max(0, now - start);
  const totalHours = Math.floor(diffMs / (1000 * 60 * 60));
  const days = Math.floor(totalHours / 24);
  const hours = totalHours % 24;

  const cigsAvoided = Math.floor((diffMs / (1000 * 60 * 60 * 24)) * CIGS_PER_DAY);
  const moneySaved = (cigsAvoided / CIGS_PER_DAY) * COST_PER_PACK;

  daysNum.textContent = days.toLocaleString();
  hoursNum.textContent = hours;
  cigsNum.textContent = cigsAvoided.toLocaleString();
  moneyNum.textContent = '$' + moneySaved.toFixed(0).toLocaleString();
}

updateTracker();
setInterval(updateTracker, 60_000);

// ===== Quote rotator =====
const quoteEl = document.getElementById('quote');
document.getElementById('newQuoteBtn').addEventListener('click', () => {
  let next;
  do {
    next = QUOTES[Math.floor(Math.random() * QUOTES.length)];
  } while (`"${next}"` === quoteEl.textContent && QUOTES.length > 1);
  quoteEl.style.opacity = 0;
  setTimeout(() => {
    quoteEl.textContent = `"${next}"`;
    quoteEl.style.transition = 'opacity 0.4s ease';
    quoteEl.style.opacity = 1;
  }, 180);
});

// Initial random quote
quoteEl.textContent = `"${QUOTES[Math.floor(Math.random() * QUOTES.length)]}"`;
