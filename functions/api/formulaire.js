// Reçoit les formulaires du site (devis, partenaire, contact) et les envoie par e-mail.
// Variables à définir dans Cloudflare : RESEND_API_KEY, DESTINATAIRE (ex. commercial@replace-plastics.com), EXPEDITEUR.
export async function onRequestPost({ request, env }) {
  const donnees = Object.fromEntries(await request.formData());
  const type = donnees.formulaire || 'contact';
  const lignes = Object.entries(donnees).filter(([k]) => k !== 'formulaire').map(([k, v]) => `${k} : ${v}`).join('\n');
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
  return Response.redirect(new URL('/merci/', request.url), 303);
}
