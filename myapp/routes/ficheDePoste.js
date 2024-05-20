var express = require('express');
var router = express.Router();
var ficheDePosteModel = require('../model/ficheDePoste.js');

// GET route for fiche de poste
router.get('/', function(req, res, next) {
    // Add your code here
    result=ficheDePosteModel.readall(function(result){
        res.render('ficheDePoste', { title: 'Liste des fiches de poste', fichesDePoste: result });
      });
});

// POST route for fiche de poste
router.post('/', function (req, res, next){
    // Add your code here
});

// PUT route for fiche de poste
router.put('/:id', function (req, res) {
    // Add your code here
});

// DELETE route for fiche de poste
router.delete('/:id', function (req, res) {
    // Add your code here
});

module.exports = router;

