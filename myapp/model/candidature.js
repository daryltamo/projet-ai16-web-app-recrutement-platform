var db = require("./db.js");

module.exports = {
    create: function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "INSERT INTO candidature (id_applicant, id_jobOffer, date_application) VALUES (?,?,?)";
        try {
            db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id=" + result.insertId + ") creee avec succes.");
                        callback(true); // create candidature succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la creation de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + "): " + error);
            callback(false);
        }
    },

    read: function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") trouvee.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la lecture (read) de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + error);
            callback(null);
        }
    },

    readall: function (id_jobOffer, callback) {
        // recuper toutes les candidatures à une offre d"emploi
        let sql_query = "SELECT id_applicant, date_application FROM candidature WHERE id_jobOffer = ?";
        try {
            db.query(sql_query, [id_jobOffer], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("Candidatures trouvees pour jobOffer(idjobOffer=" + id_jobOffer + ").");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_jobOffer + "): " +  error);
            callback(null);
        }
    },

    readallCandidat: function (id_applicant, callback) {
        // recuper toutes les candidatures d'un candidat
        let sql_query = "SELECT id_jobOffer, date_application FROM candidature WHERE id_applicant = ?";
        
        db.query(sql_query, [id_applicant], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallCandidat) des candidatures pour candidat(id_applicant=" + id_applicant + "): " +  err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidatures trouvees pour candidat(id_applicant=" + id_applicant + "). (readallCandidat)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures pour candidat(id_applicant=" + id_applicant + "): aucune candidature trouvee.");
                    callback(null);
                }
            }
        });  
    },

    update: function (id_applicant, id_jobOffer, date_application, callback) {
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET id_applicant = ?, id_jobOffer = ?, date_application = ? WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            db.query(sql_query, [id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") mise a jour avec succes.");
                        callback(true); // update succeeded
                    } else
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la mise a jour de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + error);
            callback(false); // update failed
        }
    },

    delete: function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "DELETE FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") supprimee avec succes.");
                        callback(true); // delete succeeded
                    } else
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la suppression de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + error);
            callback(false); // delete failed
        }
    },

    isApplicationValid: function (id_applicant, id_jobOffer, date_application, callback) {
        // verifier si le candidat a postule à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length === 1) {
                        console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") trouvee.");
                        callback(true); // application is valid
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune candidature trouvee.");  
                    }
                }
            });
        }
        catch (error) {
            console.log("Erreur lors de la verification de la validite de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + error);
            callback(false); // application is not valid
        }
    },

    // other functions are to be implemented here

}

