const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../../model/offreDemploi");

router.get('/', function(req, res) {
    offreDemploiModel.readall(function(result) {
        if (result) {
            res.render('../views/recruteur/gestionOffresRecruteur', {
                title: 'MT Rec - Gestion des offres',
                offres: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucune offre trouve.',
            });
        }
    });

});

router.delete('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    offreDemploiModel.delete(num_offre, function(result) {
        if (result) {
            res.status(200).json({
                message: 'Offre supprimee',
                redirect: '/recruteur/gestionOffresRecruteur',
            });
        } else {
            res.status(404).json({
                error: 'Echec de la suppression de l\'offre',
            });
        }
    });
});



module.exports = router;

