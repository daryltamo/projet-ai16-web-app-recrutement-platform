var express = require('express');
var router = express.Router();
var organisationModel =require("../model/organisation");


// GET route for /organisation
router.get('/', async function(req, res, next) {

    result =  organisationModel.readall(function(result) {
        res.render('organisation', {
            title: 'Liste des organisations', organisations: result 
        });
    });

    // organisationModel.readall().then(result => {
    //     if (result !== null) {
    //         console.log('Organisations found (get /organisation).');
    //         console.log(result);
    //         res.render('organisation', { title: 'Liste des organisations', organisations: result });
    //     }
    //     else {
    //         console.log('Error when reading all organisations: Error: Error when reading all organisations: ');
    //         res.status(500).json({ error: "Echec de la lecure des oganisations." });
    //         // throw new Error('No organisations found - Error when reading(readall) organisations.');
    //     }
    // })
    // .catch(error => {
    //     console.log('Error when reading all organisations: ' + error);
    //     // res.status(500).json({ error: "Echec de la lecure des oganisations." });
    //     next(error);
    // });
});

// POST route for /organisation
router.post('/addorg', function (req, res, next){
    const {siren_org, nom_org, siege_social, type_assos} = req.body;
    organisationModel.create(siren_org, nom_org, siege_social, type_assos, function (success) {
        if (success) {
            res.json({
                message: "Organisation bien ajoutée",
            });
        } else {
            res.status(500).json({ error: "Echec d'ajout de l'organisation" });
        }
    });

    // try {
    //     console.log('Test d\'ajout organisation')
    //     const { nom, description, date_creation, id_administrateur } = req.body
    //     const success  = await organisationModel.create(nom, description, date_creation, id_administrateur);
        
    //     if (success) {
    //         console.log("Organisation ajoutee correctement.");
    //         res.json({
    //             message: "Organisation bien ajoutee" 
    //         });
    //     }
    //     else {
    //         console.log("Organisation non ajoutée");
    //         res.status(500).json({ error: "Echec d'ajout de l'organisation" });
    //     }
    // } catch(error){
    //     next(error);
    //     console.log('Error when creating organisation: ' + error);
    //     res.status(500).json({ error: "Echec d'ajout de l'organisation." });
    // }

});

    // GET route for /organisation/:id
    router.get('/organisation/:id', async function(req, res, next) {
        const id = req.params.id;
        organisationModel.read(id, function(result) {
            if (result) {
                res.render('organisation-details', { title: 'Détails de l\'organisation', organisation: result });
            } else {
                res.status(404).json({ error: "Organisation not found" });
            }
        });
    });

    // PUT route for /organisation/:id
    router.put('/organisation/:id', async function(req, res, next) {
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

    // DELETE route for /organisation/:id
    router.delete('/organisation/:id', async function(req, res, next) {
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

