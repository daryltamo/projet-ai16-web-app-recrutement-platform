

var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');

router.post('/connectUser', function(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mdp;
    try {
        userModel.areValid(email, mot_de_passe, function(err, areParametersValid) {
            if (err) {
                throw err;
            } else {
                if (areParametersValid === true) {
                    // res.status(200).json({
                    //     message: "Connexion réussie",
                    // });
                    // res.redirect('/users');
                    console.log("Les paramètres fournis par l'utilisateur(email: " + email + ") lors de la connexion sont corrects.");
                    userModel.isUserActive(email, function(err, isActive) {
                        if (err) {
                            throw err;
                        } else if (isActive) {
                            userModel.isUserACandidate(email, function(err, isCandidate) {
                                if (err) {
                                    throw err;
                                } else if (isCandidate) {
                                    res.status(200).json({
                                        message: 'Success',
                                        redirect: '/candidat/accueilCandidat',
                                    });
                                    console.log("Utilisateur(email: " + email + ") est connecté en tant que Candidat");
                                    // res.redirect('/candidat/accueilCandidat');
                                } else {
                                    userModel.isUserARecruiter(email, function(err, isRecruiter) {
                                        if (err) {
                                            throw err;
                                        } else if (isRecruiter) {
                                            res.status(200).json({
                                                message: 'Success',
                                                redirect: '/recruteur/accueilRecruteur',
                                            });
                                            console.log("Utilisateur(email: " + email + ") est connecté en tant que Recruteur");
                                            // res.redirect('/recruteur');
                                        } else {
                                            userModel.isUserAnAdmin(email, function(err, isAdmin) {
                                                if (err) {
                                                    throw err;
                                                } else if (isAdmin) {
                                                    res.status(200).json({
                                                        message: 'Success',
                                                        redirect: '/admin/accueilAdmin',
                                                        data: areParametersValid,
                                                    });
                                                    console.log("Utilisateur(email: " + email + ") est connecté en tant qu'Admin");
                                                    // res.redirect('/admin');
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
