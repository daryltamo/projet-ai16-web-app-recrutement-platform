var express = require('express');
var router = express.Router();
var userModel =require("../model/utilisateur");

router.get('/users', function(req, res, next) {
  try {
    userModel.readall(function(result){
      if (result) {
        res.render('utilisateur', {
          title: 'Liste des utilisateurs',
          users: result,
        });
      } else {
        res.status(404).json({
          error: 'Echec de la lecture des utilisateurs.',
        });
        console.log('Echec de la lecture des utilisateurs.');
      }
    });
  } catch (error) {
    res.status(500).json({
      error: 'Echec de la lecture des utilisateurs.',
    });
    console.log('Echec de la lecture des utilisateurs: ' + error);
  }
});

module.exports = router;
