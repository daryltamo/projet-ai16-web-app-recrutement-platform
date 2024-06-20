var express = require('express');
var router = express.Router();
var demande = require ('../../model/demande');
const { render } = require('../../app');

router.get('/', function(req, res) {

    res.render('candidat/devenirRecruteurForm', {
        title: 'MT Rec - Formulaire Devenir Recruteur',
    });
});

router.post('/',  function (req, res, next){
    const siren = req.body.siren;

    try {
        demande.create(siren, req.session.id_utilisateur, "demande_joindre_organisation", function (success) {
            console.log("Demande bien ajoutée");
            res.redirect('/candidat/accueilCandidat');
        });
    } catch (error) {
        console.log("Echec de la demande");
    }
});


// POST route for /candidat/devenirRecruteur inspired by /demande/demandeDevenirRecruteur
router.post('/', function(req, res) {
    try {
        const id_utilisateur = req.session.id_utilisateur;
        const id_organisation = req.body.siren_org;
        const nom_org = req.body.nom_org;
        const raison = req.body.raison;
    
        demandeModel.createDemandeDevenirRecruteur(id_utilisateur, id_organisation, nom_org, raison, function(success) {
            if (success) {
                console.log("Demande de devenir recruteur ajoutee avec succes. - (POST /candidat/devenirRecruteur)");

                res.status(201).json({
                    message: "Demande ajoutee avec succes.",
                    status: 'success',
                });
            } else {
                console.log("Echec de l'ajout de la demande de devenir recruteur. - (POST /candidat/devenirRecruteur)");

                res.status(500).json({
                    error: "Echec de l'ajout de la demande de devenir recruteur.",
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de la demande de devenir recruteur: " + error + ". - (POST /candidat/devenirRecruteur)");

        res.status(500).json({
            error: "Echec de l'ajout de la demande de devenir recruteur.",
            status: 'error',
        });
    }
});


module.exports = router;

