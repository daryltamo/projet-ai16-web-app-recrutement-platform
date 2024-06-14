var express = require('express');
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");
var candidatureModel = require("../../model/candidature");

router.get('/', function(req, res) {
    res.redirect("../views/recruteur/gestionOffresRecruteur")
});

router.get('/:num_offre', function(req, res) {
    const id_candidat = req.session.user.id;
    const num_offre = req.params.num_offre;
    const id_offre_demploi = req.params.num_offre;

    offreDemploiModel.read(num_offre, function(result) {
        if (result) {
            res.render("../views/recruteur/detailOffreRecruteur", {
                title: "MT Rec - Detail de l'offre (num=" + num + ") pour Recruteur",
                offre: result,
            });
        } else {
            res.status(404).json({
                error: "Aucune offre trouve.",
            });
        }
    });
});


module.exports = router;

