var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');
let session = require ('../sessions')


router.get('/', function(req, res, next) {
    res.render('/connexion');
});


router.post('/connectUser', async function(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mdp;
    try {
        userModel.areValid(email, mot_de_passe, function(isValid) {
            console.log("/connexion/connectuser says: isValid = " + isValid);
            if (isValid) {
                // console.log("Les paramètres fournis par l'utilisateur(email: " + email + ") lors de la connexion sont corrects.");
                userModel.isUserActive(email, async function(isActive) {
                    if (isActive) {
                        userModel.isUserACandidate(email, async function(isCandidate) {
                            if (isCandidate) {
                                const results = await session.createSession(req.session, email,'Candidat');
                                console.log("Utilisateur(email: " + email + ") est connecté en tant que Candidat");
                                if(results)
                                    res.redirect("/candidat/accueilCandidat");
                            } else {
                                userModel.isUserARecruiter(email, async function(isRecruiter) {
                                    if (isRecruiter) {
                                        const results = await session.createSession(req.session, email,'Recruteur');
                                        console.log("Utilisateur(email: " + email + ") est connecté en tant que Recruteur");
                                        if(results)
                                            res.redirect("/recruteur/accueilRecruteur");
                                    } else {
                                        userModel.isUserAnAdmin(email, async function(isAdmin) {
                                            if (isAdmin) {
                                                const results = await session.createSession(req.session, email,'Administrateur');
                                                console.log("Utilisateur(email: " + email + ") est connecté en tant qu'Admin");
                                                if(results)
                                                    res.redirect("/admin/accueilAdmin");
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
                res.redirect("/connexion");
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
