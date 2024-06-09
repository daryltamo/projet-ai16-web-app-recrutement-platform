var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');


router.get('/', function(req, res, next) {
    res.render('/connexion');
});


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
                                res.status(200).json({
                                    redirect: '/candidat/accueilCandidat',
                                    message: 'Connecte en tant que candidat',
                                    status: 'success',
                                });
                                console.log("Utilisateur(email: " + email + ") est connecté en tant que Candidat");
                            } else {
                                userModel.isUserARecruiter(email, function(isRecruiter) {
                                    if (isRecruiter) {
                                        res.status(200).json({
                                            redirect: '/recruteur/accueilRecruteur',
                                            message: 'Connecte en tant que recruteur',
                                            status: 'success',
                                            
                                        });
                                        console.log("Utilisateur(email: " + email + ") est connecté en tant que Recruteur");
                                    } else {
                                        userModel.isUserAnAdmin(email, function(isAdmin) {
                                            if (isAdmin) {
                                                res.status(200).json({
                                                    redirect: '/admin/accueilAdmin',
                                                    message: 'Connecte en tant qu\'admin',
                                                    status: 'success',
                                                });
                                                console.log("Utilisateur(email: " + email + ") est connecté en tant qu'Admin");
                                            } else {
                                                res.status(401).json({
                                                    error: "Role inconnu",
                                                    message: 'Role inconnu',
                                                    status: 'error',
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
                            message: 'Compte inactif',
                            status: 'error',
                        });
                        console.log("Compte inactif");
                    }
                });
            } else {
                res.status(401).json({
                    error: "Email ou mot de passe incorrect",
                    message: 'Email ou mot de passe incorrect',
                    status: 'error',
                });
                console.log("Email ou mot de passe incorrect");
            }
            
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la verification de l'utilisateur",
            message: "Echec de la verification de l'utilisateur",
            status: 'error',
        });
        console.log("Echec de la verification de l'utilisateur: " + error);
    }
});

router.post('/disconnectUser', function(req, res) {
    session = req.session;
    session.destroy();
    res.status(200).render('/connexion');
});

module.exports = router;
