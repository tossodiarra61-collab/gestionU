let etudiants = JSON.parse(localStorage.getItem('etudiants')||'[]');
let f = document.getElementById('formIns');
if(f){ f.addEventListener('submit', e=>{ e.preventDefault();
let e1={nom:nom.value, prenom:prenom.value, matricule:matricule.value, filiere:filiere.value, annee:annee.value};
etudiants.push(e1); localStorage.setItem('etudiants', JSON.stringify(etudiants));
document.getElementById('msg').innerText = 'Etudiant enregistre : ' + e1.prenom + ' ' + e1.nom;
f.reset(); });}
