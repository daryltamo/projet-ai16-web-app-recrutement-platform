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
  
module.exports = router;