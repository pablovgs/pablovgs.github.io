// Jeu de la vie de Conway sur une grille torique.
const MOTIF = [
  '.......#..#..............',
  '.......#..#..............',
  '.###...#..###...###..###.',
  '#...#..#..#..#.....#.#..#',
  '#...#..#..#..#..####.#..#',
  '#...#..#..#..#.#...#.#..#',
  '.###...#..###...####.###.',
  '.....................#...',
  '.....................#...',
];

export function suivante(g, L, H) {
  const n = new Uint8Array(L * H);
  for (let y = 0; y < H; y++) for (let x = 0; x < L; x++) {
    let s = 0;
    for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++)
      if (a || b) s += g[((y + a + H) % H) * L + ((x + b + L) % L)];
    n[y * L + x] = s === 3 || (s === 2 && g[y * L + x]) ? 1 : 0;
  }
  return n;
}

export function monter(boite) {
  const cv = boite.querySelector('canvas'), cx = cv.getContext('2d');
  const [jouer, remettre, vider] = boite.querySelectorAll('button');
  let L = 0, H = 0, taille = 1, g = new Uint8Array(0), minuteur = 0, largeur = 0;

  const peindre = () => {
    cx.clearRect(0, 0, cv.width, cv.height);
    cx.fillStyle = getComputedStyle(cv).color;
    g.forEach((v, i) => v && cx.fillRect((i % L) * taille + 0.5, Math.floor(i / L) * taille + 0.5, taille - 1, taille - 1));
  };
  const semer = () => {
    g = new Uint8Array(L * H);
    const w = MOTIF[0].length, h = MOTIF.length, k = Math.max(1, Math.floor((L * 0.8) / w));
    const x0 = (L - w * k) >> 1, y0 = (H - h * k) >> 1;
    MOTIF.forEach((r, y) => [...r].forEach((c, x) => {
      if (c === '#') for (let a = 0; a < k; a++) for (let b = 0; b < k; b++) g[(y0 + y * k + a) * L + x0 + x * k + b] = 1;
    }));
    peindre();
  };
  const arreter = () => { clearInterval(minuteur); minuteur = 0; jouer.textContent = jouer.dataset.lancer; };

  jouer.onclick = () => {
    if (minuteur) return arreter();
    minuteur = setInterval(() => { g = suivante(g, L, H); peindre(); }, 90);
    jouer.textContent = jouer.dataset.pause;
  };
  remettre.onclick = () => { arreter(); semer(); };
  vider.onclick = () => { arreter(); g.fill(0); peindre(); };

  const tracer = (e) => {
    if (!e.buttons) return;
    const r = cv.getBoundingClientRect(), x = Math.floor((e.clientX - r.x) / taille), y = Math.floor((e.clientY - r.y) / taille);
    if (x >= 0 && y >= 0 && x < L && y < H) { g[y * L + x] = 1; peindre(); }
  };
  cv.onpointerdown = tracer;
  cv.onpointermove = tracer;

  // La grille se crée quand elle devient visible et s'arrête quand sa face est cachée.
  new ResizeObserver(() => {
    const w = cv.clientWidth;
    if (!w) return arreter();
    if (w === largeur) return;
    largeur = w; arreter();
    const d = devicePixelRatio || 1;
    [L, H] = w < 600 ? [56, 40] : [112, 44];
    taille = w / L;
    cv.width = w * d; cv.height = H * taille * d;
    cv.style.height = H * taille + 'px';
    cx.setTransform(d, 0, 0, d, 0, 0);
    semer();
  }).observe(boite);
}
