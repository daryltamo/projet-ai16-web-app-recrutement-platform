var express = require("express");
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");

router.get('/', function(req, res) {
    res.render('../views/recruteur/creationOffreForm', {
        title: "Creation d'une offre d'emploi",
    });
});

router.post('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    const intitule = req.body.intitule;
    const id_organisation = req.body.id_organisation;
    const date_validite = req.body.dat_validite;
    const indication = req.body.indication;
    const num_docs_req = req.body.num_docs_req;
    const etat = req.body.etat;
    const id_recruteur = req.session.id_utilisateur;

    offreDemploiModel.update(num_offre, date_validite, indication, num_docs_req, etat, id_recruteur, function(success) {
        if (success) {
            res.json({
                message: "offreDemploi modifiee avec succes",
                redirect: "/recruteur/listeOffresDemploi",
            })
        } else {
            res.status(500).json({
                message: "Erreur lors de la modification de l'offreDemploi",
            });
        }
    });
});


module.exports = router;

