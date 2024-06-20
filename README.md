# Projet AI16 - Développement d'une Application Web de Recrutement

## Description
Ce projet consiste en la création d'une plateforme web de recrutement qui met en relation des entreprises à la recherche de nouveaux talents et des candidats à la recherche d'opportunités professionnelles. L'application permet aux recruteurs de publier des offres d'emploi et aux candidats de postuler à ces offres. Elle comporte plusieurs types d'utilisateurs avec différents rôles et fonctionnalités.
## Use case -> ajouter une image
## Mise sur pieds de la base de donnée et ça formalisation -> un diagramme UML pour l'illustrer
## Structure du Projet
1. Préparation de l'environnement de développement
L'objectif de cette partie est la création d'un premier projet Express (framework Node.js). Les étapes suivantes sont nécessaires :
- Installer le package 'express-generator':
```
commande shell pour son installation
```
- Créer un projet Express en utllisant EJS comme moteur de visulaisation:
```
commande shell pour son exécution
```

2. Description de la structure du projet

La commande express génère un dossier nommé myapp contenant les sous-dossiers et fichiers suivants :

- public : Contient les ressources statiques (HTML, CSS, JavaScript, images)
- routes : Contient les scripts JS qui traitent les requêtes HTTP
    - index.js : Gère les requêtes de l'URL home (/)
    - users.js : Gère les requêtes de l'URL (/users)
- views : Contient les templates EJS
    - error.ejs : Template pour la page d'erreur
    - index.ejs : Template pour la page d'accueil
- app.js : Point d’entrée de l’application Express
- package.json : Liste les dépendances du projet
- bin/www : Configure et lance le serveur HTTP

3. Partie Modèle(Model)
Dans cette partie, nous ajoutons un dossier model qui représente la partie modèle de l’architecture MVC. Ce dossier contient :

- db.js : Script pour la connexion à la base de données MySQL
```
code
```
- Fichiers pour chaque entité du modèle, par exemple pour Utilisateur :
```
code
```

4. Partie Contrôleur (Route)
Les routes intègrent les contrôleurs et traitent les requêtes HTTP (de type GET) pour renvoyer une vue.

- Exemple d'ajout d'une route dans le contrôleur routes/user.js :
```
code
```

- Vue userList.ejs :
```
code
```

5. Partie Vue - Rendu (View)
- Exemple de route pour la création d'un compte utilisateur dans routes/user.js :
```
Code
```

6. Sécurité
- Hashage du mot de passe via le formulaire d'inscription.
- Evitement des injections sql en mettant les requêtes sql des fonctions de chaque entité du modèle en pre-statement.
- Gestion des sessions pour sécuriser l'application.

## Conclusion
Ce projet utilise une architecture MVC (Modèle-Vue-Contrôleur) pour structurer le développement de l'application. Chaque partie du projet est organisée de manière à séparer les préoccupations, facilitant ainsi la maintenance et l'évolution du code.