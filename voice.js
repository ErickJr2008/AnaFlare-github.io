const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
let recognition = null;

export const voiceAvailable = 'speechSynthesis' in window && SpeechRecognition;

export function speakText(text) {
  if (!('speechSynthesis' in window)) return;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.pitch = 1.05;
  utterance.rate = 0.95;
  utterance.volume = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

export function startRecognition(onResult, onEnd) {
  if (!SpeechRecognition) {
    onResult('Voice recognition no está disponible en este navegador.');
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

export function stopRecognition() {
  if (recognition) {
    recognition.stop();
    recognition = null;
  }
}
