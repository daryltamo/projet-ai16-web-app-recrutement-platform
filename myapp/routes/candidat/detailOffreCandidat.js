var express = require('express');
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");

router.get('/', function(req, res) {
    res.redirect("../views/candidat/listeOffres")
});

router.get('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    offreDemploiModel.read(num_offre, function(result) {
        if (result) {
            res.render("../views/candidat/detailOffreCandidat", {
                title: "MT Rec - Detail de l'offre (num=" + num + ") pour Candidat",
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

