var express = require('express');
var router = express.Router();
utilisateurModel = require("../../model/utilisateur");

router.get('/', function(req, res) {
    utilisateurModel.readallRecruteurs(function(result) {
        if (result) {
            res.render('../views/admin/gestionRecruteurs', {
                title: 'MT Rec - Gestion des recruteurs',
                recruteurs: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucun recruteur trouve.',
            });
        }
    });

});




module.exports = router;

