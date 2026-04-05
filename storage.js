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

export function loadProfile() {
  const stored = localStorage.getItem(PROFILE_KEY);
  if (!stored) return DEFAULT_PROFILE;
  try { return Object.assign({}, DEFAULT_PROFILE, JSON.parse(stored)); } catch (error) { return DEFAULT_PROFILE; }
}

export function saveProfile(profile) {
  localStorage.setItem(PROFILE_KEY, JSON.stringify(profile));
}

export function loadProgress() {
  const stored = localStorage.getItem(PROGRESS_KEY);
  if (!stored) return { ...DEFAULT_PROGRESS };
  try { return Object.assign({}, DEFAULT_PROGRESS, JSON.parse(stored)); } catch (error) { return { ...DEFAULT_PROGRESS }; }
}

export function saveProgress(progress) {
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function loadChatHistory() {
  const stored = localStorage.getItem(CHAT_KEY);
  if (!stored) return [];
  try { return JSON.parse(stored); } catch (error) { return []; }
}

export function saveChatHistory(history) {
  localStorage.setItem(CHAT_KEY, JSON.stringify(history));
}

export function resetData() {
  localStorage.removeItem(PROFILE_KEY);
  localStorage.removeItem(PROGRESS_KEY);
  localStorage.removeItem(CHAT_KEY);
}
