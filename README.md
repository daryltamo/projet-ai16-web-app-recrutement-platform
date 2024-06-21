# Projet AI16 - Développement d'une Application Web de Recrutement

## Description
Ce projet consiste en la création d'une plateforme web de recrutement qui met en relation des entreprises à la recherche de nouveaux talents et des candidats à la recherche d'opportunités professionnelles. L'application permet aux recruteurs de publier des offres d'emploi et aux candidats de postuler à ces offres. Elle comporte plusieurs types d'utilisateurs avec différents rôles et fonctionnalités.
## Use case
Le use case permet d'illustrer les différents cas d'utilisation qu'offre notre apllication web. Pour plus de détail vous pouvez consulter le fichier MTRecruiting_Use_Case du dossier use_case.
## Mise sur pieds de la base de donnée et ça formalisation
Une fois le cahier de charge lu, la modélisation de la base de donnée fût implémenter (MCD), sa conversation en MLD et ça normalisation en 3FN réaliser. Un script SQL a été écrit par la suite pour ça création (sur phpmyadmin). Vous trouverez le MCD et le MLD (ainsi que sa normalisation) respectivement dans les dossiers mcd et mld.
## Structure du Projet
1. Préparation de l'environnement de développement
L'objectif de cette partie est la création d'un premier projet Express (framework Node.js). Les étapes suivantes sont nécessaires :
- Installer le package 'express-generator':
```
npm install -g express-generator
express -h
```
- Créer un projet Express en utllisant EJS comme moteur de visulaisation:
```
express --view=ejs myapp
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
Dans cette partie, nous ajoutons un dossier model qui représente la partie modèle de l’architecture MVC. La Modèle dans l'architecture MVC fait référence aux différentes entités de la base de donnée et les methodes permettant leur manipulation (CRUD- Create, Read, Update and Delete).
Ce dossier contient :

- db.js : Script pour la connexion à la base de données MySQL
```
var mysql = require("mysql");
var pool = mysql.createPool({
    host: "tuxa.sme.utc",
    user: "ai16pxxxx",
    password: "**********",
    database: "ai16pxxx"
});
module.exports = pool;
```
- Fichiers pour chaque entité du modèle, par exemple pour Utilisateur :
```
var db = require('./db.js');
module.exports = {
    read: function (email, callback) { // méthode permettant de lire un utilisateur à partir de son adresse mail
        db.query("SELECT * FROM utilisateur WHERE email= ?", email, function (err, results) {
            if (err) throw err;
            callback(results);
        });
    },
    readall: function (callback) { // méthode permettant de lire tout les utilisateurs
        db.query("SELECT * FROM utilisateur", function (err, results) {
            if (err) throw err;
            callback(results);
        });
    },
    areValid: function (email, password, callback) { // méthode permettant de vérifier si un utilisateur est valide (via son mot de passe)
        sql = "SELECT mdp FROM users WHERE email = ?";
        db.query(sql, email, function (err, results) {
            if (err) throw err;
            if (results.length == 1 && results[0].mdp === password) {
                callback(true);
            } else {
                callback(false);
            }
        });
    },
    ...
}
```

4. Partie Contrôleur (Route)
Les routes intègrent les contrôleurs et traitent les requêtes HTTP (de type GET) pour renvoyer une vue.

- Exemple d'ajout d'une route dans le contrôleur routes/user.js :
```
router.get('/userslist', function (req, res, next) {
    userModel.readall(function(result) {
        res.render('usersList', { title: 'Liste des utilisateurs', users: result });
    });
});
```
- Exemple de route pour la création d'un compte utilisateur dans routes/user.js :
```
router.post('/addUser', function(req, res, next) {
	try {
        const email = req.body.email; // body pour les posts et params pour le get
        const nom = req.body.nom;
        const prenom = req.body.prenom;
        const num_telephone = req.body.telephone;
        const mot_de_passe = req.body.mdp;
        const statut = 1; // 1 renseigne sur le fait que l'utilisateur soit actif par defaut
        const type_utilisateur = "Candidat"; // Candidat par défaut
        const id_organisation = 0; //par defaut
        const date_creation_compte = new Date();
    
        console.log('*** Ajout utilisateur  (/users/adduser) **********************');
    
        if(mot_de_passe !== req.body.mdp_repete){
            console.log("Les mots de passe ne correspondent pas");
            console.log("Echec d'ajout de l'utilisateur");
    
            res.status(401).json({
                error: "Les mots de passe ne correspondent pas",
                status: 'mdp',
            });
        }

        userModel.create(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, function(success) {
            if (success) {
                console.log("Utilisateur ajoute correctement. - (/users/addUser)");

                res.status(200).json({
                    message: "Utilisateur ajoute correctement",
                    status: 'success',
                });
            } else {
                console.log("Echec d'ajout de l'utilisateur");

                res.status(401).json({
                    error: "Echec d'ajout de l'utilisateur",
                    status: 'email',
                });
            }
        });
	} catch (error) {
		console.log("Echec d'ajout de l'utilisateur: " + error+  ". - (/users/addUser)");

        res.status(500).json({
            error: "Echec d'ajout de l'utilisateur",
			status: 'error',
		});
	}

});
```


5. Partie Vue - Rendu (View)
La Vue renvoye le rendu de la requête émise par le client (via le navigateur) au serveur (via la route qui récupèrent des ressources du modèle et retourne le résultat à la vue pour un rendu).
- Vue userList.ejs :
```
<body>
    <h1><%= title %></h1>
    <table border>
        <thead>
            <tr>
                <th>Prénom</th>
                <th>Nom</th>
                <th>Email</th>
            </tr>
        </thead>
        <tbody>
            <% users.forEach((user) => { %>
                <tr>
                    <td><%= user.prenom %></td>
                    <td><%= user.nom %></td>
                    <td><%= user.email %></td>
                </tr>
            <% }) %>
        </tbody>
    </table>
</body>
```


6. Sécurité
- **Violation de gestion  d'authentification:** Le hashage du mot de passe via le formulaire d'inscription permet à ce qu'un mot de passe ne soit pas décryptable. Aussi la mésure des mots de passe suivant la norme du CNIL est respectée par notre plateforme.
- **Injection SQL:** Evitement des injections sql en mettant les requêtes sql des fonctions de chaque entité du modèle en pre-statement.
- **Gestion des sessions pour sécuriser l'application:** .

## Conclusion
Ce projet utilise une architecture MVC (Modèle-Vue-Contrôleur) pour structurer le développement de l'application. Chaque partie du projet est organisée de manière à séparer les préoccupations, facilitant ainsi la maintenance et l'évolution du code.