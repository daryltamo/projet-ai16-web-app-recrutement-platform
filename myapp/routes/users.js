var express = require('express');
var userModel = require("../model/utilisateur.js");

var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
    res.send('respond with a resource');
});

router.get('/users', function(req, res, next) {
    try {
        userModel.readall(function(result) {
            if (result) {
                res.render('utilisateur', {
                    title: 'Liste des utilisateurs',
                    users: result,
                });
            } else {
                res.status(404).json({
                    error: 'Echec de la lecture des utilisateurs.',
                });
                console.log('Echec de la lecture des utilisateurs.');
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des utilisateurs.',
        });
        console.log('Echec de la lecture des utilisateurs: ' + error);
    }
});

router.get('/usersList', function(req, res, next) {
    try {
        userModel.readall(function(result) {
            if (result) {
                res.render('usersList', {
                    title: 'Liste des utilisateurs',
                    users: result,
                });
            } else {
                res.status(404).json({
                    error: 'Echec de la lecture des utilisateurs.',
                });
                console.log('Echec de la lecture des utilisateurs.');
            }
        });
    } catch (error) {
        res.status(500).json({
            error: 'Echec de la lecture des utilisateurs.',
        });
        console.log('Echec de la lecture des utilisateurs: ' + error);
    }
});

router.post('/', function(req, res, next) {
    const email = req.body.email; // body pour les posts et params pour le get
    const mot_de_passe = req.body.mdp;
    const nom = req.body.nom;
    const prenom = req.body.prenom;
    const num_telephone = req.body.telephone;
    const statut = 1; // 1 renseigne sur le fait que l'utilisateur soit actif par defaut
    const type_utilisateur = "Candidat";
    const id_organisation = 0; //par defaut
    const date_creation_compte = new Date().toISOString().slice(0, 19).replace('T', ' ');

    console.log('Test d\'ajout utilisateur')

    try {
        userModel.areValid(email, mot_de_passe, function(isvalid) {
            console.log('Test d\'ajout utilisateur **********************');
            if (isvalid) {
                userModel.create(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur, function(success) {
                    if (success) {
                        console.log("Utilisateur ajoute correctement");
                    } else {
                        res.status(500).json({
                            error: "Echec d'ajout de l'utilisateur",
                        });
                        console.log("Utilisateur non ajoute");
                    }
                });
            } else {
                console.log("Email incorrecte");
                res.status(400).json({
                    error: "Email invalide",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec d'ajout de l'utilisateur"
        });
        console.log("Echec d'ajout de l'utilisateur: " + error);
    }
});

router.delete('/:email', function(req, res, next) {
    const email = req.params.email;
    // const nom = ;
    // const prenom = ;

    console.log('Test de suppression d\'un utilisateur');

    try {
        userModel.deleteUser(email, function(success) {
            if (success) {
                res.json({
                    message: "Utilisateur supprime avec succes",
                });
                console.log("Utilisateur supprime avec succes");
            } else {
                res.status(500).json({
                    error: "Echec de suppression de l'utilisateur",
                });
                console.log("Utilisateur non supprime");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de suppression de l'utilisateur",
        });
        console.log("Echec de suppression de l'utilisateur: " + error);
    }
});

router.put('/', function(req, res, next) {
});


module.exports = router;
