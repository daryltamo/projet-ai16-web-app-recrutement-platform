var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");


router.get('/', function(req, res) {
    // rediriger vers la liste des offres (côté candidat : /candidat/listeOffres) parce qu'il faut utiliser la routes /candidat/candidatureAUneOffre/:num_offre qui précise sur quelle offre on veut candidater
    // on pourrait faire mieux: si le numéro de l'offre est dans la session, on le récupère et on affiche la vue ../views/candidat/candidatureAUneOffreForm
    const num_offre = req.params.num_offre;
    
    if (num_offre === null) {
        console.log("Erreur: num_offre est null. - (GET /candidat/candidatureAUneOffre/)");
        res.redirect('/candidat/listeOffres');
    } else {
        console.log("Erreur: num_offre non est null. - (GET /candidat/candidatureAUneOffre/)");

        res.render('../views/candidat/candidatureAUneOffreForm', {
            title: 'MT Rec - Candidature a une offre',
        });
    }
   

});

router.get('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    res.render('../views/candidat/candidatureAUneOffreForm', {
        title: 'MT Rec - Candidature a une offre',
    });
});

router.post('/:num_offre', function(req, res) {
    const id_offre_demploi = req.params.num_offre;
    id_candidat = req.session.user.id;

    candidatureModel.create(id_candidat, id_offre_demploi, function(result) {
        if (result) {
            console.log("Candidature envoyee avec succes. - (POST /candidat/candidatureAUneOffre/:num_offre)");

            res.status(200).json({
                message: 'Candidature envoyee',
                status: 'success'
            });
        } else {
            console.log("Echec de la candidature. - (POST /candidat/candidatureAUneOffre/:num_offre)");

            res.status(500).json({
                message: 'Echec de la candidature',
                status: 'error'
            });
        }
    });
});



module.exports = router;

