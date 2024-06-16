const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../model/offreDemploi");
const { stat } = require('fs');

// GET route for /offreDemploi
router.get('/', function(req, res, next) {
    try {
        offreDemploiModel.readall( function(result) {
            if (result) {
                console.log("Offres d'emploi trouvees: ", result.length + " offres d'emploi. - GET /offreDemploi");

                res.render('offreDemploi', {
                    title: "Liste des offres d'emploi",
                    offresDemploi: result
                });
            }
            else {
                console.log("Aucune offre d'emploi trouvee. - GET /offreDemploi");
                
                res.status(500).json({
                    error: "Echec de la lecture des offres d'emploi.",
                    status: "error",
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture (readall) de la table offreDemploi: " + error + " - GET /offreDemploi");

        res.status(500).json({
            error: "Echec de la lecture des offres d'emploi.",
            status: "error",
        });
        
        
    }
});

// GET route for /offreDemploi/:id
router.get('/:id', function(req, res, next) {
    try {
        const num_offre = req.params.id;

        offreDemploiModel.read(num_offre, function(result) {
            if (result) {
                console.log("Offre d'emploi trouvee: ", result.num_offre + " - GET /offreDemploi/:id");

                res.render('offreDemploi-details', {
                    title: 'Details de l\'offre d\'emploi',
                    offreDemploi: result,
                });
            } else {
                console.log("Offre d'emploi non trouvee. - GET /offreDemploi/:id");

                res.status(500).json({
                    error: "Offre d'emploi non trouvee.",
                    status: "error",
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture de l'offre d'emploi(num=" + num_offre+ "): " + error);

        res.status(500).json({
            error: "Echec de la lecture de l'offre d'emploi.",
            status: "error",
        });
        
    }
});

// POST route for /offreDemploi
router.post('/addOffer',  function (req, res, next){
    try {
        const num_offre = req.body.num_offre;
        const date_validite = req.body.date_validite;
        const indication = req.body.indication;
        const num_docs_req = req.body.num_docs_req;

        const etat = req.body.etat;
        //const etat = "non_publie"; // Par defaut

        const recruteur = req.session.id_utilisateur;
        // const recruteur = req.body.recruteur; // l'id de l'utilisateur connecte
        
        console.log(num_offre, date_validite, indication, num_docs_req, etat, recruteur);
    
        offreDemploiModel.create(num_offre, date_validite, indication, num_docs_req, etat, recruteur, function (success) {
            if (success) {
                console.log("Offre d'emploi bien ajoutee - POST /offreDemploi");

                res.json({
                    message: "Offre d'emploi  ajoutee avec success",
                    status: "success",
                });
            } else {
                console.log("Echec d'ajout de l'offre d'emploi - POST /offreDemploi");

                res.status(500).json({
                    error: "Echec d'ajout de l'offre d'emploi",
                    status: "error",
                });
            }
        });
    } catch (error) {
        console.log("Echec de l'ajout de l'offre d'emploi: " + error + " - POST /offreDemploi");

        res.status(500).json({
            error: "Echec de l'ajout de l'offre d'emploi",
            status: "error",
        });
    }
});

// PUT route for /offreDemploi/:id
router.put('/:id', function (req, res, next) {
    try {
        // const { date_validite, indication, num_docs_req, etat, recruteur } = req.body;
        const date_validite = req.body.date_validite;
        const indication = req.body.indication;
        const num_docs_req = req.body.num_docs_req;
        const etat = req.body.etat;
        const recruteur = req.body.recruteur;
        const num_offre = req.params.id;

        offreDemploiModel.update(num_offre, date_validite, indication, num_docs_req, etat, recruteur, function(success) {
            if (success) {
                console.log("Offre d'emploi mise a jour avec succes. - PUT /offreDemploi/:id");

                res.status(200).json({
                    message: "Offre d'emploi mise a jour avec succes.",
                    status: "success",

                });
            } else {
                console.log("Echec de la mise a jour de l'offre d'emploi. - PUT /offreDemploi/:id");
                    
                res.status(500).json({
                    error: "Echec de la mise a jour de l'emploi.",
                    status: "error",
                });
            }
        });
    } catch (error) {
        console.log("Echec de la mise a jour de offreDemploi(num=" + num_offre + "): " + error + " - PUT /offreDemploi/:id");
        
        res.status(500).json({
            error: "Echec de la mise a jour de l'emploi.",
            status: "error",
        });
        
    }
});

// DELETE route for /offreDemploi/:id
router.delete('/:id', function (req, res, next) {
    try {
        const num_offre = req.params.id;

        offreDemploiModel.delete(num_offre, function(success) {
            if (success) {
                console.log("Offre d'emploi supprimee avec succes. - DELETE /offreDemploi/:id");

                res.status(200).json({
                    message: "Offre d'emploi supprimee avec succes.", 
                    status: "success"
                });
            } else {
                console.log("Echec de la suppression de l'offre d'emploi. - DELETE /offreDemploi/:id");

                res.status(500).json({
                    error: "Echec de la suppression de l'offre d'emploi.",
                    status: "error",
                });
            }
        });
    } catch (error) {
        console.log("Echec de la suppression de offreDemploi(num=" + num_offre + "): " + error + " - DELETE /offreDemploi/:id");
        
        res.status(500).json({
            error: "Echec de la suppression de l'offre d'emploi.",
            status: "error",
        });
    }
});

module.exports = router;

