var express = require('express');
var router = express.Router();
demandeModel = require("../../model/demande");


// GET /demande/demandeDevenirRecruteur
router.get('/', function(req, res) {

    try {
        demandeModel.readallDemandeDevenirRecruteur(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir recruteur effectuee. " + result + " - (GET /demande/demandeDevenirRecruteur)");

                res.render('../views/admin/listeDemandesDevenirRecruteur', {
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir recruteur. - (GET /demande/demandeDevenirRecruteur)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir recruteur: " + error + " - (GET /demande/demandeDevenirRecruteur)");
        
        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir recruteur.',
            status: 'error',
        });
    }
});

// GET route for  /admin/listeDemandesDevenirRecruteur/pending inspired by /demande/demandeDevenirRecruteur/pending
router.get('/pending', function(req, res) {
    try {
        demandeModel.readallDemandeDevenirRecruteurPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir recruteur en attente effectuee. " + result + " - (GET /admin/listeDemandesDevenirRecruteur/pending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir recruteur en attente. - (GET /admin/listeDemandesDevenirRecruteur/pending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir recruteur en attente: " + error + ". - (GET /admin/listeDemandesDevenirRecruteur/pending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir recruteur en attente.',
            status: 'error',
        });
    }
});

// GET route for /admin/listeDemandesDevenirRecruteur/notpending inspired by  /demande/demandeDevenirRecruteur/notpending
router.get('/notpending', function(req, res) {
    try {
        demandeModel.readallDemandeDevenirRecruteurNotPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir recruteur non en attente effectuee. " + result + " - (GET /admin/listeDemandesDevenirRecruteur/notpending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir recruteur non en attente. - (GET /admin/listeDemandesDevenirRecruteur/notpending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir recruteur non en attente: " + error + ". - (GET /admin/listeDemandesDevenirRecruteur/notpending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir recruteur non en attente.',
            status: 'error',
        });
    }
});









module.exports = router;

