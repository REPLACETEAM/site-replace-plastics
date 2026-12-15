// Petit programme Cloudflare : sert le site (dossier dist) et reçoit les formulaires.
// Variables à définir dans Cloudflare (Settings > Variables) : RESEND_API_KEY, DESTINATAIRE, EXPEDITEUR.
async function formulaire(request, env) {
  const donnees = Object.fromEntries(await request.formData());
  const type = donnees.formulaire || 'contact';
  const lignes = Object.entries(donnees).filter(([k]) => k !== 'formulaire' && k !== 'retour').map(([k, v]) => `${k} : ${v}`).join('\n');
  if (env.RESEND_API_KEY) {
    await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.EXPEDITEUR || 'site@replace-plastics.com',
        to: env.DESTINATAIRE || 'contact@replace-plastics.com',
        reply_to: donnees.email,
        subject: `[Site] Nouvelle demande ${type} : ${donnees.societe || donnees.nom || ''}`,
        text: lignes,
      }),
    });
  }
  // Page de remerciement : /merci/ par défaut, /en/thank-you/ pour la version anglaise.
  const retour = donnees.retour === '/en/thank-you/' ? '/en/thank-you/' : '/merci/';
  return Response.redirect(new URL(retour, request.url), 303);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/formulaire' && request.method === 'POST') return formulaire(request, env);
    return env.ASSETS.fetch(request);
  },
};
