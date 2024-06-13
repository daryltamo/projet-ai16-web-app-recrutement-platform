var express = require('express');
var router = express.Router();
var ficheDePosteModel = require("../../model/ficheDePoste");

router.get('/', function(req, res) {
    const siren_org = req.session.id_organisation;
    ficheDePosteModel.readallInOrganisation(siren_org, function(results) {
        if (results) {
            res.render('../views/recruteur/gestionFichesDePoste', {
                title: 'MT Rec - Liste des fiches de poste de l\'organisation ' + siren_org,
                fichesDePoste: results,
                message: 'Fiches de poste trouvees',
            });
        } else {
            res.render('../views/recruteur/gestionFichesDePoste', {
                title: 'MT Rec - Liste des fiches de poste de l\'organisation ' + siren_org,
                fichesDePoste: [],
                message: 'Aucune fiche de poste',
            });
        }
    });
});

router.get('/:siren_org', function(req, res) {
    const siren_org = req.params.siren_org;
    ficheDePosteModel.readallInOrganisation(siren_org, function(results) {
        if (results) {
            res.render('../views/recruteur/gestionFichesDePoste', {
                title: 'MT Rec - Liste des fiches de poste de l\'organisation ' + siren_org,
                fichesDePoste: results,
                message: 'Fiches de poste trouvees',
            });
        } else {
            res.render('../views/recruteur/gestionFichesDePoste', {
                title: 'MT Rec - Liste des fiches de poste de l\'organisation ' + siren_org,
                fichesDePoste: [],
                message: 'Aucune fiche de poste',
            });
        }
    });
});

router.put('/', function (req, res) {
    const intitule = req.body.intitule;
    const id_organisation = req.body.id_organisation;
    const statut_poste = req.body.statut_poste;
    const resp_hierarch = req.body.resp_hierarch;
    const type_metier = req.body.type_metier;
    const lieu_mission = req.body.lieu_mission;
    const rythme = req.body.rythme;
    const fourchette_salaire = req.body.rythme;
    const description = req.body.description;

    ficheDePosteModel.update(intitule, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salaire, description, function(success) {
        if (success) {
            res.json({
                message: "ficheDePoste modifiee avec succes",
                redirect: "/recruteur/listeFichesDePoste",
            });
        } else {
            res.status(500).json({
                message: "Erreur lors de la modification de la ficheDePoste",
            });
        }
    });
});

router.delete('/', function(req, res) {
    const intitule = req.body.intitule;
    const id_organisation = req.body.id_organisation;

    ficheDePosteModel.delete(intitule, id_organisation, function(success) {
        if (success) {
            res.json({
                message: "ficheDePoste supprimee avec succes",
                redirect: "/recruteur/listeFichesDePoste/",
            });
        } else {
            res.status(500).json({
                message: "Erreur lors de la suppression de la ficheDePoste",
            });
        }
    });

});



module.exports = router;

