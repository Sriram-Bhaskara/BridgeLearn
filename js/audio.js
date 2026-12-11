let isAudioOn = true;
let isVoiceOn = false;
let speechRate = 0.85;
let audioCtx = null;
let preferredVoice = null;
let voiceChoices = [];
let voiceIdx = 0;

function getAudioContext() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === 'suspended') audioCtx.resume();
  return audioCtx;
}

function playTone(freq, duration, delay = 0) {
  if (!isAudioOn) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  setTimeout(() => {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.11, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch (e) {}
  }, delay);
}

function playCorrectSound() { playTone(523.25, 0.14, 0); playTone(659.25, 0.22, 110); }
function playGentleTrySound() { playTone(392.0, 0.16, 0); }
function playJingleSound() {
  playTone(523.25, 0.12, 0); playTone(659.25, 0.12, 100);
  playTone(783.99, 0.12, 200); playTone(1046.5, 0.3, 300);
}

function cleanTextForSpeech(text) {
  if (!text) return '';
  return String(text)
    .replace(/<[^>]+>/g, ' ')
    .replace(/m\/s²/g, ' metres per second squared')
    .replace(/m\/s/g, ' metres per second')
    .replace(/mol\/L/g, ' moles per litre')
    .replace(/(\d)\s*kg\b/g, '$1 kilograms')
    .replace(/(\d)\s*N\b/g, '$1 newtons')
    .replace(/(\d)\s*L\b/g, '$1 litres')
    .replace(/(\d)\s*M\b/g, '$1 molar')
    .replace(/Δ/g, ' change in ')
    .replace(/²/g, ' squared')
    .replace(/[₀-₉]/g, d => ' ' + (d.charCodeAt(0) - 8320))
    .replace(/(\d+)\s*[x×]\s*(\d+)/gi, '$1 times $2')
    .replace(/×/g, ' times ')
    .replace(/÷/g, ' divided by ')
    .replace(/−/g, ' minus ')
    .replace(/\+/g, ' plus ')
    .replace(/=/g, ' equals ')
    .replace(/↔/g, ' and ')
    .replace(/→/g, ' becomes ')
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/gu, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function rankVoiceName(v) {
  const n = (v.name || '').toLowerCase();
  let score = 0;
  if (n.includes('natural')) score += 12;
  if (n.includes('aria') || n.includes('jenny') || n.includes('neerja')) score += 11;
  if (n.includes('neural') || n.includes('enhanced')) score += 10;
  if (n.includes('samantha') || n.includes('karen') || n.includes('moira')) score += 8;
  if (n.includes('google') && !n.includes('espeak')) score += 7;
  if (n.includes('female') || n.includes('zira') || n.includes('heera')) score += 4;
  if (n.includes('espeak') || n.includes('mbrola')) score -= 10;
  if ((v.lang || '').startsWith('en')) score += 5;
  if ((v.lang || '').toLowerCase().includes('en-in')) score += 6;
  return score;
}

function initVoices() {
  if (!('speechSynthesis' in window)) return;
  const load = () => {
    voiceChoices = window.speechSynthesis.getVoices()
      .filter(v => (v.lang || '').toLowerCase().startsWith('en'))
      .sort((a, b) => rankVoiceName(b) - rankVoiceName(a));
    if (voiceChoices.length && (!preferredVoice || !voiceChoices.includes(preferredVoice))) {
      preferredVoice = voiceChoices[0];
      voiceIdx = 0;
    }
    window.dispatchEvent(new Event('bl-voices'));
  };
  load();
  if (window.speechSynthesis.addEventListener) window.speechSynthesis.addEventListener('voiceschanged', load);
  else window.speechSynthesis.onvoiceschanged = load;
  setTimeout(() => { if (!voiceChoices.length) load(); }, 400);
  setTimeout(() => { if (!voiceChoices.length) load(); }, 1800);
}

function getVoiceList() { return voiceChoices; }

function currentVoiceName() { return preferredVoice ? preferredVoice.name : ''; }

function setVoiceByName(name) {
  const i = voiceChoices.findIndex(v => v.name === name);
  if (i < 0) return false;
  voiceIdx = i;
  preferredVoice = voiceChoices[i];
  return true;
}

function speak(text, onEnd, force) {
  if (!(isVoiceOn || force) || !('speechSynthesis' in window)) { if (onEnd) onEnd(); return null; }
  window.speechSynthesis.cancel();
  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) { if (onEnd) onEnd(); return null; }
  const utt = new SpeechSynthesisUtterance(cleaned);
  utt.rate = speechRate;
  utt.pitch = 1.0;
  if (preferredVoice) utt.voice = preferredVoice;
  if (onEnd) { utt.onend = onEnd; utt.onerror = onEnd; }
  window.speechSynthesis.speak(utt);
  return utt;
}

function stopSpeech() {
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}

function formatInteractiveEmojis(text) {
  return String(text || '');
}
