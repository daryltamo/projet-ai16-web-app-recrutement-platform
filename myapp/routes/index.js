var express = require('express');
var router = express.Router();
var userModel =require("../model/utilisateur");

router.get('/', function(req, res, next) {
  try {
    const result = userModel.readall();
    if (result) {
        console.log('Utilisateurs found.');
        res.render('utilisateur', {
          title: 'Liste des utilisateurs',
          users: result
        });
    }
    else {
        throw new Error('No utilisateurs found.');
    }
  }
  catch(error) {
      console.log('Error when reading all utilisateurs: ' + error);
      res.status(500).json({ error: "Echec de la lecure des utilisateurs." });
      next(error);
  }
});

module.exports = router;
