const poems = [
  {
    label: "Melhor Amigo",
    sub: "caixinha 1",
    title: "Melhor Amigo",
    body: `Um melhor amigo é alguém confiado
Tem cada segredo bem guardado
Cada momento bem lembrado
Isso é um melhor amigo
Um melhor amigo não tem igual
E alguém muito especial
Um ombro em meio a provação
Conforto em meio a perdição
Isso é um melhor amigo
Pra minha melhor amiga eu escrevo este poema
vindo de todo meu coração
Te amo com toda minha força
Você não sabe do meu amor a imensidão
Feliz aniversário!
Minha melhor amiga`,
    sign: "~De um garoto que te ama muito"
  },
  {
    label: "Luz",
    sub: "caixinha 2",
    title: "Luz",
    body: `Minha melhor amiga
Não sei como me expressar
Nem como começar
Mas aqui vai
Te amo com todo meu prezar
Luz em meio a perdição
Sorriso em meio a aflição
Noites de sono perdidas no acto do conversar
Não entendo o amor, mas sei que te amo
Estou falando de querer te ver feliz
Estou falando de querer te ver sorrir
Estou falando que te quero bem, tendo o melhor no mundo!
Não apenas porque me importo, ou amo
mas porque tu és a melhor amiga no mundo
Mais um ano de vida
Mais uma jornada
Podes ser presa
18 anos, uma grande dádiva
Viva, aproveita seu dia
Uma coisa tão monotona é a vida
Tu fazes ela ter cor, então que o teu dia seja cheio de cor
Nada de dor e muito amor!
Farol no meio do oceano
Para o mundo uma luz`,
    sign: "~Minha melhor amigaaa, feliz aniversário"
  },
  {
    label: "Não te conheço a muito tempo",
    sub: "caixinha 3",
    title: "",
    body: `Não te conheço a muito tempo
Não sei seu gosto
Apenas adoro falar contigo
Passar horas a conversar
Rir e deixar o vento nos levar
E cada segundo ao teu lado aproveitar
3 poemas, 3 ideias mas apenas uma pessoa
Apenas um propósito e desejo
Te felicitar e mostrar
Mostrar o tanto que és importante
Mostrar o tanto que te amo e
Mostrar o tanto que és valiosa
Se não demostrei direito então
Desculpa por não demostrar direito
Desculpa por não ser o melhor o tempo todo
Nem sempre o mundo é perfeito
Nem sempre as coisas vão conforme o nosso desejo
Mas espero que neste dia, tudo seja maravilhoso
Um beijoooo!!`,
    sign: "~Do teu besttt"
  }
];

const boxesEl = document.getElementById('boxes');
const overlay = document.getElementById('overlay');
const letterTitle = document.getElementById('letter-title');
const letterBody = document.getElementById('letter-body');
const closeBtn = document.getElementById('close-btn');
const finale = document.getElementById('finale');
let lastFocused = null;
let openedCount = 0;
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

poems.forEach((poem, i) => {
  const gift = document.createElement('div');
  gift.className = 'gift';
  gift.tabIndex = 0;
  gift.setAttribute('role','button');
  gift.setAttribute('aria-label', 'Abrir ' + poem.sub);
  gift.innerHTML = `
    <div class="gift-stage">
      <div class="lid"></div>
      <div class="box-body"></div>
      <div class="ribbon-v"></div>
    </div>
    <p class="gift-label">${poem.label}<span class="gift-sub">${poem.sub}</span></p>
  `;
  const open = () => openLetter(gift, poem);
  gift.addEventListener('click', open);
  gift.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' || e.key === ' '){ e.preventDefault(); open(); }
  });
  boxesEl.appendChild(gift);
});

function openLetter(gift, poem){
  lastFocused = gift;
  const wasOpen = gift.classList.contains('open');
  gift.classList.add('open');

  if(!wasOpen){
    setTimeout(() => gift.classList.add('done'), 550);
    const rect = gift.getBoundingClientRect();
    burstConfetti(rect.left + rect.width/2, rect.top + 30);
    openedCount++;
    if(openedCount === poems.length){
      setTimeout(() => {
        finale.classList.add('show');
        burstConfetti(window.innerWidth/2, window.innerHeight*0.3, 80);
      }, 700);
    }
  }

  letterTitle.textContent = poem.title || '';
  letterTitle.style.display = poem.title ? 'block' : 'none';
  letterBody.innerHTML = '';
  letterBody.textContent = poem.body;
  const signEl = document.createElement('span');
  signEl.className = 'signoff';
  signEl.textContent = poem.sign;
  letterBody.appendChild(signEl);

  overlay.classList.add('show');
  closeBtn.focus();
}

function closeLetter(){
  overlay.classList.remove('show');
  if(lastFocused) lastFocused.focus();
}

closeBtn.addEventListener('click', closeLetter);
overlay.addEventListener('click', (e) => { if(e.target === overlay) closeLetter(); });
document.addEventListener('keydown', (e) => { if(e.key === 'Escape' && overlay.classList.contains('show')) closeLetter(); });

const speckCount = window.innerWidth < 480 ? 8 : 18;
for(let i=0; i<speckCount; i++){
  const s = document.createElement('div');
  s.className = 'speck';
  const size = 2 + Math.random()*4;
  s.style.width = size + 'px';
  s.style.height = size + 'px';
  s.style.left = Math.random()*100 + 'vw';
  s.style.top = 100 + Math.random()*20 + 'vh';
  s.style.animationDuration = (14 + Math.random()*14) + 's';
  s.style.animationDelay = (Math.random()*10) + 's';
  document.body.appendChild(s);
}

const canvas = document.getElementById('confetti-canvas');
const ctx = canvas.getContext('2d');
let confettiParticles = [];
let confettiRunning = false;

function resizeCanvas(){
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

const confettiColors = ['#e8b4bc', '#cf9a5c', '#e3bd8c', '#f7efe3', '#d99aa3'];

function burstConfetti(x, y, count){
  if(reduceMotion) return;
  const n = count || 36;
  for(let i=0; i<n; i++){
    confettiParticles.push({
      x, y,
      vx: (Math.random()-0.5) * 8,
      vy: -(Math.random()*7 + 4),
      size: 4 + Math.random()*5,
      color: confettiColors[Math.floor(Math.random()*confettiColors.length)],
      rotation: Math.random()*Math.PI*2,
      vr: (Math.random()-0.5) * 0.3,
      life: 0,
      maxLife: 80 + Math.random()*40
    });
  }
  if(!confettiRunning){
    confettiRunning = true;
    requestAnimationFrame(animateConfetti);
  }
}

function animateConfetti(){
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles.forEach(p => {
    p.vy += 0.18;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.vr;
    p.life++;
    const alpha = Math.max(0, 1 - p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rotation);
    ctx.fillStyle = p.color;
    ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size*0.6);
    ctx.restore();
  });
  confettiParticles = confettiParticles.filter(p => p.life < p.maxLife && p.y < canvas.height + 40);
  if(confettiParticles.length > 0){
    requestAnimationFrame(animateConfetti);
  } else {
    confettiRunning = false;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

if(!reduceMotion){
  setTimeout(() => burstConfetti(window.innerWidth/2, 40, 26), 500);
}
