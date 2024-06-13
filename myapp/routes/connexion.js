

var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');
let session = require ('../sessions')

router.post('/', function(req, res) {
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
        });
        console.log("Echec de la verification de l'utilisateur: " + error);
    }
});

module.exports = router;
