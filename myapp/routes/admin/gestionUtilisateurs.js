var express = require('express');
var router = express.Router();
var utilisateurModel = require("../../model/utilisateur");

router.get('/', function(req, res) {
    utilisateurModel.readall(function(result) {
        if (result) {
            res.render('../views/admin/gestionUtilisateurs', {
                title: 'MT Rec - Gestion des utilisateurs',
                users: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucun utilisateur trouve.',
            });
        }
    });

});





router.put('/', function(req, res, next) {
    try {
        console.log(req.body); // DEBUG

        const email = req.body.email;
        const nom = req.body.nom;
        const prenom = req.body.prenom;
        const num_telephone = req.body.telephone;
        const type_utilisateur = req.body.type_utilisateur;
        const mot_de_passe = req.body.mdp;

        console.log('Test de modification d\'un utilisateur');

        userModel.update(email, nom, prenom, num_telephone, mot_de_passe, function(success) {
            if (success) {
                console.log("Utilisateur modifie avec succes");

                res.status(200).json({
                    message: "Utilisateur modifie avec succes",
                    status: 'success',
                });
            } else {
                console.log("Utilisateur non modifie");

                res.status(500).json({
                    error: "Echec de modification de l'utilisateur",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de modification de l'utilisateur: " + error);

        res.status(500).json({
            error: "Echec de modification de l'utilisateur",
            status: 'error',
        });
    }
});

router.delete('/:email', function(req, res, next) {
    try {
        const email = req.params.email;
        // const nom = ;
        // const prenom = ;

        
        console.log('Test de suppression d\'un utilisateur');
    
        userModel.deleteUser(email, function(success) {
            if (success) {
                console.log("Utilisateur supprime avec succes");

                res.status(200).json({
                    message: "Utilisateur supprime avec succes",
                    status: 'success',
                });
            } else {
                console.log("Utilisateur non supprime");

                res.status(500).json({
                    error: "Echec de suppression de l'utilisateur",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de suppression de l'utilisateur: " + error);

        res.status(500).json({
            error: "Echec de suppression de l'utilisateur",
            status: 'error',
        });
    }
});



module.exports = router;

