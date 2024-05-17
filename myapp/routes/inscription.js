var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur.js');


router.get('/', function (req, res, next) {

  
      res.render('inscription', { title: 'Liste des inscriptions'});
    });

// router.post('/', function (req, res, next){

//   result=userModel.create(function(result){

//   });
// });

router.post('/users', function (req, res, next) {
        
        });
  

module.exports = router;
