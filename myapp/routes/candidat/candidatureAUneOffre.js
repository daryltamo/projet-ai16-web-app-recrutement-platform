var express = require('express');
var router = express.Router();
var candidatureModel = require("../../model/candidature");


router.get('/', function(req, res) {
    // rediriger vers la liste des offres (côté candidat : /candidat/listeOffres) parce qu'il faut utiliser la routes /candidat/candidatureAUneOffre/:num_offre qui précise sur quelle offre on veut candidater
    // on pourrait faire mieux: si le numéro de l'offre est dans la session, on le récupère et on affiche la vue ../views/candidat/candidatureAUneOffreForm
    res.redirect('/candidat/listeOffres'); 
});

router.get('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    res.render('../views/candidat/candidatureAUneOffreForm', {
        title: 'MT Rec - Candidature a une offre',
    });
});

router.post('/:num_offre', function(req, res) {
    const id_offre_demploi = req.params.num_offre;
    id_applicant = req.session.user.id;
    date_application = new Date();


    candidatureModel.create(id_applicant, id_offre_demploi, function(result) {
        if (result) {
            res.status(200).json({
                message: 'Candidature envoyee',
                status: 'success'
            });
        } else {
            res.status(500).json({
                message: 'Echec de la candidature',
                status: 'error'
            });
        }
    });
});



module.exports = router;

