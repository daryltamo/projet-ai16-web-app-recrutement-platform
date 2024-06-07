var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/', function(req, res) {
    const id_candidat = req.params.id_candidat;
    const id_offre_demploi = req.params.id_offre_demploi;
    const date_candidature = req.params.date_candidature;

    candidatureModel.read(id_candidat, id_offre_demploi, date_candidature, function(result) {
        if (result) {
            res.render('../views/recruteur/detailCandidatureRecruteur', {
                title: 'MT Rec - Detail de la candidature',
                candidature: result,
                message: 'Candidature trouvee',
            });
        } else {
            res.status(404).json({
                error: 'Candidature non trouvee.',
            });
        }
    });


});



module.exports = router;