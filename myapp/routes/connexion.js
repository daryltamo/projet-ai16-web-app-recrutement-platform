

var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');

router.post('/connectUser', function(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mdp;
    try {
        userModel.areValid(email, mot_de_passe, function(isValid) {
            console.log("/connexion/connectuser says: isValid = " + isValid);
            if (isValid) {
                // console.log("Les paramètres fournis par l'utilisateur(email: " + email + ") lors de la connexion sont corrects.");
                userModel.isUserActive(email, function(isActive) {
                    if (isActive) {
                        userModel.isUserACandidate(email, function(isCandidate) {
                            if (isCandidate) {
                                // res.status(200).json({
                                //     message: 'Success',
                                //     redirect: '../views/candidat/accueilCandidat',
                                // });
                                res.status(200).render('candidat/accueilCandidat', {
                                    message: 'Success'
                                });

                                console.log("Utilisateur(email: " + email + ") est connecté en tant que Candidat");
                            } else {
                                userModel.isUserARecruiter(email, function(isRecruiter) {
                                    if (isRecruiter) {
                                        // res.status(200).json({
                                        //     message: 'Success',
                                        //     redirect: '../views/recruteur/accueilRecruteur',
                                        // });
                                        res.status(200).render('candidat/accueilRecruteur', {
                                            message: 'Success'
                                        });
                                        console.log("Utilisateur(email: " + email + ") est connecté en tant que Recruteur");
                                    } else {
                                        userModel.isUserAnAdmin(email, function(isAdmin) {
                                            if (isAdmin) {
                                                res.status(200).render('candidat/accueilAdmin', {
                                                    message: 'Success'
                                                });
                                                console.log("Utilisateur(email: " + email + ") est connecté en tant qu'Admin");
                                            } else {
                                                res.status(401).json({
                                                    error: "Role inconnu",
                                                });
                                                console.log("Role inconnu");
                                            }
                                        });
                                    }
                                });
                            }
                        } );
                        
                    } else {
                        res.status(401).json({
                            error: "Compte inactif",
                        });
                        console.log("Compte inactif");
                    }
                });
            } else {
                res.status(401).json({
                    error: "Email ou mot de passe incorrect",
                });
                console.log("Email ou mot de passe incorrect");
            }
            
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la verification de l'utilisateur",
        });
        console.log("Echec de la verification de l'utilisateur: " + error);
    }
});

module.exports = router;
