const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../model/offreDemploi");

// GET route for /offreDemploi
router.get('/offreDemploi', async function(req, res, next) {
    try {
        const result= await offreDemploiModel.readall();
        if (result) {
            console.log('offresDemploi found.');
            res.render('offreDemploi', { title: 'Liste des offres d\'emploi', offresDemploi: result });
        }
        else {
            throw new Error('No offresDemploi found.');
        }
    }
    catch (error) {
        console.log('Error when reading all offreDemploi: ' + error);
        res.status(500).json({ error: "Echec de lecture des offres d'emploi." });
        next(error);
    }
});

// POST route for /offreDemploi
router.post('/offreDemploi',  async function (req, res, next){
    try {
        console.log('Test d\'ajout offreDemploi');
        const { date_validite, indication, num_docs_req, etat, recruteur } = req.body ;
        const success = await offreDemploiModel.create(date_validite, indication, num_docs_req, etat, recruteur);
        
        if (success) {
            console.log("OffreDemploi ajoutee correctement.");
            res.json({
                message: "OffreDemploi bien ajoutee" 
            });
        } else {
            console.log("OffreDemploi non ajoutée");
            res.status(500).json({ error: "Echec d'ajout de l'offreDemploi" });
        }    
    }
    catch(error){
        console.log('Error when creating offreDemploi: ' + error);
        res.status(500).json({ error: "Echec d'ajout de l'offreDemploi." });
        next(error);
    }
});

// GET route for /offreDemploi/:id
router.get('/offreDemploi/:id', async function(req, res, next) {
    // Your code here
    try {

    }
    catch(error) {

    }
});

// PUT route for /offreDemploi/:id
router.put('/offreDemploi/:id', async function (req, res, next) {
    // Your code here
    try {

    }
    catch(error) {

    }
});

// DELETE route for /offreDemploi/:id
router.delete('/offreDemploi/:id', async function (req, res, next) {
    // Your code here
    try {

    }
    catch(error) {

    }
});

module.exports = router;

