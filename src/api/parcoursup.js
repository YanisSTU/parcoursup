const BASE_URL = 'https://data.education.gouv.fr/api/explore/v2.1/catalog/datasets/fr-esr-parcoursup/records'

function mapRecord(r) {
  return {
    id: r.cod_aff_form || r.cod_uai + '_' + r.session,
    codAffForm: r.cod_aff_form,
    codUai: r.cod_uai,
    nom: r.lib_for_voe_ins || '',
    nomComplet: r.lib_comp_voe_ins || '',
    etablissement: r.g_ea_lib_vx || '',
    filiere: r.fili || '',
    filiereAcc: r.form_lib_voe_acc || '',
    detailFiliere: r.fil_lib_voe_acc || '',
    detail: r.detail_forma || '',
    ville: r.ville_etab || '',
    departement: r.dep_lib || '',
    dep: r.dep || '',
    region: r.region_etab_aff || '',
    academie: r.acad_mies || '',
    statut: r.contrat_etab || '',
    selectivite: r.select_form || '',
    coords: r.g_olocalisation_des_formations
      ? { lat: r.g_olocalisation_des_formations.lat, lon: r.g_olocalisation_des_formations.lon }
      : null,
    session: r.session || '',
    capacite: r.capa_fin || 0,
    candidats: r.voe_tot || 0,
    candidatsFemmes: r.voe_tot_f || 0,
    admis: r.acc_tot || 0,
    admisFemmes: r.acc_tot_f || 0,
    propositions: r.prop_tot || 0,
    tauxAcces: r.taux_acces_ens || null,
    boursiers: r.acc_brs || 0,
    pctBoursiers: r.pct_bours || 0,
    pctFemmes: r.pct_f || 0,
    pctNeobac: r.pct_neobac || 0,
    profil: {
      gen: r.acc_bg || 0,
      tec: r.acc_bt || 0,
      pro: r.acc_bp || 0,
      autre: r.acc_at || 0,
      pctGen: r.pct_bg || 0,
      pctTec: r.pct_bt || 0,
      pctPro: r.pct_bp || 0,
    },
    mentions: {
      sans: r.acc_sansmention || 0,
      ab: r.acc_ab || 0,
      b: r.acc_b || 0,
      tb: r.acc_tb || 0,
      tbf: r.acc_tbf || 0,
      pctSans: r.pct_sansmention || 0,
      pctAb: r.pct_ab || 0,
      pctB: r.pct_b || 0,
      pctTb: r.pct_tb || 0,
      pctTbf: r.pct_tbf || 0,
    },
    phaseCompl: {
      candidats: r.nb_voe_pc || 0,
      admis: r.acc_pc || 0,
    },
    lienPsup: r.lien_form_psup || '',
    partAccesGen: r.part_acces_gen || 0,
    partAccesTec: r.part_acces_tec || 0,
    partAccesPro: r.part_acces_pro || 0,
    rangDernierAppele: r.ran_grp1 || 0,
  }
}

async function fetchApi(params) {
  const url = new URL(BASE_URL)
  Object.entries(params).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') {
      url.searchParams.set(k, v)
    }
  })
  const res = await fetch(url.toString())
  if (!res.ok) throw new Error(`API error ${res.status}`)
  return res.json()
}

export async function searchFormations(query, options = {}) {
  const { filiere = '', region = '', selectivite = '', limit = 20, offset = 0, session = '2025' } = options

  const whereParts = [`session='${session}'`]

  if (query) {
    const q = query.replace(/'/g, "\\'")
    whereParts.push(
      `(search(lib_for_voe_ins, '${q}') OR search(g_ea_lib_vx, '${q}') OR search(ville_etab, '${q}') OR search(fili, '${q}'))`
    )
  }

  if (filiere) whereParts.push(`fili='${filiere}'`)
  if (region) whereParts.push(`region_etab_aff='${region}'`)
  if (selectivite) whereParts.push(`select_form='${selectivite}'`)

  const data = await fetchApi({
    where: whereParts.join(' AND '),
    limit,
    offset,
    order_by: 'acc_tot desc',
  })

  return {
    total: data.total_count || 0,
    results: (data.results || []).map(mapRecord),
  }
}

export async function getFormationById(codAffForm) {
  const data = await fetchApi({
    where: `cod_aff_form='${codAffForm}' AND session='2025'`,
    limit: 1,
  })
  if (!data.results || data.results.length === 0) return null
  return mapRecord(data.results[0])
}

export async function getHistoriqueFormation(codAffForm) {
  const data = await fetchApi({
    where: `cod_aff_form='${codAffForm}'`,
    limit: 10,
    order_by: 'session asc',
  })
  return (data.results || []).map(mapRecord)
}

export async function getFormationsProches(lat, lon, rayon = 50) {
  const data = await fetchApi({
    where: `distance(g_olocalisation_des_formations, geom'POINT(${lon} ${lat})', ${rayon}km) AND session='2025'`,
    limit: 50,
  })
  return (data.results || []).map(mapRecord)
}

export async function getFilters() {
  const [filiData, regionData] = await Promise.all([
    fetchApi({ select: 'fili', group_by: 'fili', limit: 100, where: "session='2025'" }),
    fetchApi({ select: 'region_etab_aff', group_by: 'region_etab_aff', limit: 50, where: "session='2025'" }),
  ])

  return {
    filieres: (filiData.results || []).map(r => r.fili).filter(Boolean).sort(),
    regions: (regionData.results || []).map(r => r.region_etab_aff).filter(Boolean).sort(),
    selectivites: ['formation sélective', 'formation non sélective', 'formation très sélective'],
  }
}
