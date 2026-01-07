const questionBank = {
  anime: [
    { id: 'naruto-rasengan', prompt: 'Which chakra nature powers Naruto\'s Rasengan evolution, the Rasenshuriken?', options: ['Wind Release', 'Fire Release', 'Lightning Release', 'Earth Release'], answer: 0 },
    { id: 'naruto-sannin', prompt: 'Who of these is NOT one of the Legendary Sannin?', options: ['Tsunade', 'Jiraiya', 'Orochimaru', 'Kakashi'], answer: 3 },
    { id: 'naruto-eye', prompt: 'Sharingan evolves into which dōjutsu in its final known form for Sasuke?', options: ['Byakugan', 'Rinnegan', 'Tenseigan', 'Ketsuryūgan'], answer: 1 },
    { id: 'naruto-akatsuki', prompt: 'Which Akatsuki pair captured the Seven-Tails jinchūriki?', options: ['Hidan & Kakuzu', 'Deidara & Sasori', 'Kisame & Itachi', 'Pain & Konan'], answer: 0 },
    { id: 'naruto-sage', prompt: 'Who taught Naruto how to use Sage Mode?', options: ['Kakashi', 'Jiraiya', 'Minato', 'Iruka'], answer: 1 },
    { id: 'jojo-phantom-blood', prompt: 'In Phantom Blood, what is the name of Jonathan Joestar\'s signature technique?', options: ['Hamon Overdrive', 'Sunlight Yellow Overdrive', 'Zoom Punch', 'Sendo Wave'], answer: 1 },
    { id: 'jojo-battle-tendency', prompt: 'In Battle Tendency, what is the name of Joseph Joestar\'s Stand-like ability?', options: ['Hermit Purple', 'Star Platinum', 'The World', 'Crazy Diamond'], answer: 0 },
    { id: 'jojo-stands', prompt: 'Jotaro Kujo\'s Stand Star Platinum is best known for which trait?', options: ['Long-range sniping', 'Time stopping', 'Healing allies', 'Explosive projectiles'], answer: 1 },
    { id: 'jojo-dio', prompt: 'Which item triggers Dio\'s time-stop ability in Stardust Crusaders?', options: ['A mask', 'A gemstone', 'His Stand The World', 'A tarot card'], answer: 2 },
    { id: 'jojo-egypt', prompt: 'Where does the final battle against DIO take place in Stardust Crusaders?', options: ['Rome', 'Tokyo', 'Cairo', 'New York'], answer: 2 },
    { id: 'jojo-diamond', prompt: 'In Diamond is Unbreakable, what is Josuke Higashikata\'s Stand called?', options: ['Star Platinum', 'Crazy Diamond', 'The Hand', 'Echoes'], answer: 1 },
    { id: 'jojo-golden-wind', prompt: 'In Golden Wind, what is Giorno Giovanna\'s Stand ability called?', options: ['Gold Experience', 'Sticky Fingers', 'Aerosmith', 'Purple Haze'], answer: 0 },
    { id: 'jojo-stone-ocean', prompt: 'In Stone Ocean, what is Jolyne Cujoh\'s Stand called?', options: ['Stone Free', 'Weather Report', 'Whitesnake', 'Made in Heaven'], answer: 0 },
    { id: 'jojo-steel-ball', prompt: 'In Steel Ball Run, what is the main power system used instead of Stands?', options: ['Hamon', 'Spin', 'Ripple', 'Aura'], answer: 1 },
    { id: 'jojo-jojolion', prompt: 'In JoJolion, what is Josuke Higashikata\'s Stand called?', options: ['Soft & Wet', 'Killer Queen', 'Crazy Diamond', 'The World'], answer: 0 },
    { id: 'onepiece-gear', prompt: 'What does Luffy\'s Gear Second primarily boost?', options: ['Bone hardness', 'Blood flow speed', 'Haki detection', 'Stretch length'], answer: 1 },
    { id: 'onepiece-crew', prompt: 'Who officially joins the Straw Hat crew in Water 7 / Enies Lobby?', options: ['Franky', 'Brook', 'Jinbe', 'Robin'], answer: 0 },
    { id: 'onepiece-haki', prompt: 'Which haki knocks out weaker foes when unleashed?', options: ['Observation Haki', 'Armament Haki', 'Conqueror\'s Haki', 'Future Sight'], answer: 2 },
    { id: 'onepiece-sabaody', prompt: 'Which group sends the Straw Hats flying from Sabaody Archipelago?', options: ['Blackbeard Pirates', 'CP0', 'Admirals and Pacifistas', 'Whitebeard Pirates'], answer: 2 }
  ],
  math: [
    { id: 'bodmas-1', prompt: 'Evaluate: 6 + 2 × 3', options: ['24', '12', '18', '10'], answer: 1 },
    { id: 'bodmas-2', prompt: 'Evaluate: (10 - 4) × 3 + 2', options: ['20', '18', '12', '26'], answer: 0 },
    { id: 'bodmas-3', prompt: 'Evaluate: 20 ÷ 5 × 2', options: ['2', '4', '6', '8'], answer: 3 },
    { id: 'bodmas-4', prompt: 'Evaluate: 3 + 6 ÷ 2 × 4', options: ['15', '12', '27', '9'], answer: 0 },
    { id: 'bodmas-5', prompt: 'Evaluate: (8 + 2) ÷ (2 + 3)', options: ['2', '4', '10', '5'], answer: 0 },
    { id: 'bodmas-6', prompt: 'Evaluate: 7 × (3 + 5) - 6', options: ['50', '56', '42', '44'], answer: 0 },
    { id: 'int-1', prompt: '∫ x dx = ?', options: ['x^2 / 2 + C', '2x + C', 'ln|x| + C', 'x + C'], answer: 0 },
    { id: 'int-2', prompt: '∫ 3x^2 dx = ?', options: ['3x^3 / 2 + C', 'x^3 + C', 'x^3 / 3 + C', '9x + C'], answer: 1 },
    { id: 'int-3', prompt: '∫ sin(x) dx = ?', options: ['cos(x) + C', '-cos(x) + C', 'sin(x) + C', '-sin(x) + C'], answer: 1 },
    { id: 'int-4', prompt: 'Derivative of x^3 is?', options: ['3x^2', 'x^2', '3x', 'x^3'], answer: 0 },
    { id: 'bodmas-7', prompt: 'Evaluate: 18 ÷ 3 + 2 × 5', options: ['16', '20', '28', '8'], answer: 0 },
    { id: 'int-5', prompt: '∫ 1/x dx = ?', options: ['x + C', '1/(x^2) + C', 'ln|x| + C', 'x^2 / 2 + C'], answer: 2 }
  ],
  valorant: [
    { id: 'jett-dash', prompt: 'Jett’s signature movement ability is called?', options: ['Tailwind', 'Updraft', 'Drift', 'Cloudburst'], answer: 0 },
    { id: 'sage-heal', prompt: 'Sage’s ultimate ability does what?', options: ['Heals allies over time', 'Resurrects a dead teammate', 'Creates an ice wall', 'Slows enemies'], answer: 1 },
    { id: 'sova-dart', prompt: 'Sova’s signature ability is the Recon Dart. What does it do?', options: ['Deals AoE damage', 'Reveals enemies it scans', 'Blinds enemies', 'Silences abilities'], answer: 1 },
    { id: 'phoenix-ult', prompt: 'Phoenix’s ultimate Run It Back allows him to:', options: ['Duplicate himself', 'Teleport to spawn', 'Respawn at a marked location if he dies', 'Gain unlimited flashes'], answer: 2 },
    { id: 'brim-smoke', prompt: 'Brimstone’s Sky Smoke is unique because:', options: ['It lasts the shortest', 'It can be placed via tactical map', 'It moves with Brimstone', 'It reveals enemies'], answer: 1 },
    { id: 'omen-shroud', prompt: 'Omen’s Shrouded Step is mainly used to:', options: ['Heal allies', 'Short-range teleport', 'Reduce recoil', 'Reveal enemies'], answer: 1 },
    { id: 'killjoy-ult', prompt: 'Killjoy’s ultimate Lockdown forces enemies to:', options: ['Drop weapons', 'Get detained if they stay in radius', 'Reveal positions', 'Take damage over time'], answer: 1 },
    { id: 'viper-ult', prompt: 'Viper’s ultimate Viper’s Pit creates:', options: ['A healing aura', 'A damaging flame wall', 'A large toxic cloud that obscures vision', 'A speed boost zone'], answer: 2 },
    { id: 'chamber-rtp', prompt: 'Chamber’s Rendezvous lets him:', options: ['Double jump', 'Set two teleport anchors', 'Heal himself', 'Reveal enemies'], answer: 1 },
    { id: 'astra-stars', prompt: 'Astra’s Stars can be converted into:', options: ['Gravity pull, stun, or smoke', 'Heals and shields', 'Speed boosts', 'Tripwires'], answer: 0 },
    { id: 'gekko-mosh', prompt: 'Gekko’s Mosh Pit does what when thrown?', options: ['Reveals enemies', 'Explodes after a brief delay', 'Heals allies', 'Creates a wall'], answer: 1 },
    { id: 'yoru-fake', prompt: 'Yoru’s Fakeout ability creates:', options: ['A decoy that runs forward', 'A smokescreen', 'A healing orb', 'An intel drone'], answer: 0 }
  ]
};

const state = {
  currentCategory: null,
  questions: [],
  timerId: null,
  endTime: null,
  duration: 0,
  submitted: false
};

const els = {
  timerSelect: document.getElementById('timerSelect'),
  quizSelect: document.getElementById('quizSelect'),
  startBtn: document.getElementById('startBtn'),
  submitBtn: document.getElementById('submitBtn'),
  restartBtn: document.getElementById('restartBtn'),
  questionArea: document.getElementById('questionArea'),
  progressBar: document.getElementById('progressBar'),
  progressText: document.getElementById('progressText'),
  timerDisplay: document.getElementById('timerDisplay'),
  quizTitle: document.getElementById('quizTitle'),
  quizCategoryLabel: document.getElementById('quizCategoryLabel'),
  resultsCard: document.getElementById('resultsCard'),
  resultTitle: document.getElementById('resultTitle'),
  resultBadge: document.getElementById('resultBadge'),
  resultScore: document.getElementById('resultScore'),
  resultDetail: document.getElementById('resultDetail'),
  resultPercentile: document.getElementById('resultPercentile'),
  resultComparison: document.getElementById('resultComparison'),
  resultTime: document.getElementById('resultTime'),
  resultTimerChoice: document.getElementById('resultTimerChoice'),
  profileChip: document.getElementById('profileChip'),
  profileModal: document.getElementById('profileModal'),
  closeModalBtn: document.getElementById('closeModalBtn'),
  profileForm: document.getElementById('profileForm'),
  nameInput: document.getElementById('nameInput'),
  colorInput: document.getElementById('colorInput'),
  profileAvatar: document.getElementById('profileAvatar'),
  profileName: document.getElementById('profileName'),
  profileTag: document.getElementById('profileTag'),
  resetStatsBtn: document.getElementById('resetStatsBtn'),
  statRuns: document.getElementById('statRuns'),
  statBest: document.getElementById('statBest'),
  statAvg: document.getElementById('statAvg')
};

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getInitials(name) {
  if (!name || name === 'Guest') return 'G';
  const parts = name.trim().split(' ');
  if (parts.length >= 2) {
    return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
  }
  return name[0].toUpperCase();
}

function loadProfile() {
  const stored = JSON.parse(localStorage.getItem('quizProfile') || '{}');
  const profile = {
    name: stored.name || 'Guest',
    color: stored.color || '#7c3aed'
  };
  els.profileName.textContent = profile.name;
  els.profileAvatar.textContent = getInitials(profile.name);
  els.profileAvatar.style.background = profile.color;
  els.profileTag.textContent = profile.name === 'Guest' ? 'Tap to set profile' : 'Ready to play';
  els.nameInput.value = profile.name;
  els.colorInput.value = profile.color;
}

function saveProfile(evt) {
  if (evt) evt.preventDefault();
  const name = els.nameInput.value.trim();
  if (!name) {
    alert('Please enter a display name');
    return;
  }
  const profile = {
    name: name,
    color: els.colorInput.value || '#7c3aed'
  };
  localStorage.setItem('quizProfile', JSON.stringify(profile));
  localStorage.setItem('profileRegistered', 'true');
  
  // Immediately close modal and show main content
  const modal = document.getElementById('profileModal');
  const mainContent = document.getElementById('mainContent');
  
  if (modal) {
    modal.setAttribute('hidden', 'true');
    modal.hidden = true;
    modal.style.display = 'none';
  }
  
  if (mainContent) {
    mainContent.style.display = 'block';
    mainContent.style.visibility = 'visible';
  }
  
  // Reload to ensure everything is in sync
  setTimeout(() => {
    location.reload();
  }, 200);
}

function toggleProfileModal(show) {
  const modal = document.getElementById('profileModal');
  if (modal) {
    if (show) {
      modal.removeAttribute('hidden');
      modal.hidden = false;
    } else {
      modal.setAttribute('hidden', 'true');
      modal.hidden = true;
    }
  }
}

function formatTime(ms) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const mins = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const secs = String(totalSeconds % 60).padStart(2, '0');
  return `${mins}:${secs}`;
}

function updateTimerDisplay() {
  if (!state.endTime) return;
  const remaining = state.endTime - Date.now();
  els.timerDisplay.textContent = formatTime(remaining);
  if (remaining <= 0) {
    clearInterval(state.timerId);
    state.timerId = null;
    autoSubmit();
  }
}

function renderQuestions() {
  els.questionArea.innerHTML = '';
  state.questions.forEach((q, idx) => {
    const wrapper = document.createElement('div');
    wrapper.className = 'question';
    const title = document.createElement('h4');
    title.textContent = `Q${idx + 1}. ${q.prompt}`;
    wrapper.appendChild(title);
    const options = document.createElement('div');
    options.className = 'options';
    q.options.forEach((opt, oIdx) => {
      const label = document.createElement('label');
      label.className = 'option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = `q-${idx}`;
      input.value = oIdx;
      input.addEventListener('change', updateProgress);
      label.appendChild(input);
      const text = document.createElement('span');
      text.textContent = opt;
      label.appendChild(text);
      options.appendChild(label);
    });
    wrapper.appendChild(options);
    els.questionArea.appendChild(wrapper);
  });
}

function getUsedMap() {
  return JSON.parse(localStorage.getItem('quizUsed') || '{}');
}

function setUsedMap(map) {
  localStorage.setItem('quizUsed', JSON.stringify(map));
}

function pickQuestions(category) {
  const bank = questionBank[category];
  const usedMap = getUsedMap();
  const usedSet = new Set(usedMap[category] || []);
  const available = bank.filter((_, idx) => !usedSet.has(idx));
  let pool = available.length >= 10 ? available : bank;
  // if we exhausted, reset used tracking for that category
  if (available.length < 10) {
    usedMap[category] = [];
    setUsedMap(usedMap);
    pool = bank;
  }
  const poolWithIndex = pool.map((q) => ({ q, idx: bank.indexOf(q) }));
  const selected = shuffle(poolWithIndex).slice(0, 10);
  const nextUsed = new Set(usedMap[category] || []);
  selected.forEach(({ idx }) => nextUsed.add(idx));
  usedMap[category] = Array.from(nextUsed);
  setUsedMap(usedMap);
  return selected.map(({ q }) => q);
}

function updateProgress() {
  const answered = Array.from(document.querySelectorAll('.question')).reduce((acc, card, idx) => {
    const chosen = card.querySelector(`input[name="q-${idx}"]:checked`);
    return acc + (chosen ? 1 : 0);
  }, 0);
  const percent = (answered / 10) * 100;
  els.progressBar.style.width = `${percent}%`;
  els.progressText.textContent = `${answered} / 10`;
}

function startQuiz() {
  state.currentCategory = els.quizSelect.value;
  state.questions = pickQuestions(state.currentCategory);
  state.submitted = false;

  const minutes = parseInt(els.timerSelect.value, 10);
  state.duration = minutes * 60 * 1000;
  state.endTime = Date.now() + state.duration;
  clearInterval(state.timerId);
  state.timerId = setInterval(updateTimerDisplay, 1000);
  updateTimerDisplay();

  renderQuestions();
  els.quizTitle.textContent = `Playing: ${formatCategory(state.currentCategory)}`;
  els.quizCategoryLabel.textContent = 'Quiz live';
  els.submitBtn.disabled = false;
  els.restartBtn.disabled = false;
  els.resultsCard.hidden = true;
  updateProgress();
}

function autoSubmit() {
  if (state.submitted) return;
  computeScore(true);
}

function computeScore(auto = false) {
  state.submitted = true;
  clearInterval(state.timerId);
  state.timerId = null;
  const answers = [];
  let score = 0;
  state.questions.forEach((q, idx) => {
    const chosen = document.querySelector(`input[name="q-${idx}"]:checked`);
    const value = chosen ? Number(chosen.value) : null;
    answers.push(value);
    if (value === q.answer) score += 1;
  });
  const timeLeft = Math.max(0, state.endTime - Date.now());
  saveScore(score, timeLeft);
  const percentile = computePercentile(state.currentCategory, score);
  showResults(score, timeLeft, auto, percentile);
  els.submitBtn.disabled = true;
}

function saveScore(score, timeLeft) {
  const history = JSON.parse(localStorage.getItem('quizHistory') || '{}');
  const entry = { score, total: state.questions.length, timeLeft, timer: state.duration, ts: Date.now(), category: state.currentCategory };
  if (!history[state.currentCategory]) history[state.currentCategory] = [];
  history[state.currentCategory].push(entry);
  localStorage.setItem('quizHistory', JSON.stringify(history));
  refreshHeroStats();
}

function computePercentile(category, score) {
  const history = JSON.parse(localStorage.getItem('quizHistory') || '{}');
  const scores = (history[category] || []).map((h) => h.score);
  if (scores.length === 0) return 50;
  const below = scores.filter((s) => s <= score).length;
  return Math.round((below / scores.length) * 100);
}

function showResults(score, timeLeft, auto, percentile) {
  const total = state.questions.length;
  const pct = Math.round((score / total) * 100);
  els.resultsCard.hidden = false;
  els.resultTitle.textContent = `Finished ${formatCategory(state.currentCategory)}`;
  els.resultScore.textContent = `${score} / ${total} (${pct}%)`;
  els.resultDetail.textContent = auto ? 'Auto-submitted (time up)' : 'Submitted by you';
  els.resultPercentile.textContent = `${percentile}th percentile`;
  els.resultComparison.textContent = percentile >= 50 ? 'You scored above most of your runs' : 'Room to climb past your past runs';
  els.resultTime.textContent = formatTime(timeLeft);
  els.resultTimerChoice.textContent = `Timer chosen: ${state.duration / 60000} min`;
  els.resultBadge.textContent = pct >= 80 ? 'Great!' : pct >= 50 ? 'Solid' : 'Keep practicing';
}

function formatCategory(cat) {
  if (cat === 'anime') return 'Anime (Naruto, JoJo, One Piece)';
  if (cat === 'math') return 'Math (BODMAS & Integration)';
  return 'Valorant Agents';
}

function resetStats() {
  localStorage.removeItem('quizHistory');
  localStorage.removeItem('quizUsed');
  refreshHeroStats();
}

function refreshHeroStats() {
  const history = JSON.parse(localStorage.getItem('quizHistory') || '{}');
  const allScores = Object.values(history).flat();
  const runs = allScores.length;
  const best = runs ? Math.max(...allScores.map((h) => h.score)) : null;
  const percentiles = allScores.map((h) => {
    const catScores = history[h.category] || [];
    if (!catScores.length) return 50;
    return Math.round((catScores.filter((s) => s.score <= h.score).length / catScores.length) * 100);
  });
  const avgPercentile = percentiles.length ? Math.round(percentiles.reduce((a, b) => a + b, 0) / percentiles.length) : null;
  els.statRuns.textContent = runs;
  els.statBest.textContent = best !== null ? `${best}/10` : '—';
  els.statAvg.textContent = avgPercentile !== null ? `${avgPercentile}%` : '—';
}

function closeModal() {
  const modal = document.getElementById('profileModal');
  const isRegistered = localStorage.getItem('profileRegistered') === 'true';
  if (modal && isRegistered) {
    modal.setAttribute('hidden', 'true');
    modal.hidden = true;
    showMainContent();
  }
}

function hideMainContent() {
  const mainContent = document.getElementById('mainContent');
  if (mainContent) {
    mainContent.style.display = 'none';
    mainContent.style.visibility = 'hidden';
  }
}

function showMainContent() {
  const mainContent = document.getElementById('mainContent');
  if (mainContent) {
    mainContent.style.display = 'block';
    mainContent.style.visibility = 'visible';
  }
}

function init() {
  const modal = document.getElementById('profileModal');
  const mainContent = document.getElementById('mainContent');
  const isRegistered = localStorage.getItem('profileRegistered') === 'true';
  
  // Check if profile is registered
  if (!isRegistered) {
    // First time - show modal, hide main content
    if (modal) {
      modal.removeAttribute('hidden');
      modal.hidden = false;
      modal.style.display = 'grid';
    }
    if (mainContent) {
      mainContent.style.display = 'none';
      mainContent.style.visibility = 'hidden';
    }
  } else {
    // Already registered - hide modal, show main content
    if (modal) {
      modal.setAttribute('hidden', 'true');
      modal.hidden = true;
      modal.style.display = 'none';
    }
    if (mainContent) {
      mainContent.style.display = 'block';
      mainContent.style.visibility = 'visible';
    }
  }
  
  loadProfile();
  refreshHeroStats();
  els.profileChip.addEventListener('click', () => {
    if (isRegistered) {
      toggleProfileModal(true);
      els.closeModalBtn.style.display = 'block';
    }
  });
  
  // Close button handler - only works if registered
  if (els.closeModalBtn) {
    els.closeModalBtn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (isRegistered) {
        closeModal();
      }
    });
  }
  
  els.profileForm.addEventListener('submit', saveProfile);
  els.startBtn.addEventListener('click', startQuiz);
  els.submitBtn.addEventListener('click', () => computeScore(false));
  els.restartBtn.addEventListener('click', startQuiz);
  els.resetStatsBtn.addEventListener('click', resetStats);
  
  // Close when clicking backdrop - only if registered
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal && isRegistered) {
        closeModal();
      }
    });
  }
}

document.addEventListener('DOMContentLoaded', init);
window.saveProfile = saveProfile;
window.closeModal = closeModal;