var db = require("./db.js");

module.exports = {
    // ajouter une nouvelle gestionOffreDemploi dans la BD
    create: function (id_recruteur, num_offre, callback){
        sql_query = "INSERT INTO gestionOffreDemploi (recruteur, num_offre_demploi) VALUES (?, ?)";
        try {
            db.query(sql_query, [id_recruteur, num_offre], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + ") creee avec succes.");
                        callback(true); //create gestionOffreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune gestionOffreDemploi cree.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la creation de gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + "): " + error);
            callback(false); //create failed
        }
    },

    read: function (id_recruteur, num_offre, callback) {
        // recuperer une gestionOffreDemploi depuis la BD
        let sql_query = "SELECT * FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        try {
            db.query(sql_query, [id_recruteur, num_offre], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + ") trouvee(read).");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune gestiontrouvee.");
                    }
                }
            
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + "): " + error);
            callback(null);
        }
    },

    readall: function (callback) {
        // recuperer toutes les gestionOffreDemploi depuis la BD
        let sql_query = "SELECT * FROM gestionOffreDemploi";
        try {
            db.query(sql_query, function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("gestionOffreDemploi trouvees (readall).");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune gestionOffreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readall) gestionOffreDemploi: " + error);
            callback(null);
        }
    },

    update: function (id_recruteur, num_offre, callback) {
        // mettre à jour une gestionOffreDemploi dans la BD
        let sql_query = "UPDATE gestionOffreDemploi SET recruteur= ? WHERE num_offre_demploi= ?";
        try {
            db.query(sql_query, [id_recruteur, num_offre], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + ") mise a jour avec succes.");
                        callback(true); //update gestionOffreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune gestionOffreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise a jour de gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + "): " + error);
            callback(false); //update failed
        }
    },

    delete: function (id_recruteur, num_offre, callback) {
        // supprimer une gestionOffreDemploi de la BD
        let sql_query = "DELETE FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        try {
            db.query(sql_query, [id_recruteur, num_offre], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + ") supprimee avec succes.");
                        callback(true); //delete gestionOffreDemploi succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune gestionOffreDemploi trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de gestionOffreDemploi(recruteur=" + id_recruteur + ", num_offre_demploi=" + num_offre + "): " + error);
            callback(false); //delete failed
        }
    },    
    // other functions are to be implemented here
}

