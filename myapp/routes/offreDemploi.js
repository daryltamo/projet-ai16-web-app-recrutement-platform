const express = require('express');
const router = express.Router();
var offreDemploiModel =require("../model/offreDemploi");



// GET route for /offreDemploi
router.get('/', function(req, res, next) {
    // Your code here
    result=offreDemploiModel.readall(function(result){
        res.render('offreDemploi', { title: 'Liste des offres d\'emploi', offresDemploi: result });
      });
});

// POST route for /offreDemploi
router.post('/', function (req, res, next){
    // Your code here
    console.log('Test d\'ajout offreDemploi');
    const { titre, description, date_debut, date_fin, id_organisation } = req.body
        // const date_courante = new Date();
        // const annee = date_courante.getFullYear();
        // const mois = String(date_courante.getMonth() + 1).padStart(2, '0');
        // const jour = String(date_courante.getDay() + 1).padStart(2, '0');
        // const formatDate = date_courante.toISOString().slice(0, 19).replace('T', ' ');
    
        offreDemploiModel.create(titre, description, date_debut, date_fin, id_organisation, function (success) {
        if (success) {
            console.log("OffreDemploi ajoutée correctement");
    
            res.json({
                message: "OffreDemploi bien ajoutée" 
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
            console.log("OffreDemploi non ajoutée");
            res.status(500).json({ error: "Echec d'ajout de l'offreDemploi" });
        }
    });
});

// GET route for /offreDemploi/:id
router.get('/:id', function(req, res, next) {
    // Your code here
});

// PUT route for /offreDemploi/:id
router.put('/:id', function (req, res, next) {
    // Your code here
});

// DELETE route for /offreDemploi/:id
router.delete('/:id', function (req, res, next) {
    // Your code here
});

module.exports = router;

