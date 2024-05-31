## A faire (qui seront pas dans les tds mais nécessaire pour terminer le projet) :

- Création d'une fonction pour enregistrer les informations de session (id utilisateur, id de la candidature actuelle...), cette fonction sera appelé à chaque changement des informations de session. La partie 2 du cours sur NodeJS semble faire une bonne présentation.

- Reproduire le tableau dynamique (actullement dans utilisateur) pour les autres données (offres, candidats...)

- Terminer les visuels des sites et lier les pages

- Revoir les routes (actuellement, c'est surtout de la bidouille pour que ça fonctionne)

- Changer les callbacks en promises

- Se décider entre anglais et français (et tout changer) 

- Le site ne semble pas responsive

- Définir une valeur par défaut pour l'id_organisation lors de l'ajout d'un nouvel utilisateurG

- Gérer la date de création du compte en format européen

- Pouvoir tester la compatibilité de mot de passe en frontend

- Utiliser les console.log pour gérer les erreurs (affichage dans le terminal) -> fonctions dans les routes et vues qui gèrent les erreurs

- Tout d'abord finir la partie fonctionnelle du site web (lister des offre d'emplois avec possibilité de filtrage, etc)

#### Questions sur le cahier des charges (A poser au prof) émergées lors de la séance de TD du 1er Mars 2024
---
 - Est-ce qu'un recruteur doit obligatoirement être associer ou faire partie d'une organisation ?
 - Est-ce qu'un recruteur peut faire partie de plusieurs organisations ? 
 - Pour rejoindre une organisation, un recruteur a t-il besoin de candidater dans cette organisation comme tous les candidats enrgistrés sur la plateforme ? Ou alors il s'agit de faire une simple demande qui est validée par l'administrateur ?

#### Questions sur le cahier des charges (à poser au prof) émergées lors de la séance de TD du 15 Mars 2024
---
 - Quel est l'intérêt d'avoir une relation d'avoir entre la table demande et administrateur en BDD (étant donné que l'on souhaite que l'administrateur puisse visualiser les demandes d’enregistrement d’organisation (avec pagination et fonction de recherche), validation/refus, visualisation des demandes validées ou refusées (avec pagination et fonction de recherche),visualiser les demandes de joindre une organisation en tant que recruteur (avec pagination et fonction de recherche), valider ou refuser ces demandes.)
