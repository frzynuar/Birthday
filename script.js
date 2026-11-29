// ============================================================
// UTIL
// ============================================================

const pages = document.querySelectorAll('.page');

let currentPage = 0;

pages[0].classList.add('active');
pages[0].classList.add('is-active');



document.querySelectorAll('.next-btn')
.forEach(btn => {

    btn.addEventListener('click', () => {

        if(currentPage < pages.length - 1){

            showPage(currentPage + 1);

        }

    });

});

const replayBtn = document.getElementById('replayBtn');

if(replayBtn){

    replayBtn.addEventListener('click', () => {

        if(giftBox) giftBox.classList.remove('opened');

        if(giftHint){
            giftHint.style.display = '';
        }

        typedLetter.innerHTML = "";
        typingStarted = false;
        memoryBtn.classList.remove("show");

        showPage(0);

    });

}

function showPage(index){

    if(mainVideo){
        mainVideo.pause();
    }

    pages[currentPage].classList.remove('active');
    pages[currentPage].classList.remove('is-active');

    currentPage = index;

    pages[currentPage].classList.add('active');

    setTimeout(() => {
        pages[currentPage].classList.add('is-active');
    }, 100);

    if(index === 3){

        setTimeout(() => {
            startTyping();
        }, 800);

    }

        if(index === 7){
            setTimeout(startFinaleTyping, 600);
        } else {
            stopFinaleTyping();
        }
}

const rand = (min, max) => Math.random() * (max - min) + min;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function makeEl(tag, className, parent){
  const el = document.createElement(tag);
  el.className = className;
  parent.appendChild(el);
  return el;
}

// ============================================================
// SCROLL REVEAL + SEAL PROGRESS + ACTIVE PAGE TRACKING
// ============================================================
// const sealProgress = document.getElementById('sealProgress');
const CIRC = 289; // 2 * PI * 46

// function onScroll(){
//   const scrollTop = window.scrollY;
//   const docHeight = document.documentElement.scrollHeight - window.innerHeight;
//   const pct = docHeight > 0 ? scrollTop / docHeight : 0;
//   if(sealProgress){
//     sealProgress.style.strokeDashoffset = `${CIRC - pct * CIRC}`;
//   }
// }
// window.addEventListener('scroll', onScroll, { passive: true });

// const observer = new IntersectionObserver((entries) => {
//   entries.forEach(entry => {
//     if(entry.isIntersecting && entry.intersectionRatio > 0.3){
//       entry.target.classList.add('is-active');
//     }
//   });
// }, { threshold: [0.3] });
// pages.forEach(p => observer.observe(p));

// page 1 is visible on load
window.addEventListener('DOMContentLoaded', () => {
  pages[0].classList.add('is-active');
});

// "Open Your Letter" button -> scroll to page 2
const openBtn = document.getElementById('openBtn');
const targetDate = new Date(
    "2026-12-02T00:00:00"
);

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownText = document.getElementById('countdownText');

function updateCountdown(){

    const now = new Date();

    const distance =
        targetDate.getTime() - now.getTime();

    if(distance <= 0){

        daysEl.textContent = "00";
        hoursEl.textContent = "00";
        minutesEl.textContent = "00";
        secondsEl.textContent = "00";

        countdownText.textContent =
            "Hari spesialnya telah tiba ❤";

        openBtn.disabled = false;

        openBtn.classList.remove('locked');

        openBtn.innerHTML =
            'Open Your Letter ❤';

        return;
    }

    const days =
        Math.floor(distance / (1000*60*60*24));

    const hours =
        Math.floor(
            (distance % (1000*60*60*24))
            / (1000*60*60)
        );

    const minutes =
        Math.floor(
            (distance % (1000*60*60))
            / (1000*60)
        );

    const seconds =
        Math.floor(
            (distance % (1000*60))
            / 1000
        );

    daysEl.textContent =
        String(days).padStart(2,'0');

    hoursEl.textContent =
        String(hours).padStart(2,'0');

    minutesEl.textContent =
        String(minutes).padStart(2,'0');

    secondsEl.textContent =
        String(seconds).padStart(2,'0');
}

updateCountdown();

setInterval(updateCountdown,1000);
if(openBtn){

    openBtn.addEventListener('click', () => {

        if(openBtn.disabled) return;

        showPage(1);

    });

}

// ============================================================
// CUSTOM CURSOR HEART (desktop only)
// ============================================================
const cursorHeart = document.getElementById('cursorHeart');
if(window.matchMedia('(hover: hover) and (pointer: fine)').matches && cursorHeart){
  let cx = 0, cy = 0, tx = 0, ty = 0;
  window.addEventListener('mousemove', (e) => {
    tx = e.clientX; ty = e.clientY;
    cursorHeart.classList.add('active');
  });
  function animateCursor(){
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursorHeart.style.transform = `translate(${cx}px, ${cy}px) translate(-50%,-50%)`;
    requestAnimationFrame(animateCursor);
  }
  animateCursor();
  cursorHeart.textContent = '♥';
}

// ============================================================
// PAGE 1 — STARFIELD CANVAS
// ============================================================
function initStarfield(canvasId, density = 1){
  const canvas = document.getElementById(canvasId);
  if(!canvas) return;
  const ctx = canvas.getContext('2d');
  const pageEl = canvas.closest('.page');
  let stars = [];
  let w, h;

  function resize(){
    const parent = canvas.parentElement;
    w = canvas.width = parent.offsetWidth;
    h = canvas.height = parent.offsetHeight;
    const count = Math.floor((w * h) / 12000 * density);
    stars = Array.from({ length: count }, () => ({
      x: rand(0, w),
      y: rand(0, h),
      r: rand(0.4, 1.8),
      baseAlpha: rand(0.25, 1),
      twinkleSpeed: rand(0.4, 1.6),
      phase: rand(0, Math.PI * 2),
      drift: rand(-0.015, 0.015)
    }));
  }
  resize();
  window.addEventListener('resize', resize);

  let t = 0;
  function draw(){
    if(pageEl && !pageEl.classList.contains('active')){
      requestAnimationFrame(draw);
      return;
    }
    t += 0.016;
    ctx.clearRect(0, 0, w, h);
    stars.forEach(s => {
      const alpha = s.baseAlpha * (0.55 + 0.45 * Math.sin(t * s.twinkleSpeed + s.phase));
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,248,240,${Math.max(0, alpha)})`;
      ctx.fill();
      s.y += s.drift;
      if(s.y < 0) s.y = h;
      if(s.y > h) s.y = 0;
    });
    if(!reducedMotion) requestAnimationFrame(draw);
  }
  draw();
}
initStarfield('starsCanvas', 1);
initStarfield('finaleCanvas', 1.4);
initStarfield('memoryStars', 1);
initStarfield('videoStars', 1);
initStarfield('wishStars', 1);

// ============================================================
// GENERIC FLOATING PARTICLE LAYER (CSS-driven, DOM-based)
// kind: 'dot' | 'heart' | 'sparkle' | 'petal'
// ============================================================
function spawnFloatLayer(containerId, kind, count){
  const container = document.getElementById(containerId);
  if(!container) return;
  const symbols = { heart: '♥', sparkle: '✦', petal: '' };

  for(let i = 0; i < count; i++){
    const el = document.createElement('div');
    const size = kind === 'petal' ? rand(8, 16) : rand(10, 22);
    const left = rand(0, 100);
    const delay = rand(0, 12);
    const duration = rand(9, 18);
    const drift = rand(-60, 60);

    el.className = `float-${kind === 'dot' ? 'particle' : kind}`;
    el.style.left = `${left}%`;
    el.style.top = kind === 'petal' ? '-5%' : `${rand(0, 100)}%`;
    el.style.fontSize = `${size}px`;
    if(kind === 'dot'){
      el.style.width = `${size}px`;
      el.style.height = `${size}px`;
    }
    if(kind === 'petal'){
      el.style.width = `${size}px`;
      el.style.height = `${size * 0.8}px`;
    }
    const peakOpacity = rand(0.35, 0.9);
    el.style.opacity = '0';
    if(symbols[kind]) el.textContent = symbols[kind];

    container.appendChild(el);

    if(!reducedMotion){
      const animName = kind === 'petal' ? 'petalFall' : 'particleFloat';
      el.style.animation = `${animName} ${duration}s linear ${delay}s infinite`;
      el.style.setProperty('--drift', `${drift}px`);
      el.style.setProperty('--peak-op', String(peakOpacity));
    } else {
      el.style.opacity = String(peakOpacity * 0.6);
    }
  }
}

// inject keyframes for float layers (shared, defined once)
const floatKeyframes = document.createElement('style');
floatKeyframes.textContent = `
@keyframes particleFloat {
  0%   { transform: translate(0,0) scale(1); opacity:0; }
  10%  { opacity: var(--peak-op, .8); }
  50%  { transform: translate(var(--drift,20px), -45vh) scale(1.1); }
  90%  { opacity: var(--peak-op, .8); }
  100% { transform: translate(calc(var(--drift,20px) * 1.6), -95vh) scale(0.9); opacity:0; }
}
@keyframes petalFall {
  0%   { transform: translate(0,0) rotate(0deg); opacity:0; }
  8%   { opacity:.85; }
  100% { transform: translate(var(--drift,20px), 115vh) rotate(380deg); opacity:0; }
}
`;
document.head.appendChild(floatKeyframes);

// PAGE 1: soft particles (dust of light)
spawnFloatLayer('particles1', 'dot', 26);
// PAGE 2: sparkles + floating hearts (gift magic)
spawnFloatLayer('sparkles2', 'sparkle', 18);
// PAGE 6: falling rose petals
spawnFloatLayer('petals6', 'petal', 22);
// PAGE 7: thousands... (scaled for perf) tiny glow particles + hearts
spawnFloatLayer('finaleHearts', 'heart', 20);
spawnFloatLayer('finaleHearts', 'sparkle', 30);

// ============================================================
// PAGE 2 — GIFT BOX INTERACTION
// ============================================================
const giftBox = document.getElementById('giftBox');
const giftReveal = document.getElementById('giftReveal');
const giftHint = document.getElementById('giftHint');

if(giftBox){
  giftBox.addEventListener('click', () => {

    if(giftBox.classList.contains('opened'))
        return;

    giftBox.classList.add('opened');

    if(giftHint)
        giftHint.style.display = 'none';

    setTimeout(() => {

        showPage(2);

    }, 1500);

});
}

const letterBtn =
    document.getElementById('letterBtn');

if(letterBtn){

    letterBtn.addEventListener('click', () => {

        showPage(3);

    });

}

const letterText = `HAPPY BIRTHDAY SAYANGKUUU ❤


Selamat ulang tahun yaa cintaa! Hari ini hari yang spesial banget karena hari ini adalah hari lahir orang yang paling berarti di hidupku.

Terima kasih udah selalu ada, udah bikin hari-hariku lebih bahagia, dan udah menjadi alasan aku senyum setiap hari. Aku bersyukur banget bisa kenal dan punya kamu sampai sekarang.

Di umur yang baru ini, aku cuma mau doain semoga semua hal baik selalu datang ke hidup kamu. Semoga sehat selalu, panjang umur, dimudahkan segala urusannya, dan semua impian kamu bisa tercapai satu per satu.

Tetap jadi pribadi yang kuat, baik, dan hebat seperti sekarang ya. Jangan lupa kalau aku selalu ada buat kamu dalam keadaan apa pun.

Sekali lagi, selamat ulang tahun sayangku. Semoga hari ini penuh kebahagiaan dan tahun ini menjadi tahun terbaik untuk kamu

I love you, today, tomorrow, and always. ❤`;

const typedLetter =
    document.getElementById("typedLetter");

const memoryBtn =
    document.getElementById("memoryBtn");

let typingStarted = false;

function startTyping(){

    if(typingStarted) return;

    typingStarted = true;

    let i = 0;

    function type(){

        if(i < letterText.length){

            if(letterText[i] === "\n"){
                typedLetter.innerHTML += "\n";
            }
            else{
                typedLetter.innerHTML += letterText[i];
            }

            i++;

            const speed =
                letterText[i] === "." ||
                letterText[i] === "," ||
                letterText[i] === "\n"
                    ? 180
                    : 35;

            setTimeout(type, speed);
        }
        else{

            memoryBtn.classList.add("show");

        }
    }

    type();
}

// ============================================================
// PAGE 5 — VIDEO FALLBACK HANDLING
// ============================================================
const mainVideo = document.getElementById('mainVideo');
const videoFallback = document.getElementById('videoFallback');
if(mainVideo && videoFallback){
  mainVideo.addEventListener('error', () => {
    videoFallback.style.display = 'flex';
    mainVideo.style.display = 'none';
  });
  // also check on load if source resolves
  mainVideo.addEventListener('loadedmetadata', () => {
    videoFallback.style.display = 'none';
  });
  // initial check after a tick — if no metadata loads soon, assume missing file
  setTimeout(() => {
    if(mainVideo.readyState === 0){
      videoFallback.style.display = 'flex';
      mainVideo.style.display = 'none';
    }
  }, 1200);
}

// ============================================================
// CUSTOM VIDEO CONTROLS
// ============================================================
const bigPlay = document.getElementById('bigPlay');
const miniPlay = document.getElementById('miniPlay');
const vTime = document.getElementById('vTime');
const vProgress = document.getElementById('vProgress');
const vProgressFill = document.getElementById('vProgressFill');

if(mainVideo && bigPlay){

  const fmt = (s) => {
    if(isNaN(s)) return '0:00';
    return Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');
  };

  const togglePlay = () => {
    if(mainVideo.paused) mainVideo.play();
    else mainVideo.pause();
  };

  const updateTime = () => {
    vTime.textContent = `${fmt(mainVideo.currentTime)} / ${fmt(mainVideo.duration)}`;
    const pct = mainVideo.duration ? (mainVideo.currentTime / mainVideo.duration) * 100 : 0;
    vProgressFill.style.width = pct + '%';
  };

  bigPlay.addEventListener('click', togglePlay);
  miniPlay.addEventListener('click', togglePlay);
  mainVideo.addEventListener('click', togglePlay);

  mainVideo.addEventListener('play', () => {
    bigPlay.classList.add('hidden');
    miniPlay.innerHTML = '&#10074;&#10074;';
  });

  mainVideo.addEventListener('pause', () => {
    bigPlay.classList.remove('hidden');
    miniPlay.innerHTML = '&#9654;';
  });

  mainVideo.addEventListener('timeupdate', updateTime);
  mainVideo.addEventListener('loadedmetadata', updateTime);

  vProgress.addEventListener('click', (e) => {
    const rect = vProgress.getBoundingClientRect();
    const pct = (e.clientX - rect.left) / rect.width;
    if(mainVideo.duration) mainVideo.currentTime = pct * mainVideo.duration;
  });

    mainVideo.addEventListener('error', () => {
    bigPlay.style.display = 'none';
  });

}

  // ============================================================
    // FINALE — TYPEWRITER (ketik, hapus, ketik lagi)
    // ============================================================
    const finaleTyped = document.getElementById('finaleTyped');
    const finalePhrases = ['Happy Birthday', 'With All My Love', 'Always & Forever'];
    let finaleRun = 0;

    function stopFinaleTyping(){
    finaleRun++;
    if(finaleTyped) finaleTyped.textContent = '';
    }

    function startFinaleTyping(){
    if(!finaleTyped || currentPage !== 7) return;

    const run = ++finaleRun;
    finaleTyped.textContent = '';

    const wait = (ms) => new Promise(r => setTimeout(r, ms));

    (async () => {
        await wait(500);

        for(let p = 0; p < finalePhrases.length; p++){
        const text = finalePhrases[p];

        // ketik
        for(let i = 1; i <= text.length; i++){
            if(run !== finaleRun) return;
            finaleTyped.textContent = text.slice(0, i);
            await wait(90);
        }

        // kalimat terakhir dibiarkan tampil
        if(p === finalePhrases.length - 1) break;

        await wait(1500);

        // hapus
        for(let i = text.length - 1; i >= 0; i--){
            if(run !== finaleRun) return;
            finaleTyped.textContent = text.slice(0, i);
            await wait(45);
        }

        await wait(400);
        }
    })();
    }