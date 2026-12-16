// Préremplit le formulaire de devis depuis l'adresse (ex. /devis/?produit=Poteaux).
const q = new URLSearchParams(location.search);
if (q.get('produit')) document.getElementById('produit').value = q.get('produit');
if (q.get('usage')) document.getElementById('usage').value = q.get('usage');
if (q.get('modele')) document.querySelector('textarea[name=message]').value = 'Modèle : ' + q.get('modele') + '\n';
