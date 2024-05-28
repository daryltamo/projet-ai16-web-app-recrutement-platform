var express = require('express');
var router = express.Router();
var userModel =require("../model/utilisateur.js");

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/usersList', function (req, res, next) {

  result=userModel.readall(function(result){

    res.render('utilisateur', { title: 'Liste des utilisateurs', users: result });
  });
});

router.post('/', function (req, res, next) {
  const email = req.body.email; // body pour les posts et params pour le get
  const mot_de_passe = req.body.mdp;
  const nom = req.body.nom;
  const prenom =req.body.prenom;
  const num_telephone = req.body.telephone;
  const statut = 1; // 1 renseigne sur le fait que l'utilisateur soit actif par defaut
  const type_utilisateur = "Candidat";
  const id_organisation = 0; //par defaut
  const date_creation_compte = new Date().toISOString().slice(0, 19).replace('T', ' ');
  console.log('Test d\'ajout utilisateur')
  userModel.areValid(email, mot_de_passe, function (isvalid) {
    console.log('Test d\'ajout utilisateur **********************')
      if (isvalid) {
          userModel.create(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut,id_organisation, type_utilisateur, function (success) {
              if (success) {
                  console.log("Utilisateur ajout� correctement");
                } else {
                  console.log("Utilisateur non ajout�");
                  res.status(500).json({ error: "Echec d'ajout de l'utilisateur" });
              }
          });
      } else {
          console.log("Email incorrecte");
          res.status(400).json({ error: "Email invalide" });
      }
  });
    });

router.delete('/:email', function(req, res, next){
  const email = req.params.email;
  // const nom = ;
  // const prenom = ;
  console.log('Test de suppression d\'un utilisateur');
  userModel.deleteUser(email, function(success){
    if (success) {
      console.log("Utilisateur supprim� avec succ�s");
    } else {
      console.log("Utilisateur non supprim�");
      res.status(500).json({ error: "Echec de suppression de l'utilisateur"});
    }
  })
});

router.put('/', function(req, res, next){
});
  

module.exports = router;
