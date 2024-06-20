var express = require("express");
var router = express.Router();
var offreDemploiModel = require("../../model/offreDemploi");
var ficheDePosteModel = require('../../model/ficheDePoste');

router.get('/', function(req,res){
    try {
        const id_organisation = req.session.id_organisation;
        ficheDePosteModel.readallInOrganisation(id_organisation, function(result) {
            if (result) {
                res.render('../views/recruteur/creationOffreForm', {
                    fichesDePoste: result
                });
            } else {
                res.status(404).json({
                    error: 'Aucune fiche de poste trouvée.'
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture des fiche de postes.",
        });
        console.log("Echec de la lecture des ficheDePoste: " + error);
    }
})

// POST route for /offreDemploi
router.post('/addOffer',  function (req, res, next){
    const id_fichedeposte = req.body.dropdown;
    const date_validite = req.body.date_validite;
    const indication = req.body.indication;
    const num_docs_req = req.body.num_docs_req;
    const etat = req.body.etat;
    const recruteur = req.session.id_utilisateur;

    console.log(id_fichedeposte, date_validite, indication, num_docs_req, etat, recruteur);

    try {
        offreDemploiModel.create(id_fichedeposte, date_validite, indication, num_docs_req, etat, recruteur, function (success) {
            if (success) {
                res.redirect('/recruteur/creationOffre')
            } else {
                res.status(500).json({
                    error: "Echec d'ajout d'une offre d'emploi",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de l'ajout de l'offre d'emploi",
        });
        console.log("Echec de l'ajout de l'offre d'emploi: " + error);
        next(error);
    }
});

router.post('/:num_offre', function(req, res) {
    const num_offre = req.params.num_offre;
    const intitule = req.body.intitule;
    const id_organisation = req.body.id_organisation;
    const date_validite = req.body.dat_validite;
    const indication = req.body.indication;
    const num_docs_req = req.body.num_docs_req;
    const etat = req.body.etat;
    const id_recruteur = req.body.id_recruteur;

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

