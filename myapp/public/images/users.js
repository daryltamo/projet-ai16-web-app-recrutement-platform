var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur.js');

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

router.get('/usersList', function (req, res, next) {

  result=userModel.readall(function(result){

    res.render('usersList', { title: 'Liste des utilisateurs', users:
result });
  });
});

router.post('/inscription', function (req, res, next){

  result=userModel.create(function(result){

  });
});
  

module.exports = router;
