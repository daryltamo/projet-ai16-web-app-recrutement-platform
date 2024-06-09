var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    res.render('../views/candidat/candidatureAUneOffre', {
        title: 'MT Rec - Candidature a une offre',
    });
});

router.post('/:num_offre', function(req, res) {
    const id_offre_demploi = req.params.num_offre;
    id_applicant = req.session.user.id;
    date_application = new Date();


    candidatureModel.create(id_applicant, id_offre_demploi, function(result) {
        if (result) {
            res.render('../views/candidat/candidatureAUneOffre', {
                title: 'MT Rec - Candidature a une offre',
                message: 'Candidature envoyee'
            });
        } else {
            res.render('../views/candidat/candidatureAUneOffre', {
                title: 'MT Rec - Candidature a une offre',
                message: 'Echec de la candidature'
            });
        }
    });
});



module.exports = router;

