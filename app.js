const lessonsData = {
  A1: [
    { id: 'A1-1', title: 'Saludos básicos', type: 'multiple-choice', question: '¿Cómo se dice “hola” en inglés?', options: ['Hello', 'Gracias', 'Adiós', 'Por favor'], answer: 'Hello', explanation: '“Hello” es el saludo básico en inglés.', xp: 8 },
    { id: 'A1-2', title: 'Frase simple', type: 'fill', question: 'Completa: I ___ a student.', answer: 'am', explanation: 'Para “yo soy/estoy” siempre usamos “am”.', xp: 10 },
    { id: 'A1-3', title: 'Ordena la frase', type: 'order', question: 'Ordena las palabras: learning / I / English / am', options: ['learning', 'I', 'English', 'am'], answer: 'I am learning English', explanation: 'La oración correcta es “I am learning English”.', xp: 12 }
  ],
  A2: [
    { id: 'A2-1', title: 'Colores en inglés', type: 'multiple-choice', question: '¿Cuál palabra significa “rojo”?', options: ['Blue', 'Red', 'Green', 'Yellow'], answer: 'Red', explanation: '“Red” se usa para el color rojo.', xp: 10 },
    { id: 'A2-2', title: 'Traduce la frase', type: 'translation', question: 'Traduce al inglés: “Ella tiene un perro”.', answer: 'She has a dog', explanation: '“Ella” es “She”, “tiene” es “has”.', xp: 12 },
    { id: 'A2-3', title: 'Pregunta simple', type: 'multiple-choice', question: '¿Cómo preguntas la hora en inglés?', options: ['What is your name?', 'What time is it?', 'Where are you?', 'How old are you?'], answer: 'What time is it?', explanation: 'Esta es la forma correcta de preguntar la hora.', xp: 10 }
  ],
  B1: [
    { id: 'B1-1', title: 'Pasado simple', type: 'fill', question: 'Completa: Yesterday I ___ to the park.', answer: 'went', explanation: '“Went” es el pasado de “go”.', xp: 14 },
    { id: 'B1-2', title: 'Ordena la historia', type: 'order', question: 'Ordena: movie / last night / watched / I', options: ['movie', 'last night', 'watched', 'I'], answer: 'I watched a movie last night', explanation: 'El orden correcto expresa la acción en pasado.', xp: 15 },
    { id: 'B1-3', title: 'Selección vocabulario', type: 'multiple-choice', question: '¿Cuál palabra no pertenece al grupo?', options: ['Chair', 'Table', 'Window', 'Running'], answer: 'Running', explanation: '“Running” es una acción, los demás son objetos.', xp: 12 }
  ],
  B2: [
    { id: 'B2-1', title: 'Frase condicional', type: 'fill', question: 'Completa: If I ___ more time, I would travel.', answer: 'had', explanation: 'En segunda condicional usamos “had”.', xp: 16 },
    { id: 'B2-2', title: 'Traducción avanzada', type: 'translation', question: 'Traduce: “Nosotros estamos mejorando cada día”.', answer: 'We are getting better every day', explanation: '“Estar mejorando” se traduce como “are getting better”.', xp: 16 },
    { id: 'B2-3', title: 'Pregunta de comprensión', type: 'multiple-choice', question: '¿Cuál es el significado de “although”?', options: ['Porque', 'Aunque', 'Y', 'Antes'], answer: 'Aunque', explanation: '“Although” significa “aunque”.', xp: 14 }
  ],
  C1: [
    { id: 'C1-1', title: 'Expresión natural', type: 'fill', question: 'Completa: She has been ___ English for three years.', answer: 'studying', explanation: 'En presente perfecto continuo usamos “has been studying”.', xp: 18 },
    { id: 'C1-2', title: 'Orden avanzado', type: 'order', question: 'Ordena: your / you / presentation / should / prepare', options: ['your', 'you', 'presentation', 'should', 'prepare'], answer: 'You should prepare your presentation', explanation: 'El orden correcto es sujeto + auxiliar + verbo.', xp: 18 },
    { id: 'C1-3', title: 'Selección de sentido', type: 'multiple-choice', question: '“Despite” es más cercano a:', options: ['A pesar de', 'Porque', 'Antes de', 'Hasta'], answer: 'A pesar de', explanation: '“Despite” se usa para contrastar ideas.', xp: 16 }
  ],
  C2: [
    { id: 'C2-1', title: 'Matiz avanzado', type: 'translation', question: 'Traduce: “Ella habría ido si hubiera sabido.”', answer: 'She would have gone if she had known', explanation: 'Es una estructura condicional en pasado perfecto.', xp: 20 },
    { id: 'C2-2', title: 'Reordenar idea', type: 'order', question: 'Ordena: be / is / the most / important / learning / skill', options: ['be', 'is', 'the most', 'important', 'learning', 'skill'], answer: 'Learning is the most important skill', explanation: 'La frase ordenada suena natural y correcta.', xp: 20 },
    { id: 'C2-3', title: 'Comprensión fina', type: 'multiple-choice', question: '“Nevertheless” es equivalente a:', options: ['Sin embargo', 'Por lo tanto', 'Mientras tanto', 'Antes'], answer: 'Sin embargo', explanation: 'Sirve para conectar ideas contrastantes.', xp: 18 }
  ]
};

const PROFILE_KEY = 'anaflare_profile';
const PROGRESS_KEY = 'anaflare_progress';
const CHAT_KEY = 'anaflare_chat';

const DEFAULT_PROFILE = {
  name: 'Ana',
  photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=120&q=80'
};

const DEFAULT_PROGRESS = {
  xp: 0,
  level: 'A1',
  completedLessons: [],
  streak: 0,
  badges: [],
  achievements: [],
  lastCompleted: null,
  chatHistory: []
};

function loadProfile() {
  const stored = localStorage.getItem(PROFILE_KEY);
  if (!stored) return { ...DEFAULT_PROFILE };
  try { return { ...DEFAULT_PROFILE, ...JSON.parse(stored) }; } catch (error) { return { ...DEFAULT_PROFILE }; }
}

function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

function loadProgress() {
  const stored = localStorage.getItem(PROGRESS_KEY);
  if (!stored) return { ...DEFAULT_PROGRESS };
  try { return { ...DEFAULT_PROGRESS, ...JSON.parse(stored) }; } catch (error) { return { ...DEFAULT_PROGRESS }; }
}

function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

function loadChatHistory() {
  const stored = localStorage.getItem(CHAT_KEY);
  if (!stored) return [];
  try { return JSON.parse(stored); } catch (error) { return []; }
}

function saveChatHistory(history) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(history));
}

function updateProgressDisplay(progress) {
  const percent = Math.min(100, Math.round((progress.xp / 420) * 100));
  const progressPercent = document.getElementById('progressPercent');
  const airplane = document.getElementById('progressPlane');
  if (progressPercent) progressPercent.textContent = `${percent}%`;
  if (airplane) {
    airplane.style.transform = `translateX(${percent}%)`;
    airplane.textContent = percent >= 100 ? '🛬' : '✈️';
  }
}

function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast-notification';
  toast.textContent = message;
  document.body.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('visible'));
  setTimeout(() => toast.classList.remove('visible'), 2800);
  setTimeout(() => toast.remove(), 3200);
}

function animateAchievement(message) {
  const banner = document.createElement('div');
  banner.className = 'achievement-banner';
  banner.textContent = `🏅 ${message}`;
  document.body.appendChild(banner);
  requestAnimationFrame(() => banner.classList.add('show'));
  setTimeout(() => banner.classList.remove('show'), 3200);
  setTimeout(() => banner.remove(), 3600);
}

const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.pitch = 1.05;
  utterance.rate = 0.95;
  utterance.volume = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

function startRecognition(onResult, onEnd) {
  if (!SpeechRecognition) {
    onResult('Voice recognition no está disponible en este navegador.');
    if (typeof onEnd === 'function') onEnd();
    return null;
  }
  recognition = new SpeechRecognition();
  recognition.lang = 'en-US';
  recognition.interimResults = false;
  recognition.maxAlternatives = 1;
  recognition.onresult = event => {
    const transcript = event.results[0][0].transcript;
    onResult(transcript);
  };
  recognition.onerror = () => onResult('No pude escuchar con claridad. Intenta de nuevo.');
  recognition.onend = () => {
    if (typeof onEnd === 'function') onEnd();
  };
  recognition.start();
  return recognition;
}

function stopRecognition() {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}

let currentProfile = loadProfile();
let currentProgress = loadProgress();
let currentChatHistory = loadChatHistory();
let currentLesson = null;
let currentLevel = 'A1';

function showSection(sectionId) {
  const allSections = document.querySelectorAll('section, .section, .page-section');
  allSections.forEach(section => {
    section.classList.add('hidden');
  });

  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.classList.remove('hidden');
  }

  document.querySelectorAll('button[data-section]').forEach(btn => btn.classList.remove('active'));
  const activeNav = document.querySelector(`button.nav-btn[data-section="${sectionId}"]`);
  if (activeNav) {
    activeNav.classList.add('active');
  }
}

function initProfile() {
  const nameInput = document.getElementById('profileName');
  const photoInput = document.getElementById('profilePhoto');
  if (nameInput) nameInput.value = currentProfile.name;
  if (photoInput) photoInput.value = currentProfile.photo;
  updateProfileDisplay();
}

function updateProfileDisplay() {
  const profileAvatar = document.getElementById('profileAvatar');
  const profileDisplayName = document.getElementById('profileDisplayName');
  const previewName = document.getElementById('previewName');
  const previewAvatar = document.getElementById('previewAvatar');

  if (profileAvatar) profileAvatar.src = currentProfile.photo;
  if (profileDisplayName) profileDisplayName.textContent = currentProfile.name;
  if (previewName) previewName.textContent = currentProfile.name;
  if (previewAvatar) previewAvatar.src = currentProfile.photo;
}

function initDashboard() {
  const statXp = document.getElementById('statXp');
  const statLevel = document.getElementById('statLevel');
  const statLessons = document.getElementById('statLessons');
  const statStreak = document.getElementById('statStreak');
  if (statXp) statXp.textContent = currentProgress.xp;
  if (statLevel) statLevel.textContent = currentProgress.level;
  if (statLessons) statLessons.textContent = currentProgress.completedLessons.length;
  if (statStreak) statStreak.textContent = currentProgress.streak;
  updateProgressDisplay(currentProgress);
}

function initLessons() {
  const levelTabs = document.getElementById('levelTabs');
  if (!levelTabs) return;
  levelTabs.innerHTML = '';
  Object.keys(lessonsData).forEach(level => {
    const tab = document.createElement('button');
    tab.className = `level-tab ${level === currentLevel ? 'active' : ''}`;
    tab.textContent = level;
    tab.addEventListener('click', () => switchLevel(level));
    levelTabs.appendChild(tab);
  });
  loadLessonsForLevel(currentLevel);
}

function switchLevel(level) {
  currentLevel = level;
  document.querySelectorAll('.level-tab').forEach(tab => tab.classList.remove('active'));
  const activeTab = Array.from(document.querySelectorAll('.level-tab')).find(tab => tab.textContent === level);
  if (activeTab) activeTab.classList.add('active');
  loadLessonsForLevel(level);
}

function loadLessonsForLevel(level) {
  const lessonList = document.getElementById('lessonList');
  if (!lessonList) return;
  lessonList.innerHTML = '';
  const lessons = lessonsData[level] || [];
  lessons.forEach(lesson => {
    const lessonCard = document.createElement('div');
    lessonCard.className = 'lesson-card glass-card';
    lessonCard.innerHTML = `
      <h4>${lesson.title}</h4>
      <p>${lesson.question}</p>
      <button class="primary-btn start-lesson" data-lesson-id="${lesson.id}">Empezar</button>
    `;
    lessonList.appendChild(lessonCard);
  });
  document.querySelectorAll('.start-lesson').forEach(btn => {
    btn.addEventListener('click', event => {
      const lessonId = event.target.getAttribute('data-lesson-id');
      if (lessonId) startLesson(lessonId);
    });
  });
}

function startLesson(lessonId) {
  const lesson = Object.values(lessonsData).flat().find(item => item.id === lessonId);
  if (!lesson) return;
  currentLesson = lesson;
  showSection('lessons');
  showLessonDetail(lesson);
}

function showLessonDetail(lesson) {
  const detail = document.getElementById('lessonDetail');
  if (!detail) return;
  detail.innerHTML = `
    <div id="lessonTitleBlock">
      <h3>${lesson.title}</h3>
      <p>${lesson.question}</p>
    </div>
    <div id="lessonQuestionBlock">${getLessonContent(lesson)}</div>
    <div class="lesson-actions" id="lessonActions">
      <button class="primary-btn" id="submitAnswer">Enviar respuesta</button>
    </div>
    <div class="lesson-feedback" id="lessonFeedback"></div>
  `;
  if (lesson.type === 'multiple-choice') {
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.option-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
      });
    });
  }
  document.getElementById('submitAnswer')?.addEventListener('click', checkAnswer);
}

function getLessonContent(lesson) {
  switch (lesson.type) {
    case 'multiple-choice':
      return lesson.options.map(opt => `<button class="option-btn" data-option="${opt}">${opt}</button>`).join('');
    case 'fill':
      return `<input type="text" id="fillInput" placeholder="Escribe tu respuesta">`;
    case 'order':
      return `<input type="text" id="orderInput" placeholder="Ordena las palabras separadas por espacios">`;
    case 'translation':
      return `<input type="text" id="translationInput" placeholder="Traduce al inglés">`;
    default:
      return '';
  }
}

function checkAnswer() {
  if (!currentLesson) return;
  const lesson = currentLesson;
  let userAnswer = '';
  switch (lesson.type) {
    case 'multiple-choice': {
      const selected = document.querySelector('.option-btn.selected');
      userAnswer = selected ? selected.getAttribute('data-option') : '';
      break;
    }
    case 'fill':
      userAnswer = document.getElementById('fillInput')?.value.trim() || '';
      break;
    case 'order':
      userAnswer = document.getElementById('orderInput')?.value.trim() || '';
      break;
    case 'translation':
      userAnswer = document.getElementById('translationInput')?.value.trim() || '';
      break;
  }
  const feedback = document.getElementById('lessonFeedback');
  if (!feedback) return;
  if (userAnswer.toLowerCase() === lesson.answer.toLowerCase()) {
    feedback.innerHTML = `<p class="success">¡Correcto! ${lesson.explanation}</p>`;
    currentProgress.xp += lesson.xp;
    if (!currentProgress.completedLessons.includes(lesson.id)) {
      currentProgress.completedLessons.push(lesson.id);
      showToast(`¡Lección completada! +${lesson.xp} XP`);
      animateAchievement('Lección completada');
    }
    saveProgress(currentProgress);
    initDashboard();
  } else {
    feedback.innerHTML = `<p class="error">Buen intento Ana, sigue así 💙 Cada error te hace más fuerte.</p>`;
  }
}

function initPractice() {
  const sentences = [
    'Hello, my name is Ana.',
    'I love learning English.',
    'What time is it?',
    'I am a student.',
    'Thank you very much.'
  ];
  let currentSentenceIndex = 0;
  const sentenceEl = document.getElementById('practiceSentence');
  const transcriptEl = document.getElementById('speechTranscript');
  const feedbackEl = document.getElementById('speechFeedback');
  if (sentenceEl) sentenceEl.textContent = sentences[currentSentenceIndex];
  document.getElementById('speakButton')?.addEventListener('click', () => {
    speakText(sentences[currentSentenceIndex]);
  });
  document.getElementById('listenButton')?.addEventListener('click', () => {
    startRecognition((transcript) => {
      if (transcriptEl) transcriptEl.textContent = transcript;
      if (feedbackEl) {
        if (transcript.toLowerCase().includes(sentences[currentSentenceIndex].split(' ')[0].toLowerCase())) {
          feedbackEl.textContent = '¡Excelente pronunciación! Sigue practicando.';
          currentProgress.xp += 5;
          saveProgress(currentProgress);
          initDashboard();
        } else {
          feedbackEl.textContent = 'Buen intento, intenta de nuevo. Pronuncia claramente.';
        }
      }
    });
  });
  document.getElementById('nextPromptButton')?.addEventListener('click', () => {
    currentSentenceIndex = (currentSentenceIndex + 1) % sentences.length;
    if (sentenceEl) sentenceEl.textContent = sentences[currentSentenceIndex];
    if (transcriptEl) transcriptEl.textContent = '-';
    if (feedbackEl) feedbackEl.textContent = 'Tu feedback aparecerá aquí.';
  });
}

function initChat() {
  const chatWindow = document.getElementById('chatWindow');
  const chatInput = document.getElementById('chatInput');
  const sendBtn = document.getElementById('sendChat');
  if (!chatWindow || !chatInput || !sendBtn) return;
  currentChatHistory.forEach(msg => addMessage(msg.text, msg.sender));
  sendBtn.addEventListener('click', sendMessage);
  chatInput.addEventListener('keypress', (event) => {
    if (event.key === 'Enter') sendMessage();
  });
}

function sendMessage() {
  const input = document.getElementById('chatInput');
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  addMessage(text, 'user');
  currentChatHistory.push({ text, sender: 'user' });
  saveChatHistory(currentChatHistory);
  input.value = '';
  setTimeout(() => {
    const response = getChatResponse();
    addMessage(response, 'bot');
    currentChatHistory.push({ text: response, sender: 'bot' });
    saveChatHistory(currentChatHistory);
  }, 800);
}

function addMessage(text, sender) {
  const chatWindow = document.getElementById('chatWindow');
  if (!chatWindow) return;
  const message = document.createElement('div');
  message.className = `chat-message ${sender}`;
  message.textContent = text;
  chatWindow.appendChild(message);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function getChatResponse() {
  const responses = [
    '¡Excelente! Sigue practicando ese vocabulario.',
    'Buen intento, Ana. Recuerda la pronunciación.',
    '¡Perfecto! Estás mejorando mucho.',
    'Prueba a decirlo más despacio.',
    '¡Muy bien! ¿Quieres intentar otra frase?'
  ];
  return responses[Math.floor(Math.random() * responses.length)];
}

function initRewards() {
  const badgeGrid = document.getElementById('badgeGrid');
  const rewardSummary = document.getElementById('rewardSummary');
  if (!badgeGrid || !rewardSummary) return;
  badgeGrid.innerHTML = '';
  const badges = [
    { name: 'Primera lección', icon: '🎓', unlocked: currentProgress.completedLessons.length > 0 },
    { name: '100 XP', icon: '⭐', unlocked: currentProgress.xp >= 100 },
    { name: 'Racha de 7', icon: '🔥', unlocked: currentProgress.streak >= 7 }
  ];
  badges.forEach(badge => {
    const badgeEl = document.createElement('div');
    badgeEl.className = `badge ${badge.unlocked ? 'unlocked' : 'locked'}`;
    badgeEl.innerHTML = `<span class="badge-icon">${badge.icon}</span><span class="badge-name">${badge.name}</span>`;
    badgeGrid.appendChild(badgeEl);
  });
  rewardSummary.textContent = currentProgress.completedLessons.length > 0
    ? `Has completado ${currentProgress.completedLessons.length} lecciones. ¡Sigue así!`
    : 'No hay logros todavía. Completa tu primera lección para ver el trofeo.';
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('button[data-section]').forEach(button => {
    button.addEventListener('click', () => {
      const section = button.getAttribute('data-section');
      if (section) showSection(section);
    });
  });
  const startJourneyButton = document.getElementById('startJourney');
  if (startJourneyButton) {
    startJourneyButton.addEventListener('click', () => showSection('dashboard'));
  }
  document.getElementById('saveProfile')?.addEventListener('click', () => {
    const nameInput = document.getElementById('profileName');
    const photoInput = document.getElementById('profilePhoto');
    if (!nameInput || !photoInput) return;
    currentProfile.name = nameInput.value.trim() || currentProfile.name;
    currentProfile.photo = photoInput.value.trim() || currentProfile.photo;
    saveProfile(currentProfile);
    updateProfileDisplay();
    showToast('Perfil guardado correctamente');
  });
  document.getElementById('resetProfile')?.addEventListener('click', () => {
    if (!confirm('¿Estás segura de resetear todo el progreso?')) return;
    localStorage.clear();
    currentProfile = loadProfile();
    currentProgress = loadProgress();
    currentChatHistory = [];
    initProfile();
    initDashboard();
    initRewards();
    showSection('welcome');
    showToast('Progreso reseteado');
  });
  initProfile();
  initDashboard();
  initLessons();
  initPractice();
  initChat();
  initRewards();
  showSection('welcome');
});
