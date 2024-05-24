var express = require('express');
var router = express.Router();
var userModel =require("../model/utilisateur");

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/', function (req, res, next) {

  result=userModel.readall(function(result){

    res.render('utilisateur', { title: 'Liste des utilisateurs', users: result });
  });
});

router.post('/', function (req, res, next){
  console.log('Test d\'ajout utilisateur')
  const { email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut, id_organisation, type_utilisateur } = req.body
    // const date_courante = new Date();
    // const annee = date_courante.getFullYear();
    // const mois = String(date_courante.getMonth() + 1).padStart(2, '0');
    // const jour = String(date_courante.getDay() + 1).padStart(2, '0');
    // const formatDate = date_courante.toISOString().slice(0, 19).replace('T', ' ');

    userModel.areValid(email, mot_de_passe, function (isvalid) {
      console.log('Test d\'ajout utilisateur **********************')
        if (isvalid) {
            userModel.create(email, mot_de_passe, nom, prenom, num_telephone, date_creation_compte, statut,id_organisation, type_utilisateur, function (success) {
                if (success) {
                    console.log("User ajout� correctement");

                    res.json({
                        message: "User bien ajout�" 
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
                    console.log("User non ajout�");
                    res.status(500).json({ error: "Echec d'ajout de l user" });
                }
            });
        } else {
            console.log("Email incorrecte");
            res.status(400).json({ error: "Email invalide" });
        }
    });
});

  // result=userModel.create(function(result){

  // });

// router.post('/users', function (req, res, next) {
//     const user_fname = req.body.fname;
//     const user_lname = req.body.lname;
//     });
  

module.exports = router;
