var express = require('express');
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");

router.get('/', function(req, res) {
    // rediriger vers la liste des offres (côté candidat : /candidat/listeOffres) parce qu'il faut utiliser la routes /candidat/detailOffreCandidat/:num_offre qui précise sur quelle offre on veut candidater
    // on pourrait faire mieux: si le numéro de l'offre est dans la session, on le récupère et on affiche la vue ../views/candidat/detailOffreCandidat
    const num_offre = req.params.num_offre;
    if (num_offre === null) {
        console.log("Erreur: num_offre est null. - (GET /candidat/detailOffreCandidat/)");
        
        res.redirect('/candidat/listeOffres');
    } else {
        offreDemploiModel.read(num_offre, function(result) {
            if (result) {
                console.log("Lecture de l'offre (num_offre= " + num_offre + ") reussie. - (GET /candidat/detailOffreCandidat/)");
                
                res.render("../views/candidat/detailOffreCandidat", {
                    title: "MT Rec - Detail de l'offre (num=" + num + ") pour Candidat",
                    offre: result,
                });
            } else {
                console.log("Echec de la lecture de l'offre (num_offre= " + num_offre + "). - (GET /candidat/detailOffreCandidat/)");
                
                res.status(404).json({
                    error: "Aucune offre trouve.",
                });
            }
        });
    }
});

router.get('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;

    offreDemploiModel.read(num_offre, function(result) {
        if (result) {
            console.log("Lecture de l'offre (num_offre= " + num_offre + ") reussie. - (GET /candidat/detailOffreCandidat/:num_offre)");
            
            res.render("../views/candidat/detailOffreCandidat", {
                title: "MT Rec - Detail de l'offre (num=" + num_offre + ") pour Candidat",
                offre: result,
            });
        } else {
            console.log("Echec de la lecture de l'offre (num_offre= " + num_offre + "). - (GET /candidat/detailOffreCandidat/:num_offre)");

            res.status(404).json({
                error: "Aucune offre trouve.",
            });
        }
    });
});





module.exports = router;

