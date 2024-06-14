var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");

router.get('/', function(req, res) {
    // const id_candidat = req.params.id_candidat
    const id_candidat = req.session.id_utilisateur;

    candidatureModel.readallforCandidat(id_candidat, function(results){
        if (results) {
            res.render('candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures du candidat' + id_candidat,
                candidatures: results,
                message: 'Candidatures trouvees'
            });
        } else {
            res.render('../views/candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures du candidat' + id_candidat,
                candidatures: [],
                message: 'Aucune candidature trouvee'
            });
        }
    });
});

router.get('/:id_offre_demploi', function(req, res) {
    const id_offre_demploi = req.params.id_offre_demploi;
    const id_candidat = req.session.user.id;
    
    
    candidatureModel.readallforCandidat(id_candidat, function(results){
        if (results) {
            res.render('candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures',
                candidatures: results,
                message: 'Candidatures trouvees'
            });
        } else {
            res.render('candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures',
                candidatures: [],
                message: 'Aucune candidature'
            });

        }
    });
});

router.delete('/:id_offre_demploi', function(req, res) {
    const id_offre_demploi = req.params.id_offre_demploi;
    const id_candidat = req.session.user.id;
    
    candidatureModel.delete(id_candidat, id_offre_demploi, function(result) {
        if (result) {
            res.render('../views/candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures',
                message: 'Candidature supprimee'
            });
        } else {
            res.render('../views/candidat/gestionDesCandidaturesCandidat', {
                title: 'MT Rec - Gestion des candidatures',
                message: 'Echec de la suppression de la candidature'
            });
        }
    });
});



module.exports = router;

