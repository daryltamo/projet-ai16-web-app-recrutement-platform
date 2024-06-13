var db = require("./db.js");

module.exports = {
    
    create: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        let sql_query = "INSERT INTO candidature (id_candidat, id_offre_demploi, date_candidature) VALUES (?,?,?)";
        try {
            db.query(sql_query, [id_candidat, id_offre_demploi, date_candidature], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id=" + result.insertId + ") creee avec succes.");
                        callback(true);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la creation de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + "): " + error);
            callback(false);
        }
    },

    read: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        let sql_query = "SELECT * FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ? AND date_candidature = ?";
        try {
            db.query(sql_query, [id_candidat, id_offre_demploi, date_candidature], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") trouvee.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la lecture (read) de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + error);
            callback(null);
        }
    },

    readall: function (id_offre_demploi, callback) {
        // recuper toutes les candidatures à une offre d"emploi
        let sql_query = "SELECT id_candidat, date_candidature FROM candidature WHERE id_offre_demploi = ?";
        try {
            db.query(sql_query, [id_offre_demploi], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("Candidatures trouvees pour jobOffer(idjobOffer=" + id_offre_demploi + ").");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_offre_demploi + "): " +  error);
            callback(null);
        }
    },

    /**
    update: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        // TODO
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET id_candidat = ?, id_offre_demploi = ?, date_candidature = ? WHERE id_candidat = ? AND id_offre_demploi = ? AND date_candidature = ?";
        try {
            db.query(sql_query, [id_candidat, id_offre_demploi, date_candidature, id_candidat, id_offre_demploi, date_candidature], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") mise a jour avec succes.");
                        callback(true); // update succeeded
                    } else
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la mise a jour de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + error);
            callback(false); // update failed
        }
    },

    delete: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        let sql_query = "DELETE FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ? AND date_candidature = ?";
        try {
            db.query(sql_query, [id_candidat, id_offre_demploi, date_candidature], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") supprimee avec succes.");
                        callback(true); // delete succeeded
                    } else
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la suppression de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + error);
            callback(false); // delete failed
        }
    },

    isApplicationValid: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        // verifier si le candidat a postule à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ? AND date_candidature = ?";
        try {
            db.query(sql_query, [id_candidat, id_offre_demploi, date_candidature], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length === 1) {
                        console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") trouvee.");
                        callback(true); // application is valid
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");  
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la verification de la validite de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + error);
            callback(false); // application is not valid
        }
    },

    // other functions are to be implemented here

}*/
}
