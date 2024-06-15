var express = require('express');
var router = express.Router();
demandeModel = require("../../model/demande");

// GET route for /demande/demandeDevenirAdmin
router.get('/', function(req, res) {

    try {
        demandeModel.readallDemandeDevenirAdmin(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir admin effectuee. " + result + " - (GET /demande/demandeDevenirAdmin)");

                res.render('../views/admin/listeDemandesDevenirAdmin', {
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir admin. - (GET /demande/demandeDevenirAdmin)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        }); 
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir admin: " + error + " - (GET /demande/demandeDevenirAdmin)");
        
        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir admin.',
            status: 'error',
        });
    }
});

// GET route for /admin/listeDemandesDevenirAdmin/pending inspired by /demande/demandeDevenirAdmin/pending
router.get('/pending', function(req, res) {
    try {
        demandeModel.readallDemandeDevenirAdminPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir admin en attente effectuee. " + result + " - (GET /admin/listeDemandesDevenirAdmin/pending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir admin en attente. - (GET /admin/listeDemandesDevenirAdmin/pending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir admin en attente: " + error + ". - (GET /admin/listeDemandesDevenirAdmin/pending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir admin en attente.',
            status: 'error',
        });
    }
});

// GET route for /admin/listeDemandesDevenirAdmin/notpending inspired by /demande/demandeDevenirAdmin/notpending
router.get('/notpending', function(req, res) {
    try {
        demandeModel.readallDemandeDevenirAdminNotPending(function(result) {
            if (result) {
                console.log("Lecture des demandes de devenir admin non en attente effectuee. " + result + " - (GET /admin/listeDemandesDevenirAdmin/notpending)");

                res.render('demande', { // TODO: setup the right view
                    title: 'Liste des demandes',
                    demandes: result,
                    status: 'success'
                });
            } else {
                console.log("Erreur lors de la lecture des demandes de devenir admin non en attente. - (GET /admin/listeDemandesDevenirAdmin/notpending)");

                res.status(404).json({
                    error: 'Aucune demande trouvee.',
                    status: 'error',
                });
            }
        });
    } catch (error) {
        console.log("Echec de la lecture des demandes de devenir admin non en attente: " + error + ". - (GET /admin/listeDemandesDevenirAdmin/notpending)");

        res.status(500).json({
            error: 'Echec de la lecture des demandes de devenir admin non en attente.',
            status: 'error',
        });
    }
});












module.exports = router;

