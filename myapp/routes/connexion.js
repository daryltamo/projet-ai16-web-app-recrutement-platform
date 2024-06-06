var express = require('express');
var router = express.Router();
var userModel = require('../model/utilisateur');

router.post('/', function(req, res) {
    const email = req.body.email;
    const mot_de_passe = req.body.mdp;
    try {
        userModel.connexion(email, mot_de_passe, function(err, isvalid) {
            if (err) {
                throw err;
            } else {
                if (isvalid) {
                    // res.status(200).json({
                    //     message: "Connexion réussie",
                    // });
                    // res.redirect('/users');
                } else {
                    res.status(401).json({
                        error: "Email ou mot de passe incorrect",
                    });
                }
            }
        });
    } catch (error) {
        res.status(500).json({
            error: "Echec de la verification de l'utilisateur",
        });
        console.log("Echec de la verification de l'utilisateur: " + error);
    }
});

// router.post('/connexion', (req, res, next) => {
//     const { email, mot_de_passe } = req.body;
//     utilisateurModel.connexion(email, mot_de_passe, (isvalid, role) => {
//       if (isvalid) {
//         req.session.user = req.body.email;         // Création d'une session utilisateur
//         req.session.role = role;                // Ajouter le rôle aussi dans la session
//         if (!req.session.loginTime) {
//           req.session.loginTime = Date.now();
//         }
//         // const redirectUrl = `/candidat?email=${encodeURIComponent(email)}`;
//         // Rediriger en fonction du rôle de l'utilisateur
//         let redirectUrl;
//         switch (role) {
//           case 'admin':
//             redirectUrl = '/admin';
//             break;
//           case 'recruteur':
//             redirectUrl = '/recruteur';
//             break;
//           case 'RC':
//             redirectUrl = '/recruteur';
//             break;
//           default:
//             redirectUrl = '/candidat';
//             break;
//         }

//         res.redirect(redirectUrl);
//       }
//       else {
//         const redirectUrl = `connexion?message=${encodeURIComponent('Erreur lors de la connexion, recommencez')}`;
//         res.redirect(redirectUrl);
//       }
//     })
//   });

module.exports = router;