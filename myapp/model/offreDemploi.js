var db = require("./db.js");

module.exports = {
    create: function (num_offre, date_validite, indication, num_docs_req, etat, id_recruteur, callback) {
        // ajouter une nouvelle offreDemploi dans la BD
        let sql_query = "INSERT INTO offreDemploi (num, date_validite, indication, num_docs_req, etat, id_recruteur) VALUES (?, ?, ?, ?, ?, ?)";
        try {
            db.query(sql_query, [num_offre, date_validite, indication, num_docs_req, etat, id_recruteur], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("offreDemploi(num=", result.insertId, ") creee avec succes.");
                        callback(true); // create offreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune offreDemploi cree.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la creation de offreDemploi(num=", num_offre, "): " + error);
            callback(false);
        }
    },

    read: function (num_offre, callback) {
        // recuperer une offreDemploi depuis la BD
        let sql_query = "SELECT * FROM offreDemploi WHERE num= ?";
        try {
            db.query(sql_query, [num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("offreDemploi(num=", num_offre, ") trouvee.");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de offreDemploi(num=", num_offre, "): " + error);
            callback(null);
        }
    },

    readall:function (callback) {
        // recuperer toutes les offresDemploi depuis la BD
        let sql_query = "SELECT * FROM offreDemploi";
        try {
            db.query(sql_query, function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("offresDemploi trouvees (readall).");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readall) des offresDemploi: " + error);
            callback(null);
        }
    },

    readallInOrganisation: function (id_organisation, callback) {
        // recuperer toutes les offresDemploi d'un recruteur depuis la BD
        let sql_query = "SELECT * FROM offreDemploi WHERE id_recruteur IN (SELECT id_utilisateur FROM utilisateur WHERE id_organisation= ?)";
        
        db.query(sql_query, [id_organisation], function (err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallInOrganisation) des offresDemploi: " + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("offresDemploi trouvees (readallInOrganisation).");
                    callback(result);
                } else {

                    console.log("Erreur lors de la lecture (readallInOrganisation) des offresDemploi: aucune offreDemploi trouvee.");
                    callback(null);
                }
            }
        });
    },

    update:function (num_offre, date_validite, indication, num_docs_req, etat, recruteur, callback) {
        // mettre a jour une offreDemploi dans la BD
        let sql_query = "UPDATE offreDemploi SET date_validite= ?, indication= ?, num_docs_req= ?, etat= ?, id_recruteur= ? WHERE num= ?";
        try{
            db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur, num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("offreDemploi(num_offre=", num_offre, ") mise a jour avec succes.");
                        callback(true); // update offreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise a jour de offreDemploi(num_offre=", num_offre, "): " + error);
            callback(false);
        }
    },

    delete: function (num_offre, callback) {
        // supprimer une offreDemploi de la BD
        let sql_query = "DELETE FROM offreDemploi WHERE num= ?";
        try {
            db.query(sql_query, [num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1){
                        console.log("offreDemploi(num_offre=", num_offre, ") supprimee avec succes.");
                        callback(true); // delete offreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de offreDemploi(num_offre=", num_offre, "): " + error);
            callback(false);
        }
    },

    isOfferValid: function (num_offre, callback) {
        // verifier si une offreDemploi est valide
        let sql_query = "SELECT date_validite FROM offreDemploi WHERE num_offre = ?";
        try {
            db.query(sql_query, [num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length === 1) {
                        const date_validite_offer = new Date(result[0].date_validite);
                        const currentDate = new Date();
                        // Check if date_validite is greater than the current date
                        if (date_validite_offer > currentDate) {
                            callback(true); // offreDemploi is valid
                        } else {
                            callback(false); // offreDemploi is invalid
                        }
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la verification de validite de offreDemploi(num_offre=", num_offre, "): " + error);
            callback(false); // offreDemploi is invalid
        }
    },
    
    publishOffer: function (num_offre, callback) {
        // publier une offreDemploi
        const NEED_OFFER_STATE = "publié"
        let sql_query = "UPDATE offreDemploi SET etat= ? WHERE num= ?";
        try {
            db.query(sql_query, [NEED_OFFER_STATE, num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("offreDemploi(num_offre=", num_offre, ") publiee avec succes.");
                        callback(true); // publish offreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune offreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la publication de offreDemploi(num_offre=", num_offre, "): " + error);
            callback(false); // publish offreDemploi failed
        }
    },

    // other functions are to be implemented here
}

