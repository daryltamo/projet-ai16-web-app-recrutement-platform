var express = require('express');
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");
var candidatureModel = require("../../model/candidature");

router.get('/', function(req, res, next) {
    // const num = req.query.numero;
    let num = req.query.numero;
    console.log('Le numero est ', num)
    result = offreDemploiModel.readOffer(function(result) {
        res.render('../views/candidat/detailOffreCandidat', {
            title: 'MT Rec - Detail Offre Candidat',
            offre: result,
        });
    }, num);

});

router.post('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    id_applicant = req.session.user.id;

    candidatureModel.create(id_applicant, num_offre, function(result) {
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