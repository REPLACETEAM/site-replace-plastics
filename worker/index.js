// Petit programme Cloudflare : sert le site (dossier dist) et reçoit les formulaires.
// Variables à définir dans Cloudflare (Settings > Variables and Secrets) :
//   RESEND_API_KEY  (secret)  clé d'envoi des e-mails
//   TURNSTILE_SECRET (secret) clé secrète anti-robot Cloudflare Turnstile
//   DESTINATAIRE, EXPEDITEUR  (facultatives) adresses d'envoi
// La clé publique Turnstile se met dans src/data/site.ts (turnstileSiteKey).

// Champs acceptés et longueur maximale de chacun. Tout autre champ est ignoré.
const CHAMPS = {
  formulaire: 40, retour: 40,
  produit: 120, usage: 120, partenariat: 120, type_structure: 60,
  format: 200, quantite: 100, code_postal: 10, pays: 80,
  nom: 120, societe: 160, fonction: 120, email: 160, telephone: 30,
  message: 5000,
};
const TAILLE_MAX = 32 * 1024; // 32 Ko par envoi, largement assez pour un formulaire.
const EMAIL = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[a-z]{2,}$/i;

// En-têtes de sécurité pour les réponses fabriquées ici (les pages du site ont les leurs dans public/_headers).
const SECURITE = {
  'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Strict-Transport-Security': 'max-age=31536000',
  'Cache-Control': 'no-store',
};

function page(statut, en, titre, texte) {
  const html = `<!doctype html><html lang="${en ? 'en' : 'fr'}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${titre} | REPLACE</title>
<style>body{font-family:system-ui,sans-serif;max-width:640px;margin:60px auto;padding:0 20px;line-height:1.5;color:#1d2b36}a{color:#2f6b3a}</style></head>
<body><h1>${titre}</h1><p>${texte}</p><p>${en ? 'Use your browser\'s Back button to return to the form, or email us:' : 'Utilisez le bouton Retour de votre navigateur pour revenir au formulaire, ou écrivez-nous :'} <a href="mailto:contact@replace-plastics.com">contact@replace-plastics.com</a></p><p>${en ? '<a href="/en/">Home</a>' : '<a href="/">Accueil</a>'}</p></body></html>`;
  return new Response(html, { status: statut, headers: { 'Content-Type': 'text/html; charset=utf-8', ...SECURITE } });
}

function redirection(request, chemin) {
  return new Response(null, { status: 303, headers: { Location: new URL(chemin, request.url).href, ...SECURITE } });
}

// Nettoie une valeur : texte seul, sans caractères de contrôle (sauf retours à la ligne dans le message), longueur limitée.
function nettoie(valeur, max, multiligne) {
  if (typeof valeur !== 'string') return '';
  let v = valeur.normalize('NFC');
  v = multiligne ? v.replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, '') : v.replace(/[\u0000-\u001F\u007F]/g, ' ');
  return v.trim().slice(0, max);
}

async function verifieTurnstile(jeton, ip, env) {
  if (!jeton) return false;
  const corps = new FormData();
  corps.append('secret', env.TURNSTILE_SECRET);
  corps.append('response', jeton);
  if (ip) corps.append('remoteip', ip);
  try {
    const r = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body: corps });
    const resultat = await r.json();
    return resultat.success === true;
  } catch {
    return false;
  }
}

async function formulaire(request, env) {
  const url = new URL(request.url);

  // 1. Refuser les envois venant d'un autre site.
  const origine = request.headers.get('Origin');
  if (origine && new URL(origine).host !== url.host) return page(403, false, 'Envoi refusé', 'Ce formulaire doit être envoyé depuis le site REPLACE.');

  // 2. Refuser les envois trop gros ou mal formés.
  const longueur = Number(request.headers.get('Content-Length') || 0);
  if (longueur > TAILLE_MAX) return page(413, false, 'Message trop long', 'Merci de raccourcir votre message ou de nous écrire directement.');
  let brut;
  try {
    brut = await request.formData();
  } catch {
    return page(400, false, 'Envoi incomplet', 'Le formulaire n\u2019a pas pu être lu. Merci de réessayer.');
  }

  const en = brut.get('retour') === '/en/thank-you/';
  const merci = en ? '/en/thank-you/' : '/merci/';

  // 3. Piège à robots : ce champ est invisible pour les humains. S'il est rempli, on fait semblant d'accepter.
  if (nettoie(brut.get('site_internet'), 200)) return redirection(request, merci);

  // 4. Vérification anti-robot Cloudflare Turnstile (active dès que la clé secrète est définie).
  if (env.TURNSTILE_SECRET) {
    const ok = await verifieTurnstile(brut.get('cf-turnstile-response'), request.headers.get('CF-Connecting-IP'), env);
    if (!ok) return en
      ? page(403, true, 'Verification failed', 'We could not confirm that you are not a robot. Please go back, wait a few seconds and send the form again.')
      : page(403, false, 'Vérification échouée', 'Nous n\u2019avons pas pu vérifier que vous n\u2019êtes pas un robot. Revenez au formulaire, patientez quelques secondes puis renvoyez-le.');
  }

  // 5. Ne garder que les champs connus, nettoyés et raccourcis.
  const donnees = {};
  for (const [cle, max] of Object.entries(CHAMPS)) donnees[cle] = nettoie(brut.get(cle), max, cle === 'message');

  if (!donnees.nom || !EMAIL.test(donnees.email)) {
    return en
      ? page(400, true, 'Missing information', 'Please give your name and a valid email address.')
      : page(400, false, 'Informations manquantes', 'Merci d\u2019indiquer votre nom et une adresse e-mail valide.');
  }

  const type = donnees.formulaire || 'contact';
  const lignes = Object.entries(donnees)
    .filter(([k, v]) => v && k !== 'formulaire' && k !== 'retour')
    .map(([k, v]) => `${k} : ${v}`)
    .join('\n');

  // 6. Envoi de l'e-mail. En cas d'échec, on le dit au visiteur au lieu de perdre sa demande.
  let envoye = false;
  if (env.RESEND_API_KEY) {
    try {
      const r = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: env.EXPEDITEUR || 'site@replace-plastics.com',
          to: env.DESTINATAIRE || 'contact@replace-plastics.com',
          reply_to: donnees.email,
          subject: `[Site] Nouvelle demande ${type} : ${donnees.societe || donnees.nom}`.slice(0, 200),
          text: lignes,
        }),
      });
      envoye = r.ok;
    } catch {
      envoye = false;
    }
  }
  if (!envoye) {
    return en
      ? page(502, true, 'Message not sent', 'Sorry, your message could not be sent. Please email us directly.')
      : page(502, false, 'Message non envoyé', 'Désolé, votre demande n\u2019a pas pu partir. Écrivez-nous directement par e-mail.');
  }

  return redirection(request, merci);
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === '/api/formulaire') {
      if (request.method !== 'POST') return new Response('Méthode non autorisée', { status: 405, headers: { Allow: 'POST', ...SECURITE } });
      return formulaire(request, env);
    }
    return env.ASSETS.fetch(request);
  },
};
