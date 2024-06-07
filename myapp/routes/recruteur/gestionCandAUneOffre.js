const express = require('express');
const router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/:num_offre', function(req, res) {
    const id_candidat = req.session.user.id;
    const num_offre = req.params.num_offre;

    candidatureModel.read(id_candidat, num_offre, function(result) {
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


router.delete('/:num_offre', function(req, res) {

    const id_candidat = req.session.user.id;
    const num_offre = req.params.num_offre;

    candidatureModel.delete(id_candidat, num_offre, function(result) {
        if (result) {
            res.status(200).json({
                message: 'Candidature supprimee',
                redirect: '/candidat/candidatureAUneOffre',
            });
        } else {
            res.status(404).json({
                error: 'Echec de la suppression de la candidature',
            });
        }
    });
});




module.exports = router;

