var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/:num_offre', function(req, res) {
    const id_candidat = req.session.user.id;
    const num_offre = req.params.num_offre;
    const id_offre_demploi = req.params.num_offre;

    candidatureModel.read(id_candidat, id_offre_demploi, function(result) {
        if (result) {
            res.render('../views/recruteur/detailOffreRecruteur', {
                title: 'MT Rec - Detail Offre pour Recruteur',
                offreDemploi: result,
            });
        } else {
            res.status(404).json({
                error: 'Aucune offre trouve.',
            });
        }
    });

});



module.exports = router;

