// ========================
//  EMAILJS CONFIG
// ========================
const EMAILJS_PUBLIC_KEY  = 'zOl6Gk6rycGqpw5km';
const EMAILJS_SERVICE_ID  = 'service_me39i4c';
const EMAILJS_TEMPLATE_ID = 'template_uetf5hm';

// ========================
//  STATE
// ========================
let playerName  = '';
let giftsOpened = 0;

// ========================
//  INIT EMAILJS
// ========================
document.addEventListener('DOMContentLoaded', () => {
  emailjs.init(EMAILJS_PUBLIC_KEY);

  const nameInput = document.getElementById('name-input');
  if (nameInput) {
    nameInput.addEventListener('keydown', e => {
      if (e.key === 'Enter') checkName();
    });
  }
});

// ========================
//  NAVIGASI
// ========================
function goTo(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

// ========================
//  CEK NAMA
// ========================
function checkName() {
  const input = document.getElementById('name-input').value.trim();
  const hint  = document.getElementById('name-hint');

  if (!input) {
    hint.textContent = 'Nama kamu kosong nih.';
    return;
  }

  playerName = input;
  document.getElementById('final-name').textContent = playerName;

  if (input.toLowerCase() === 'joan') {
    hint.textContent = 'Ini beneran buat kamu, Joan.';
    setTimeout(() => goTo('screen-broken'), 1000);
  } else {
    hint.textContent = '';
    goTo('screen-broken');
  }
}

// ========================
//  SISTEM HADIAH
// ========================
function openGift(num) {
  const card   = document.getElementById('gift' + num);
  const reveal = document.getElementById('gift-reveal-' + num);

  if (card.classList.contains('opened')) return;

  card.classList.add('opened');
  card.querySelector('.gift-icon').textContent = num === 1 ? '🌹' : '🤖';
  reveal.style.display = 'block';

  giftsOpened++;
  if (giftsOpened >= 2) {
    setTimeout(() => {
      document.getElementById('gift-next-btn').style.display = 'inline-block';
    }, 400);
  }
}

// ========================
//  ENDING + KIRIM EMAIL
// ========================
const answerLabels = {
  yes:   'Gua juga suka Ale.',
  maybe: 'Boleh gua pikir dulu?',
  no:    'Gua perlu waktu...'
};

function showEnding(type) {
  const statusEl = document.getElementById('send-status');
  statusEl.textContent = 'Mengirim...';

  // Kirim email ke Ale
  const now = new Date();
  const timeStr = now.toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

  emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, {
    from_name: playerName || 'Joan',
    message:   answerLabels[type],
    time:      timeStr
  }).then(() => {
    statusEl.textContent = '';
    goTo('screen-ending');
    renderEnding(type);
  }).catch(() => {
    // Tetap lanjut ke ending meski email gagal
    statusEl.textContent = '';
    goTo('screen-ending');
    renderEnding(type);
  });
}

function renderEnding(type) {
  const container = document.getElementById('ending-content');

  if (type === 'yes') {
    container.innerHTML = `
      <div class="ending-box">
        <span class="ending-emoji">🌸</span>
        <h2 class="ending-title">Ale bilang "Will you be my girlfriend?"</h2>
        <p class="ending-text">
          Jaraknya masih 3.000 km.<br/>
          Penerbangannya masih 10 jam.<br/><br/>
          Tapi sekarang ada sesuatu yang bikin jarak itu terasa kurang soal.<br/>
          Bunga sama Gundamnya nyusul.<br/>
          <strong>Perasaannya udah nyampe duluan.(Bilang Iya kalau mau jadi my bini)</strong>
        </p>
      </div>
      <button class="btn" onclick="restart()">Dari awal lagi</button>
    `;
    launchConfetti();

  } else if (type === 'maybe') {
    container.innerHTML = `
      <div class="ending-box">
        <span class="ending-emoji">🌙</span>
        <h2 class="ending-title">Ale ngerti.</h2>
        <p class="ending-text">
          Perasaan nggak harus langsung dijawab.<br/><br/>
          Ale masih di Jakarta. Joan masih di Timika.<br/><br/>
          Dan Ale masih di sana — nggak kemana-mana.<br/>
          <strong>Sama kayak Joan waktu itu.</strong>
        </p>
      </div>
      <button class="btn" onclick="restart()">Dari awal lagi</button>
    `;

  } else {
    container.innerHTML = `
      <div class="ending-box">
        <span class="ending-emoji">🌧️</span>
        <h2 class="ending-title">Oke.</h2>
        <p class="ending-text">
          Ale tau perasaan nggak bisa dipaksa.<br/><br/>
          Tapi satu hal yang Ale mau Joan tau:<br/><br/>
          <em>"Makasih udah mau baca sampai sini.<br/>
          Makasih udah pernah nunggu waktu itu."</em><br/><br/>
          Bunga sama Gundam-nya masih ada.<br/>
          <strong>Jaga diri baik-baik, Joan.</strong>
        </p>
      </div>
      <button class="btn" onclick="restart()">Dari awal lagi</button>
    `;
  }
}

// ========================
//  RESTART
// ========================
function restart() {
  playerName  = '';
  giftsOpened = 0;

  ['gift1', 'gift2'].forEach((id, i) => {
    const card = document.getElementById(id);
    if (card) {
      card.classList.remove('opened');
      card.querySelector('.gift-icon').textContent = '🎁';
    }
    const reveal = document.getElementById('gift-reveal-' + (i + 1));
    if (reveal) reveal.style.display = 'none';
  });

  const nextBtn = document.getElementById('gift-next-btn');
  if (nextBtn) nextBtn.style.display = 'none';

  const nameInput = document.getElementById('name-input');
  if (nameInput) nameInput.value = '';

  const statusEl = document.getElementById('send-status');
  if (statusEl) statusEl.textContent = '';

  goTo('screen-intro');
}

// ========================
//  CONFETTI
// ========================
function launchConfetti() {
  const colors = ['#ff6b9d', '#c44dff', '#ffd700', '#7bffb3', '#4daaff', '#ffb3d1'];
  const wrap   = document.createElement('div');
  wrap.className = 'confetti-container';
  document.body.appendChild(wrap);

  for (let i = 0; i < 70; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const size = Math.random() * 8 + 5;
    piece.style.left              = Math.random() * 100 + 'vw';
    piece.style.width             = size + 'px';
    piece.style.height            = size + 'px';
    piece.style.background        = colors[Math.floor(Math.random() * colors.length)];
    piece.style.borderRadius      = Math.random() > 0.5 ? '50%' : '3px';
    piece.style.animationDuration = (Math.random() * 2 + 2) + 's';
    piece.style.animationDelay    = (Math.random() * 1.5) + 's';
    wrap.appendChild(piece);
  }

  setTimeout(() => wrap.remove(), 5000);
}
