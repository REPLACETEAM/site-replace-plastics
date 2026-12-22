// Carte et liste des points de vente. Les données viennent de src/data/points-de-vente.csv (via la page).
(function () {
  const { donnees, departements } = JSON.parse(document.getElementById('donnees-pdv').textContent);
  let marche = '', texte = '';
  const norm = (s) => (s || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  // Échappe le texte avant de l'insérer dans la page (protection contre l'injection de code).
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const lien = (u) => (/^https?:\/\//i.test(u || '') ? esc(u) : '');
  const liste = document.getElementById('liste'), compte = document.getElementById('compte');
  function filtre() {
    const t = norm(texte).trim();
    return donnees.filter((p) => (!marche || p.marche === marche) && (!t || p.departement === t.padStart(2, '0') || p.departement === t || norm(p.nom + ' ' + p.ville + ' ' + p.depNom + ' ' + p.region).includes(t)));
  }
  function affiche() {
    const r = filtre();
    compte.textContent = r.length + ' point(s) de vente';
    liste.innerHTML = r.map((p) => `<div><strong>${esc(p.nom)}</strong><br><small>${esc([p.type, p.departement ? p.departement + ' ' + p.depNom : '', p.region].filter(Boolean).join(' · '))}</small>${lien(p.site_web) ? `<br><a href="${lien(p.site_web)}" rel="noopener">Site web</a>` : ''}</div>`).join('');
  }
  document.querySelectorAll('#filtres button').forEach((b) => b.onclick = () => {
    document.querySelectorAll('#filtres button').forEach((x) => x.classList.remove('on'));
    b.classList.add('on'); marche = b.dataset.m; affiche();
  });
  document.getElementById('recherche').oninput = (e) => { texte = e.target.value; affiche(); };
  affiche();
  // Carte : un cercle par département (taille = nombre de points) ; un repère précis si lat/lon renseignés.
  // Fond de carte OpenStreetMap : ne dépose aucun cookie (voir la politique de confidentialité).
  const carte = L.map('carte', { scrollWheelZoom: false }).setView([46.6, 2.4], 5);
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">les contributeurs d\u2019OpenStreetMap</a>' }).addTo(carte);
  const parDep = {};
  donnees.forEach((p) => { if (p.lat && p.lon) { L.marker([+p.lat, +p.lon]).bindPopup(`<strong>${esc(p.nom)}</strong><br>${esc(p.adresse)}`).addTo(carte); } else if (p.departement) { parDep[p.departement] = (parDep[p.departement] || 0) + 1; } });
  Object.entries(parDep).forEach(([d, n]) => {
    const c = departements[d]; if (!c) return;
    L.circleMarker([c.lat, c.lon], { radius: 6 + n * 1.5, color: '#2f6b3a', fillOpacity: 0.5 })
      .bindTooltip(`${esc(c.nom)} : ${n} point(s) de vente`).on('click', () => { document.getElementById('recherche').value = d; texte = d; affiche(); liste.scrollIntoView({ behavior: 'smooth' }); }).addTo(carte);
  });
})();
