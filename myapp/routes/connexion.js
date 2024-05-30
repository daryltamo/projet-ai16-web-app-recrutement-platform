

var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');

router.post('/', function(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mdp;
    try {
        userModel.areValid(email, mot_de_passe, function(err, isvalid) {
            if (err) {
                throw err;
            } else {
                if (isvalid) {
                    // res.status(200).json({
                    //     message: "Connexion réussie",
                    // });
                    // res.redirect('/users');
                } else {
                    res.status(401).json({
                        error: "Email ou mot de passe incorrect",
                    });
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
