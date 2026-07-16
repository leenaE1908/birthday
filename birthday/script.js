/* ============================================================
   ⚙️  EDIT THESE — the only settings you need to touch
   ============================================================ */
const CONFIG = {
  // The exact moment the page should unlock (local time, 24h format)
  birthdayDate: "2026-11-15T00:00:00",

  // Names shown on the lock screen and the big reveal headline
  lockDisplayName: "For My Everything",
  revealDisplayName: "My Second Amma",
  heroMessage: "Today the whole world gets a more brighter — because it's your day.",

  // Photos: add your own image paths/URLs here. Leave the array short
  // placeholders if you don't have images yet — they'll show a nice
  // fallback card instead of a broken image.
  photos: [
    { src: "images/photo1.jpg.jpeg", caption: "My everything 🥹 🌍🫂🩷✨" },
    { src: "images/photo2.jpg.jpeg", caption: "Azhagiiii 🫠👀💗" },
    { src: "images/photo3.jpg.jpeg", caption: "Birthday girl 😚😚🩷" },
    { src: "images/photo4.jpg.jpeg", caption: "Beautiful flowers 😍🩷✨" },
    
  ],

  // Set to true only while you're testing, so you can see the reveal
  // page without waiting for the real date. Set back to false before
  // sharing the link with your special person!
  DEV_PREVIEW_REVEAL: false
};

/* ============================================================
   STATE
   ============================================================ */
const lockScreen = document.getElementById('lock-screen');
const revealScreen = document.getElementById('reveal-screen');
document.getElementById('lockName').textContent = CONFIG.lockDisplayName;
document.getElementById('revealName').textContent = CONFIG.revealDisplayName;
document.getElementById('heroSub').textContent = CONFIG.heroMessage;

const birthday = new Date("2026-11-08T00:00:00").getTime();
const target = new Date("november 8 , 2026 00:00:00").getTime();

function isUnlocked(){
  return CONFIG.DEV_PREVIEW_REVEAL || Date.now() >= target;
}

function showReveal(){
  lockScreen.classList.add('hidden');
  revealScreen.classList.add('show');
  launchCelebration();
}

/* ============================================================
   COUNTDOWN
   ============================================================ */
function tickCountdown(){
  if(isUnlocked()){
    showReveal();
    clearInterval(countdownTimer);
    return;
  }
  const now = Date.now();
  const diff = Math.max(0, target- now);
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  document.getElementById('cd-days').textContent = String(d).padStart(2,'0');
  document.getElementById('cd-hours').textContent = String(h).padStart(2,'0');
  document.getElementById('cd-mins').textContent = String(m).padStart(2,'0');
  document.getElementById('cd-secs').textContent = String(s).padStart(2,'0');
}
let countdownTimer;
if(isUnlocked()){
  showReveal();
} else {
  tickCountdown();
  countdownTimer = setInterval(tickCountdown, 1000);
}

/* ============================================================
   STARS (canvas, twinkling)
   ============================================================ */
const starsCanvas = document.getElementById('stars-canvas');
const sctx = starsCanvas.getContext('2d');
let stars = [];
function sizeStars(){
  starsCanvas.width = window.innerWidth;
  starsCanvas.height = window.innerHeight;
  const count = Math.floor((starsCanvas.width * starsCanvas.height) / 9000);
  stars = Array.from({length: count}, () => ({
    x: Math.random()*starsCanvas.width,
    y: Math.random()*starsCanvas.height * 0.85,
    r: Math.random()*1.4 + 0.3,
    phase: Math.random()*Math.PI*2,
    speed: Math.random()*0.02 + 0.006
  }));
}
function drawStars(t){
  sctx.clearRect(0,0,starsCanvas.width,starsCanvas.height);
  for(const s of stars){
    const alpha = 0.35 + 0.65 * Math.abs(Math.sin(s.phase + t*s.speed));
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.r, 0, Math.PI*2);
    sctx.fillStyle = `rgba(255,244,214,${alpha})`;
    sctx.fill();
  }
  requestAnimationFrame(drawStars);
}
sizeStars();
requestAnimationFrame(drawStars);
window.addEventListener('resize', sizeStars);

/* ============================================================
   FLOATING HEARTS
   ============================================================ */
const heartField = document.getElementById('heartField');
const heartEmojis = ['💖','💕','💗','💓','❤️'];
function spawnHeart(){
  const h = document.createElement('div');
  h.className = 'heart';
  h.textContent = heartEmojis[Math.floor(Math.random()*heartEmojis.length)];
  const size = 14 + Math.random()*20;
  h.style.left = Math.random()*100 + 'vw';
  h.style.fontSize = size + 'px';
  h.style.setProperty('--drift', (Math.random()*140 - 70) + 'px');
  const dur = 9 + Math.random()*8;
  h.style.animationDuration = dur + 's';
  heartField.appendChild(h);
  setTimeout(()=>h.remove(), dur*1000 + 200);
}
setInterval(spawnHeart, 700);

/* ============================================================
   FALLING ROSE PETALS
   ============================================================ */
const petalField = document.getElementById('petalField');
function spawnPetal(){
  const p = document.createElement('div');
  p.className = 'petal';
  p.style.left = Math.random()*100 + 'vw';
  p.style.setProperty('--sway', (Math.random()*160 - 80) + 'px');
  const dur = 7 + Math.random()*7;
  p.style.animationDuration = dur + 's';
  p.style.opacity = 0.5 + Math.random()*0.4;
  const scale = 0.7 + Math.random()*0.9;
  p.style.transform = `scale(${scale})`;
  petalField.appendChild(p);
  setTimeout(()=>p.remove(), dur*1000 + 200);
}
setInterval(spawnPetal, 900);

/* ============================================================
   SPARKLES
   ============================================================ */
const sparkleField = document.getElementById('sparkleField');
function spawnSparkle(){
  const sp = document.createElement('div');
  sp.className = 'sparkle';
  sp.style.left = Math.random()*100 + 'vw';
  sp.style.top = Math.random()*100 + 'vh';
  sp.style.animationDuration = (1 + Math.random()*1.4) + 's';
  sparkleField.appendChild(sp);
  setTimeout(()=>sp.remove(), 3000);
}
setInterval(spawnSparkle, 350);

/* ============================================================
   DAY / NIGHT TOGGLE
   ============================================================ */
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', ()=>{
  document.body.classList.toggle('day-theme');
  themeToggle.textContent = document.body.classList.contains('day-theme') ? '☀️' : '🌙';
});

/* ============================================================
   MUSIC TOGGLE
   ============================================================ */
const musicToggle = document.getElementById('musicToggle');
const bgMusic = document.getElementById('bgMusic');
let playing = false;
musicToggle.addEventListener('click', ()=>{
  if(!playing){
    bgMusic.play().catch(()=>{ /* file missing or blocked — ignore quietly */ });
    playing = true;
    musicToggle.textContent = '🔊';
  } else {
    bgMusic.pause();
    playing = false;
    musicToggle.textContent = '🔈';
  }
});

/* ============================================================
   LOVE LETTER (envelope open)
   ============================================================ */
const envelope = document.getElementById('envelope');
const envelopeHint = document.getElementById('envelopeHint');
envelope.addEventListener('click', ()=>{
  envelope.classList.toggle('open');
  envelopeHint.style.opacity = envelope.classList.contains('open') ? '0' : '0.6';
});

/* ============================================================
   GALLERY
   ============================================================ */
const gallery = document.getElementById('gallery');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

CONFIG.photos.forEach((photo) => {

    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;

    const caption = document.createElement("div");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;

    item.appendChild(img);
    item.appendChild(caption);

    gallery.appendChild(item);
});
  
  


document.getElementById('lightbox-close').addEventListener('click', ()=> lightbox.classList.remove('show'));
lightbox.addEventListener('click', (e)=>{ if(e.target === lightbox) lightbox.classList.remove('show'); });


/* ============================================================
   GIFT BOX
   ============================================================ */
const gift = document.getElementById('gift');
const giftHint = document.getElementById('giftHint');
gift.addEventListener('click', ()=>{
  if(gift.classList.contains('open')) return;
  gift.classList.add('open');
  giftHint.style.opacity = '0';
  giftmsg.classList.add('show');
  burstConfetti(window.innerWidth/2, window.innerHeight*0.7, 70);
});
if (distance < 0) {
    clearInterval(timer);

    const music = document.getElementById("bgMusic");
    music.play();

    // 5 seconds song play aana apram surprise page open aagum
    setTimeout(() => {
        window.location.href = "surprise.html";
    }, 5000);
}

/* ============================================================
   CONFETTI + FIREWORKS (canvas)
   ============================================================ */
const fxCanvas = document.getElementById('fx-canvas');
const fxCtx = fxCanvas.getContext('2d');
function sizeFx(){ fxCanvas.width = window.innerWidth; fxCanvas.height = window.innerHeight; }
sizeFx();
window.addEventListener('resize', sizeFx);

let particles = [];
const confettiColors = ['#ff7ea6','#f3c969','#e63b6a','#ffd3e0','#fff4d6'];

function burstConfetti(x, y, count){
  for(let i=0;i<count;i++){
    const angle = Math.random()*Math.PI*2;
    const speed = 2 + Math.random()*6;
    particles.push({
      type:'confetti',
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed - 2,
      size: 4 + Math.random()*5,
      color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
      rot: Math.random()*Math.PI*2,
      vrot: (Math.random()-0.5)*0.3,
      life: 0,
      maxLife: 90 + Math.random()*40
    });
  }
}

function launchFirework(){
  const x = window.innerWidth*0.15 + Math.random()*window.innerWidth*0.7;
  const y = window.innerHeight*0.15 + Math.random()*window.innerHeight*0.3;
  const color = confettiColors[Math.floor(Math.random()*confettiColors.length)];
  const count = 44;
  for(let i=0;i<count;i++){
    const angle = (Math.PI*2*i)/count;
    const speed = 2.4 + Math.random()*2.2;
    particles.push({
      type:'spark',
      x, y,
      vx: Math.cos(angle)*speed,
      vy: Math.sin(angle)*speed,
      size: 2 + Math.random()*2,
      color,
      life: 0,
      maxLife: 55 + Math.random()*20
    });
  }
}

function animateFx(){
  fxCtx.clearRect(0,0,fxCanvas.width,fxCanvas.height);
  particles = particles.filter(p => p.life < p.maxLife);
  for(const p of particles){
    p.life++;
    p.x += p.vx;
    p.y += p.vy;
    if(p.type === 'confetti'){
      p.vy += 0.09;
      p.rot += p.vrot;
      fxCtx.save();
      fxCtx.translate(p.x, p.y);
      fxCtx.rotate(p.rot);
      fxCtx.globalAlpha = Math.max(0, 1 - p.life/p.maxLife);
      fxCtx.fillStyle = p.color;
      fxCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
      fxCtx.restore();
    } else {
      p.vy += 0.03;
      p.vx *= 0.99;
      fxCtx.beginPath();
      fxCtx.globalAlpha = Math.max(0, 1 - p.life/p.maxLife);
      fxCtx.fillStyle = p.color;
      fxCtx.arc(p.x, p.y, p.size, 0, Math.PI*2);
      fxCtx.fill();
    }
  }
  fxCtx.globalAlpha = 1;
  requestAnimationFrame(animateFx);
}
requestAnimationFrame(animateFx);

function launchCelebration(){
  // big confetti bursts from bottom corners + center
  burstConfetti(window.innerWidth*0.15, window.innerHeight*0.85, 90);
  burstConfetti(window.innerWidth*0.85, window.innerHeight*0.85, 90);
  burstConfetti(window.innerWidth*0.5, window.innerHeight*0.9, 60);

  // a little firework show for the first several seconds
  let count = 0;
  const fwInterval = setInterval(()=>{
    launchFirework();
    count++;
    if(count >= 7) clearInterval(fwInterval);
  }, 550);

  // gentle confetti drizzle continues for a bit longer
  const drizzle = setInterval(()=>{
    burstConfetti(Math.random()*window.innerWidth, -20, 6);
  }, 400);
  setTimeout(()=>clearInterval(drizzle), 9000);
}
