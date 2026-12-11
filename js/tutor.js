function tutorSVG() {
  return `
<svg viewBox="0 0 120 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
  <defs>
    <radialGradient id="orbFill" cx="35%" cy="30%" r="75%">
      <stop offset="0" stop-color="#F3FFC2"/>
      <stop offset="0.35" stop-color="#D4FF3F"/>
      <stop offset="1" stop-color="#7B5CFF"/>
    </radialGradient>
    <radialGradient id="orbGlow" cx="50%" cy="50%" r="50%">
      <stop offset="0" stop-color="rgba(167,139,250,0.55)"/>
      <stop offset="1" stop-color="rgba(167,139,250,0)"/>
    </radialGradient>
  </defs>
  <ellipse cx="60" cy="140" rx="30" ry="5" fill="rgba(0,0,0,0.45)"/>
  <circle cx="60" cy="72" r="58" fill="url(#orbGlow)"/>
  <circle cx="60" cy="72" r="40" fill="url(#orbFill)"/>
  <ellipse cx="46" cy="52" rx="12" ry="7" fill="rgba(255,255,255,0.55)" transform="rotate(-25 46 52)"/>
  <rect class="tutor-eye-l" x="44" y="62" width="8" height="15" rx="4" fill="#0E0E16"/>
  <rect class="tutor-eye-r" x="68" y="62" width="8" height="15" rx="4" fill="#0E0E16"/>
  <rect class="tutor-mouth" x="53" y="86" width="14" height="4" rx="2" fill="#0E0E16"/>
  <g class="tutor-arm">
    <circle cx="106" cy="34" r="7" fill="#FF5FD2"/>
    <circle cx="106" cy="34" r="12" fill="none" stroke="rgba(255,95,210,0.45)" stroke-width="2"/>
  </g>
</svg>`;
}

function tutorInit() {
  const el = document.getElementById('lesson-tutor');
  if (!el) return;
  el.innerHTML = tutorSVG();
}
function tutorSpeakingState(on) {
  const el = document.getElementById('lesson-tutor');
  if (!el) return;
  el.classList.toggle('tutor-speaking', !!on);
}
function tutorGesture(kind) {
  const el = document.getElementById('lesson-tutor');
  if (!el) return;
  el.classList.remove('tutor-point', 'tutor-nod', 'tutor-cheer', 'tutor-puzzled');
  void el.offsetWidth;
  const cls = kind === 'nod' ? 'tutor-nod'
    : kind === 'cheer' ? 'tutor-cheer'
    : kind === 'puzzled' ? 'tutor-puzzled'
    : 'tutor-point';
  el.classList.add(cls);
  const dur = cls === 'tutor-cheer' ? 1100 : 900;
  setTimeout(() => el.classList.remove('tutor-point', 'tutor-nod', 'tutor-cheer', 'tutor-puzzled'), dur);
}
