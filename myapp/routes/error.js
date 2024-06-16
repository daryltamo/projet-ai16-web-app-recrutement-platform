var express = require('express');
const { stat } = require('fs');
var router = express.Router();


router.get('/', function(req, res, next) {
    try {
        // check if the session object is defined
        if (!eq.session) {
            // Get the session object
            session = req.session;
        }
        
        // Extract error details from query parameters
        const errorDetails = {
            status: req.query.status,
            stack: req.query.stack,
            message: req.query.message
        };

        // Render the error page with the error details
        res.render("../views/error", {
            error: errorDetails,
            session: session,
        });
    } catch (error) {
        console.error("Erreur lors de l'affichage de la page d'erreur:", error);

        res.status(500).json({
            error: "Erreur lors de l'affichage de la page d'erreur",
            status: "error",
        });
    }
});







module.exports = router;

