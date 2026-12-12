
# BOIS-COLOMBES
## Expérience citoyenne — Site web

Version : 1.0.0

---

## 1. Présentation du projet

Ce projet est un prototype indépendant de refonte
du portail numérique consacré à Bois-Colombes.

Son objectif est de proposer une expérience
utilisateur moderne, élégante, accessible et
adaptée aux appareils mobiles.

Le projet utilise les technologies natives :

- HTML5
- CSS3
- JavaScript

Aucun framework n'est nécessaire.

**Statut :** prototype non officiel.

Ce projet n'est ni édité, ni validé, ni affilié
à la Ville de Bois-Colombes.

---

## 2. Fonctionnalités

### Accueil
- Présentation de la ville.
- Grande bannière immersive.
- Accès rapides aux services.

### Découvrir
- Présentation du cadre de vie.
- Galerie photographique.
- Mise en valeur des quartiers.

### Services municipaux
- Famille et éducation.
- État civil et citoyenneté.
- Urbanisme et habitat.
- Solidarités et santé.

### Actualités
- Présentation éditoriale.
- Cartes illustrées.
- Liens vers le portail municipal.

### Agenda
- Présentation des activités.
- Accès à l'agenda officiel.

### Contact
- Coordonnées de la mairie.
- Lien vers les informations officielles.

---

## 3. Architecture du projet

bois-colombes-site/

    index.html
    styles.css
    script.js
    README.md

### index.html
Structure et contenu du site.

### styles.css
Identité visuelle, couleurs, typographies,
mise en page et responsive design.

### script.js
Interactions et navigation mobile.

### README.md
Documentation technique du projet.

---

## 4. Installation

Aucune installation de dépendance n'est requise.

1. Télécharger le projet.
2. Extraire le fichier ZIP.
3. Ouvrir le dossier dans Visual Studio Code.
4. Ouvrir index.html dans un navigateur.

### Avec un serveur local

Depuis le terminal :

```bash
python -m http.server 8000
```

Puis accéder à :

http://localhost:8000

---

## 5. Technologies

| Technologie | Utilisation |
|-------------|-------------|
| HTML5 | Structure |
| CSS3 | Design |
| JavaScript | Interactions |
| Google Fonts | Typographie |

---

## 6. Personnalisation

### Modifier les couleurs

Dans styles.css :

:root {
  --forest: #123c35;
  --cream: #f6f5ef;
  --paper: #fffefa;
  --lime: #d9e7a5;
}

### Modifier le contenu

Modifier les textes directement dans index.html.

### Modifier les images

Remplacer les URL des images par des photographies
locales disposant des droits de réutilisation nécessaires.

---

## 7. Sources officielles

Site officiel :
https://bois-colombes.fr/

Démarches et formulaires :
https://bois-colombes.fr/ville-citoyenne/demarches-et-formulaires/

Mairie et horaires :
https://bois-colombes.fr/ville-citoyenne/mairie-et-horaires-douverture/

Les informations administratives doivent être
vérifiées auprès des sources municipales.

Les actualités présentes dans le prototype sont
des exemples et ne constituent pas des annonces réelles.

---

## 8. Accessibilité

Le prototype intègre :

- Une structure HTML sémantique.
- Un lien d'évitement.
- Des alternatives textuelles aux images.
- Un menu mobile avec attributs ARIA.
- Une prise en compte de la réduction des animations.

Un audit RGAA complet reste nécessaire avant
toute mise en production.

---

## 9. Sécurité et bonnes pratiques

- Utilisation de liens externes sécurisés.
- Aucun stockage de données personnelles.
- Aucun identifiant ou mot de passe.
- JavaScript natif sans dépendance externe.

---

## 10. Mise en production

Avant publication :

1. Vérifier tous les liens.
2. Vérifier les informations municipales.
3. Remplacer les contenus fictifs.
4. Vérifier les droits des photographies.
5. Ajouter les mentions légales.
6. Ajouter une politique de confidentialité.
7. Réaliser les tests d'accessibilité.
8. Tester sur ordinateur, tablette et mobile.

---

## 11. Licence

Prototype indépendant à des fins de démonstration.

Les photographies, polices et autres ressources
restent soumises aux droits de leurs propriétaires.

---

© 2026 — Projet Bois-Colombes
Prototype non officiel.
