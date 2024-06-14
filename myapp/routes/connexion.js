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
        userModel.areValid(email, mot_de_passe, function(isvalid) {
         
            if (isvalid) {
                session.createSession(req.session,email,'Candidat','zzz',123456);
                res.redirect("/users");
                
            } else {
                res.status(401).json({
                    error: "Email ou mot de passe incorrect",
                });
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
