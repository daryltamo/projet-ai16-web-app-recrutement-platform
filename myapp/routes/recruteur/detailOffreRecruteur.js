var express = require('express');
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");

router.get('/', function(req, res) {
    // rediriger vers la des offres  (coté recruteur : /recruteur/gestionOffresRecruteur) parce qu'il faut utiliser la routes /recruteur/detailOffreRecruteur/:num_offre qui précise sur quelle offre on veut candidater
    // on pourrait faire mieux: si le numéro de l'offre est dans la session, on le récupère et on affiche la vue ../views/recruteur/detailOffreRecruteur
    res.redirect("/recruteur/gestionOffresRecruteur");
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

