var express = require("express");
var router = express.Router();
var ficheDePosteModel = require("../../model/ficheDePoste");

router.get('/', function(req, res) {
    res.render('../views/recruteur/creationFicheDePoste');
});

router.post('/', function(req, res) {
    const intitule = req.body.intitule;

    // const id_organisation = req.body.id_organisation;
    const id_organisation = req.session.id_organisation;
    const statut_poste = req.body.statut_poste;
    const resp_hierarch = req.body.resp_hierarch;
    const type_metier = req.body.type_metier;
    const lieu_mission = req.body.lieu_mission;
    const rythme = req.body.rythme;
    const salaire = req.body.salaire;
    const description = req.body.description;

    ficheDePosteModel.create(intitule, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salaire, description, function(success) {
        if (success) {
            res.json({
                message: "ficheDePoste ajoutée avec succès",
                redirect: "/recruteur/listeFichesDePoste/" + id_organisation,
            })
        } else {
            res.status(500).json({
                message: "Erreur lors de l'ajout de la ficheDePoste",
            });
        }
    });
});



module.exports = router;

