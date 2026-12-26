// Portage du moteur Python de My Scent (my_scent/engine.py), sans l'historique des ports.
// Parfums fictifs.
const COLONNES = ['meteo', 'sucre', 'frais', 'proj', 'tenue', 'cours', 'daily', 'date', 'special', 'pres', 'cout'];
export const PARFUMS = [
  [{ fr: 'Citron vert', en: 'Lime' }, { fr: 'vif, acidulé', en: 'sharp, zesty' }, 'chaud,sec', 2, 10, 5, 4, 9, 9, 5, 3, 2, 2],
  [{ fr: 'Menthe givrée', en: 'Frosted mint' }, { fr: 'glacé, propre', en: 'icy, clean' }, 'chaud,doux', 3, 9, 6, 5, 8, 9, 5, 2, 1, 2],
  [{ fr: 'Sel marin', en: 'Sea salt' }, { fr: 'iodé, léger', en: 'briny, light' }, 'chaud,doux,sec', 2, 9, 6, 6, 7, 8, 8, 6, 6, 5],
  [{ fr: 'Thé blanc', en: 'White tea' }, { fr: 'doux, discret', en: 'soft, quiet' }, 'doux,frais,sec', 3, 8, 4, 6, 9, 8, 6, 5, 4, 4],
  [{ fr: 'Figuier', en: 'Fig tree' }, { fr: 'vert, lacté', en: 'green, milky' }, 'doux,chaud', 5, 7, 6, 7, 7, 8, 8, 6, 5, 5],
  [{ fr: 'Bois clair', en: 'Pale wood' }, { fr: 'boisé, propre', en: 'woody, clean' }, 'doux,sec', 4, 6, 6, 7, 8, 8, 7, 5, 4, 4],
  [{ fr: 'Pomme rouge', en: 'Red apple' }, { fr: 'fruité, sucré', en: 'fruity, sweet' }, 'doux,froid,sec', 8, 6, 8, 8, 8, 9, 8, 6, 2, 2],
  [{ fr: 'Café serré', en: 'Short espresso' }, { fr: 'torréfié, chaud', en: 'roasted, warm' }, 'froid,doux', 7, 3, 8, 8, 8, 7, 8, 6, 2, 3],
  [{ fr: 'Iris gris', en: 'Grey iris' }, { fr: 'poudré, élégant', en: 'powdery, elegant' }, 'doux,froid,sec', 5, 5, 6, 8, 4, 6, 9, 9, 8, 8],
  [{ fr: 'Cuir usé', en: 'Worn leather' }, { fr: 'fumé, sec', en: 'smoky, dry' }, 'froid,sec', 3, 3, 8, 9, 3, 4, 9, 9, 7, 7],
  [{ fr: 'Vanille noire', en: 'Black vanilla' }, { fr: 'gourmand, dense', en: 'rich, dense' }, 'froid', 9, 2, 8, 9, 3, 4, 10, 9, 8, 8],
  [{ fr: 'Oud de minuit', en: 'Midnight oud' }, { fr: 'opulent, intense', en: 'opulent, intense' }, 'froid,sec', 6, 1, 10, 10, 1, 2, 8, 10, 10, 10],
].map(([nom, style, ...v]) => {
  const p = Object.fromEntries(COLONNES.map((c, i) => [c, v[i]]));
  return { ...p, nom, style, meteo: p.meteo.split(',') };
});

function noteTemperature(p, t) {
  const f = p.frais, s = p.sucre, x = (p.proj + p.tenue) / 2;
  if (t <= 8) return s * 0.4 + x * 0.4 + (10 - f) * 0.2;
  if (t <= 14) return s * 0.35 + x * 0.3 + f * 0.35;
  if (t <= 20) return s * 0.25 + x * 0.2 + f * 0.55;
  if (t <= 27) return f * 0.65 + (10 - s) * 0.2 + (10 - x) * 0.15;
  return f * 0.75 + (10 - s) * 0.15 + (10 - x) * 0.1;
}

function noteMeteo(p, m) {
  if (p.meteo.includes(m)) return 10;
  if (m === 'soleil' && p.meteo.includes('chaud')) return 8;
  if (m === 'pluie' && p.meteo.includes('doux')) return 7;
  return 5;
}

function notePerso(p, o) {
  if (o === 'cours') return (10 - p.cout) * 0.6 + (10 - p.pres) * 0.4;
  if (o === 'daily') return (10 - p.cout) * 0.5 + (10 - p.pres) * 0.3 + p.daily * 0.2;
  if (o === 'date') return p.date * 0.6 + p.special * 0.25 + (10 - p.pres) * 0.15;
  return p.special * 0.6 + p.date * 0.3 + p.proj * 0.1;
}

export function recommander(temperature, meteo, occasion) {
  return PARFUMS.map((p) => {
    const parts = [p[occasion] * 0.35, notePerso(p, occasion) * 0.35, noteTemperature(p, temperature) * 0.2, noteMeteo(p, meteo) * 0.1];
    return { p, parts, score: parts.reduce((a, b) => a + b, 0) };
  }).sort((a, b) => b.score - a.score);
}
