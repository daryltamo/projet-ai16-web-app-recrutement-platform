var express = require('express');
var router = express.Router();
var organisationModel =require("../model/organisation");

router.get('/', function(req, res, next) {
  result=organisationModel .readall(function(result){
    res.render('organisation', { title: 'Liste des organisations', organisations: result });
  });
});

router.post('/', function (req, res, next){
    console.log('Test d\'ajout organisation')
    const { nom, description, date_creation, id_administrateur } = req.body
        // const date_courante = new Date();
        // const annee = date_courante.getFullYear();
        // const mois = String(date_courante.getMonth() + 1).padStart(2, '0');
        // const jour = String(date_courante.getDay() + 1).padStart(2, '0');
        // const formatDate = date_courante.toISOString().slice(0, 19).replace('T', ' ');
    
        organisationModel.create(nom, description, date_creation, id_administrateur, function (success) {
        if (success) {
            console.log("Organisation ajoutée correctement");
    
            res.json({
                message: "Organisation bien ajoutée" 
                // user: {
                //     nom,
                //     prenom,
                //     tel,
                //     creation,
                //     statut,
                //     role,
                //     droits_recruteur,
                //     droits_admin,
                //     organisation,
                //     email
                // }
            });
    
        } else {
            console.log("Organisation non ajoutée");
            res.status(500).json({ error: "Echec d'ajout de l'organisation" });
        }
    });
    });

    router.get('/:id', function(req, res, next) {
        const id = req.params.id;
        organisationModel.read(id, function(result) {
            if (result) {
                res.render('organisation-details', { title: 'Détails de l\'organisation', organisation: result });
            } else {
                res.status(404).json({ error: "Organisation not found" });
            }
        });
    });

    router.put('/:id', function(req, res, next) {
        const id = req.params.id;
        const { nom, description, date_creation, id_administrateur } = req.body;
        organisationModel.update(id, nom, description, date_creation, id_administrateur, function(success) {
            if (success) {
                res.json({ message: "Organisation updated successfully" });
            } else {
                res.status(500).json({ error: "Failed to update organisation" });
            }
        });
    });

    router.delete('/:id', function(req, res, next) {
        const id = req.params.id;
        organisationModel.delete(id, function(success) {
            if (success) {
                res.json({ message: "Organisation deleted successfully" });
            } else {
                res.status(500).json({ error: "Failed to delete organisation" });
            }
        });
    });

module.exports = router;

