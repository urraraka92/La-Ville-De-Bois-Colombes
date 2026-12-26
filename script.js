const $ = s => document.querySelector(s);
const SITE = "https://bois-colombes.fr/";

// [début, fin, titre, catégorie]
const events = [
  ["2026-09-12","2026-11-28","Exposition sur la Seconde Guerre mondiale","Exposition"],
  ["2026-11-03","2026-12-12","Art brut, art singulier : Ludovic Albrieux","Exposition"],
  ["2026-11-20","","Une vie sur mesure (20 h 30)","Spectacle"],
  ["2026-11-27","","Les deux autres (20 h 30)","Spectacle"],
  ["2026-11-28","","Eugène Courret, de l’ombre à la lumière (15 h)","Culture"],
  ["2026-11-28","2027-01-03","Atlas poétique de la couleur : Pascal Ken","Exposition"],
  ["2026-11-28","2027-03-14","Photographie : techniques d’hier, créations d’aujourd’hui","Exposition"],
  ["2026-12-01","","Ciné-conférence : Groenland, les frissons de la Terre","Cinéma"],
  ["2026-12-03","","Pathé Live : Ruy Blas (20 h 10)","Cinéma"],
  ["2026-12-08","","Une heure à t’attendre (20 h 30)","Spectacle"],
  ["2026-12-11","","Concert : Noël sud-américain (20 h 30)","Spectacle"],
  ["2026-12-13","","Pathé Live : Le Lac des cygnes (16 h)","Cinéma"],
  ["2026-12-18","","Scènes de corps et d’esprit (20 h 30)","Spectacle"],
  ["2026-12-27","","Don du sang, de 9 h à 14 h","Vie locale"],
  ["2027-01-04","","Nouvelle organisation de la collecte des déchets","Vie locale"],
  ["2027-01-05","2027-03-06","Les couleurs du vivant : Sandrine Herrault","Exposition"],
  ["2027-01-06","2027-02-21","Voyage mirage : Muriel Gani","Exposition"],
  ["2027-01-08","","Concert : Emily Loizeau (20 h 30)","Spectacle"],
  ["2027-01-11","","Fermeture de la RD12 près de la gare de Bécon","Travaux"],
  ["2027-01-28","","Baby-dating parents et babysitters (sur inscription)","Vie locale"],
  ["2027-01-29","","Le Jeu de l’amour et du hasard (20 h 30)","Spectacle"],
  ["2027-01-31","","Pathé Live : La Bayadère (16 h)","Cinéma"],
  ["2027-02-02","","Exposition : Visages de Bois-Colombes (à partir de cette date)","Exposition"],
  ["2027-05-22","2027-06-06","Salon artistique, 100 ans","Exposition"],
  ["2027-05-23","","Pathé Live : Les Femmes savantes (18 h)","Cinéma"],
  ["2027-07-01","","Pathé Live : Les Fausses Confidences (20 h 10)","Cinéma"]
];

const news = [
  ["Jusqu’au 31 décembre","Concours des vitrines de Noël","Votez pour les vitrines les mieux décorées."],
  ["Les lundis matin","Collecte des sapins","Sapin non floqué à sortir le dimanche après 20 h ou le lundi avant 7 h."],
  ["Jusqu’au 31 décembre","Vigilance sécheresse","La vigilance est maintenue dans les Hauts-de-Seine."],
  ["Avant le 18 janvier","Trophées du commerce","Concours des Hauts-de-Seine organisé par la CCI."],
  ["Avant le 22 janvier","Chalet au parc des Bruyères","Appel à projet pour de la vente à emporter."],
  ["Avant le 22 janvier","Madame Artisanat 2027","Un prix national pour les artisanes."],
  ["Avant le 29 janvier","Locaux, 365 avenue d’Argenteuil","Appel à candidatures pour un bail commercial."],
  ["Jusqu’au 30 janvier","Conseils de quartier","Candidatez pour porter les idées de votre quartier."],
  ["Du 4 janvier au 20 février","Conseil des seniors","Ouverture des candidatures."],
  ["En ce moment","Vacances des enfants","Inscriptions aux accueils de loisirs, séjours, stages et Pass sports."]
];

// Rubriques : [libellé, chemin officiel]
const C = "ville-citoyenne/", Q = "ville-au-quotidien/", A = "ville-attractive/", S = "ville-sportive-et-culturelle/";
const rubriques = {
  "Démarches et citoyenneté":[["Démarches et formulaires",C+"demarches-et-formulaires/"],["Élus et Conseil municipal",C+"elus-et-conseil-municipal/"],["Participer à la vie locale",C+"participer-a-la-vie-locale/"],["Finances de la ville",C+"les-finances-de-la-ville/"],["Actes administratifs",C+"actes-administratifs/"],["Élections",C+"les-elections/"],["La mairie recrute",C+"l-administration-communale/la-mairie-recrute/"]],
  "Famille et jeunesse":[["Petite enfance",Q+"petite-enfance/"],["Scolarité",Q+"scolarite/"],["Menus des écoles",Q+"scolarite/les-menus-des-ecoles/"],["Vacances et loisirs",Q+"loisirs-educatifs-de-vacances/"],["Jeunesse",Q+"la-jeunesse/"]],
  "Santé, solidarité et sécurité":[["Santé et prévention",Q+"sante-et-prevention/"],["Pharmacies de garde",Q+"sante-et-prevention/les-pharmacies-de-garde/"],["Seniors",Q+"seniors/"],["Solidarité",Q+"solidarite/"],["Sécurité",Q+"securite/"]],
  "Vie pratique":[["Déchets et encombrants",Q+"pratique/lelimination-des-dechets-et-encombrants/"],["Stationnement",Q+"pratique/stationner-en-ville/"],["Marchés",Q+"pratique/les-marches/"],["La poste",Q+"pratique/la-poste-et-les-agences-postales-communales/"],["Urbanisme et habitat",Q+"urbanisme-et-habitat/"],["Transports",A+"transports-et-mobilite/"]],
  "Culture et sport":[["Équipements culturels",S+"pratiquer-un-loisir/les-equipements-culturels/"],["Équipements sportifs",S+"pratiquer-un-sport/les-equipements-sportifs-de-la-ville/"],["Festivals",S+"festivals-et-manifestations/"],["Annuaire des associations","type-annuaire/annuaire-associations/"]]
};
const ville = [["Histoire et patrimoine",A+"patrimoine-et-histoire/"],["Plan interactif",A+"plan-interactif/"],["Développement urbain",A+"le-developpement-urbain/"],["Environnement",A+"la-dynamique-environnementale/"],["Économie",A+"la-dynamique-economique/"],["Le BC mag","le-magazine-de-bois-colombes/"]];

const date = s => new Date(s + "T00:00:00");
const today = new Date(); today.setHours(0,0,0,0);
const fmt = (s, o) => date(s).toLocaleDateString("fr-FR", o);
const long = s => fmt(s, {day:"numeric", month:"long", year:"numeric"});
const isPast = e => date(e[1] || e[0]) < today;
const link = ([t, p]) => `<a href="${SITE + p}">${t}</a>`;
let when = "future";

function render(){
  const q = $("#q").value.trim().toLowerCase(), cat = $("#cat").value;
  const list = events
    .filter(e => isPast(e) === (when === "past") && (!cat || e[3] === cat) && e[2].toLowerCase().includes(q))
    .sort((a,b) => when === "past" ? b[0].localeCompare(a[0]) : a[0].localeCompare(b[0]));
  $("#count").textContent = list.length
    ? `${list.length} événement${list.length > 1 ? "s" : ""}`
    : "Aucun résultat. Changez de catégorie, de période ou de recherche.";
  $("#events").innerHTML = list.map(([d, f, titre, c]) => `
    <li><div class="date"><b>${fmt(d,{day:"numeric"})}</b>${fmt(d,{month:"short", year:"numeric"})}</div>
    <div><h3>${titre}</h3>${f ? `<p>Du ${long(d)} au ${long(f)}</p>` : ""}</div>
    <span class="tag">${c}</span></li>`).join("");
}

// Billet : prochain événement ponctuel
const next = events.find(e => !e[1] && date(e[0]) >= today);
$("#next").innerHTML = next
  ? `<h3>Prochain rendez-vous</h3><hr><b>${fmt(next[0],{day:"numeric"})}</b><p>${fmt(next[0],{month:"long", year:"numeric"})}</p><h3>${next[2]}</h3>`
  : `<h3>L’agenda sera bientôt complété.</h3>`;

$("#cat").innerHTML = `<option value="">Toutes</option>` + [...new Set(events.map(e => e[3]))].sort().map(c => `<option>${c}</option>`).join("");
$("#cat").onchange = $("#q").oninput = render;
document.querySelectorAll("[data-when]").forEach(b => b.onclick = () => {
  when = b.dataset.when;
  document.querySelectorAll("[data-when]").forEach(x => x.setAttribute("aria-pressed", x === b));
  render();
});

$("#news").innerHTML = news.map(([d,t,x]) => `<article><time>${d}</time><h3>${t}</h3><p>${x}</p></article>`).join("");
$("#rubriques").innerHTML = Object.entries(rubriques).map(([titre, l], i) =>
  `<details${i ? "" : " open"}><summary>${titre}</summary><ul>${l.map(x => `<li>${link(x)}</li>`).join("")}</ul></details>`).join("");
$("#liens-ville").innerHTML = ville.map(link).join("");

$("#menu").onclick = () => $("#menu").setAttribute("aria-expanded", $("#nav").classList.toggle("open"));
$("#nav").onclick = () => { $("#nav").classList.remove("open"); $("#menu").setAttribute("aria-expanded", false); };

render();
