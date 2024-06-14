const express = require('express');
const router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/:id_offre_demploi', function(req, res) {
    const num_offre = req.params.id_offre_demploi;

    candidatureModel.readallforOffer(num_offre, function(results) {
        if (results) {
            console.log("Lecture des candidatures pour offreDemploi(id_offredemploi= " + num_offre + ") reussie. - (/recrruteur/gestionCandAUneoffre/:id_offre_demploi)");
            res.render('../views/recrruteur/gestionCandAUneoffre/', {
                title: 'Liste des candidatures pour offreDemploi' + num_offre,
                message: 'Candidature lues avec succes',
                candidatures: results,
            });
        } else {
            console.log("Echec de la lecture des candidatures pour offreDemploi(id_offredemploi= " + num_offre + "). - (/recrruteur/gestionCandAUneoffre/:id_offre_demploi)");
            res.status(404).json({
                error: 'Echec de la suppression de la candidature',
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
                status: 'success',
            });
        } else {
            res.status(404).json({
                error: 'Echec de la suppression de la candidature',
                status: 'error',
            });
        }
    });
});




module.exports = router;

