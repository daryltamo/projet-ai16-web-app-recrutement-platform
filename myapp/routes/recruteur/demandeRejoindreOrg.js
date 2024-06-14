var express = require('express');
var router = express.Router();
var organisationModel = require("../../model/organisation");
var demandeModel = require("../../model/demande");

router.get('/', function(req, res) {
    res.render('../views/recruteur/demandeRejoindreOrgForm', {
        title: 'MT Rec - Demande de rejoindre une organisation',
    });
});

router.post('/', function(req, res) {

    const nom = req.body.nom;
    const type = req.body.type;
    const adresse = req.body.adresse;
    const telephone = req.body.telephone;
    const email = req.body.email;
    const site_web = req.body.site_web;
    const description = req.body.description;

    const id_demande = req.body.id_demande;
    
    const id_utilisateur = req.session.id_utilisateur;
    const id_organisation = req.body.id_organisation;
    const type_demande = "demande_joindre_organisation";
    const raison = req.body.raison;
    // TODO: ajouter les autres champs, mettre a jour les modèle et routes pour les nouvelles tables demandes

    // const type_demande = req.body.type_demande;
    // const type_demande = req.body.type_demande;

    demandeModel.create(id_organisation, id_utilisateur, type_demande, function(result) {
        if (result === true) {
            console.log('Demande creee - (POST /recruteur/demandeRejoindreOrg)');
            
            res.render('../views/recruteur/demandeAttrOrgForm', {
                title: 'MT Rec - Demande d\'attribution d\'organisation',
                message: 'Demande creee',
                status: 'success',
            });
        } else {
            console.log('Erreur lors de la creation de la demande - (POST /recruteur/demandeRejoindreOrg)');

            res.status(500).json({
                error: 'Erreur lors de la creation de la demande.',
                status: 'error',
            });
        }
    });
});




module.exports = router;

