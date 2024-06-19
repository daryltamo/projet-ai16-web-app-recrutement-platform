const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../model/offreDemploi");

// GET route for /offreDemploi
router.get('/', function(req, res, next) {
    try {
        offreDemploiModel.readall( function(result) {
            if (result) {
                res.render('offreDemploi', {
                    title: "Liste des offres d'emploi",
                    offresDemploi: result
                });
            }
            else {
                throw new Error("Aucune offre d'emploi trouvée.");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture des offres d'emploi.",
        });
        console.log("Echec de la lecture (readall) de la table offreDemploi: " + error);
        next(error);
    }
});

router.get('/candidat/filterOffers', function(req, res, next) {
    try {

    }
    catch (error) {
        res.status(500).json({
            error: "Echec du filtre des offres d'emploi.",
        });
        console.log("Echec du filtre des offres d'emploi: " + error);
        next(error);
    }
});

// GET route for /offreDemploi/:id
router.get('/:id', function(req, res, next) {
    const num_offre = req.params.id;
    try {
        offreDemploiModel.read(num_offre, function(result) {
            if (result) {
                res.render('offreDemploi-details', {
                    title: 'Détails de l\'offre d\'emploi',
                    offreDemploi: result,
                });
            } else {
                res.status(500).json({
                    error: "Offre d'emploi non trouvée.",
                });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la lecture de l'offre d'emploi.",
        });
        console.log("Echec de la lecture de l'offre d'emploi(num=" + num_offre+ "): " + error);
        next(error);
    }
});

// POST route for /offreDemploi
router.post('/addOffer',  function (req, res, next){
    const num_offre = req.body.num_offre;
    const date_validite = req.body.date_validite;
    const indication = req.body.indication;
    const num_docs_req = req.body.num_docs_req;
    const etat = req.body.etat;
    const recruteur = req.body.recruteur;

    console.log(num_offre, date_validite, indication, num_docs_req, etat, recruteur);

    try {
        offreDemploiModel.create(num_offre, date_validite, indication, num_docs_req, etat, recruteur, function (success) {
            if (success) {
                res.json({
                    message: "Offre d'emploi bien ajoutée",
                });
            } else {
                res.status(500).json({
                    error: "Echec d'ajout de l'offre d'emploi",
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

// PUT route for /offreDemploi/:id
router.put('/:id', function (req, res, next) {
    // const { date_validite, indication, num_docs_req, etat, recruteur } = req.body;
    const date_validite = req.body.date_validite;
    const indication = req.body.indication;
    const num_docs_req = req.body.num_docs_req;
    const etat = req.body.etat;
    const recruteur = req.body.recruteur;
    const num_offre = req.params.id;

    try {
        offreDemploiModel.update(num_offre, date_validite, indication, num_docs_req, etat, recruteur, function(success) {
            if (success) {
                res.json({ message: "Offre d'emploi mise à jour avec succès." });
            } else {
                throw new Error("Echec de la requete SQL d'ajout d'une offre d'emploi.");
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la mise à jour de l'emploi.",
        });
        console.log("Echec de la mise à jour de offreDemploi(num=" + num_offre + "): " + error);
        next(error);
    }
});

// DELETE route for /offreDemploi/:id
router.delete('/:id', function (req, res, next) {
    const num_offre = req.params.id;
    try {
        offreDemploiModel.delete(num_offre, function(success) {
            if (success) {
                res.json({ message: "Offre d'emploi supprimée avec succès." });
            } else {
                res.status(500).json({ error: "Echec de la suppression de l'offre d'emploi." });
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la suppression de l'offre d'emploi.",
        });
        console.log("Echec de la suppression de offreDemploi(num=" + num_offre + "): " + error);
        next(error);
    }
});

module.exports = router;

