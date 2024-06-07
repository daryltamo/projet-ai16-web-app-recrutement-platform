var db = require("./db.js");

module.exports = {
    create: function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "INSERT INTO candidature (id_applicant, id_jobOffer, date_application) VALUES (?,?,?)";
        
        db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
            if (err) {
                console.log("Erreur lors de la creation de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + "): " + err);
                callback(false);
            } else {
                if (result.affectedRows === 1) {
                    console.log("Candidature(id=" + result.insertId + ") creee avec succes. - (create)");
                    callback(true); // create candidature succeeded
                } else {
                    console.log("Erreur lors de la creation de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + "): Echec de la requete SQL - (create)");
                    callback(false);
                }
            }
        }); 
    },

    read: function (id_applicant, id_jobOffer, callback) {
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ?";
        
        db.query(sql_query, [id_applicant, id_jobOffer], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (read) de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") trouvee. - (read)");
                    callback(result[0]);
                } else {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") non trouvee / echec de la requete SQL. - (read)");
                    callback(null);
                }
            }
        });
    },

    readall: function (id_jobOffer, callback) {
        // recuper toutes les candidatures à une offre d"emploi
        let sql_query = "SELECT id_applicant, date_application FROM candidature WHERE id_jobOffer = ?";
        
        db.query(sql_query, [id_jobOffer], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_jobOffer + "): " +  err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidatures trouvees pour jobOffer(idjobOffer=" + id_jobOffer + "). - (readall)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_jobOffer + "): aucune candidature trouvee / echec de la requete SQL. - (readall)");
                    callback(null);
                }
            }
        });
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
                    console.log("Candidatures trouvees pour candidat(id_applicant=" + id_applicant + "). - (readallCandidat)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures pour candidat(id_applicant=" + id_applicant + "): aucune candidature trouvee / echec de la requete SQL. - (readallCandidat)");
                    callback(null);
                }
            }
        });  
    },

    update: function (id_applicant, id_jobOffer, date_application, callback) {
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET id_applicant = ?, id_jobOffer = ?, date_application = ? WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        
        db.query(sql_query, [id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application], function(err, result) {
            if (err) {
                console.log("Erreur lors de la mise a jour de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + err);
                callback(false); // update failed
            } else {
                if (result.affectedRows === 1) {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") mise a jour avec succes. - (update)");
                    callback(true); // update succeeded
                } else {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") non trouvee/ echec de la requete SQL. - (update)");
                    callback(false); // update failed
                }
            }
        });
    },

    delete: function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "DELETE FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        
        db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
            if (err) {
                console.log("Erreur lors de la suppression de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + err);
                callback(false); // delete failed
            } else {
                if (result.affectedRows === 1) {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") supprimee avec succes. - (delete)");
                    callback(true); // delete succeeded
                } else {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") non trouvee / echec de la requete SQL. - (delete)");
                    callback(false); // delete failed
                }
            }
        });
    },

    isApplicationValid: function (id_applicant, id_jobOffer, date_application, callback) {
        // verifier si le candidat a postule à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        
        db.query(sql_query, [id_applicant, id_jobOffer, date_application], function(err, result) {
            if (err) {
                console.log("Erreur lors de la verification de la validite (isApplicationValid) de candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + "): " + err);
                callback(false); // application is not valid
            } else {
                if (result.length === 1) {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") trouvee est valide. - (isApplicationValid)");
                    callback(true); // application is valid
                } else {
                    console.log("Candidature(id_applicant=" + id_applicant + ", id_jobOffer=" + id_jobOffer + ", date_application=" + date_application + ") non trouvee / echec de la requete SQL. - (isApplicationValid)" );
                    callback(false); // application is not valid
                }
            }
        });
    },

    // other functions are to be implemented here

}

