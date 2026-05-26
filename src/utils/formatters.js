export function formatPct(val) {
  if (val === null || val === undefined) return '—'
  return Math.round(val) + '%'
}

export function formatNumber(val) {
  if (val === null || val === undefined) return '—'
  return val.toLocaleString('fr-FR')
}

export function labelSelectivite(s) {
  if (!s) return 'Inconnu'
  if (s.includes('très')) return 'Très sélective'
  if (s.includes('non')) return 'Non sélective'
  if (s.includes('sélective')) return 'Sélective'
  return s
}

export function badgeClassSelectivite(s) {
  if (!s) return 'badge-primary'
  if (s.includes('très')) return 'badge-tres-selective'
  if (s.includes('non')) return 'badge-non-selective'
  return 'badge-selective'
}

export function labelBac(serie) {
  const map = {
    gen: 'Général',
    tec: 'Technologique',
    pro: 'Professionnel',
    autre: 'Autre',
  }
  return map[serie] || serie
}

export function labelMention(mention) {
  const map = {
    sans: 'Sans mention',
    ab: 'Assez Bien',
    b: 'Bien',
    tb: 'Très Bien',
    tbf: 'TB avec Félicitations',
  }
  return map[mention] || mention
}

export function tauxAccesColor(taux) {
  if (taux === null || taux === undefined) return 'var(--text-secondary)'
  if (taux >= 70) return 'var(--success)'
  if (taux >= 40) return 'var(--warning)'
  return 'var(--danger)'
}

export function estimerChances(formation, serieBac, moyenne) {
  if (!formation) return { score: 0, label: 'Indisponible', color: 'var(--text-secondary)' }

  let score = 0

  const pctSerie = serieBac === 'gen' ? formation.profil.pctGen
    : serieBac === 'tec' ? formation.profil.pctTec
    : serieBac === 'pro' ? formation.profil.pctPro
    : 30

  score += Math.min(pctSerie * 0.4, 40)

  const taux = formation.tauxAcces || 50
  score += Math.min(taux * 0.3, 30)

  let mentionBonus = 0
  if (moyenne >= 16) mentionBonus = 30
  else if (moyenne >= 14) mentionBonus = 20
  else if (moyenne >= 12) mentionBonus = 10
  else if (moyenne >= 10) mentionBonus = 5
  score += mentionBonus

  score = Math.min(Math.max(Math.round(score), 0), 100)

  let label, color
  if (score >= 70) { label = 'Bonnes chances'; color = 'var(--success)' }
  else if (score >= 40) { label = 'Chances moyennes'; color = 'var(--warning)' }
  else { label = 'Chances faibles'; color = 'var(--danger)' }

  return { score, label, color }
}
