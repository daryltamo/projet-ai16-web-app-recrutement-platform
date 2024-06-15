var db = require("./db.js");

module.exports = {
    create: function (id_candidat, id_offre_demploi, callback) {
        let sql_query = "INSERT INTO candidature (id_candidat, id_offre_demploi, date_candidature) VALUES (?,?,?)";
            db.query(sql_query, [id_candidat, id_offre_demploi, Date.now()], function(err, result) {
                if (err) {
                    console.log("Erreur lors de la creation de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + "): " + err);
                    callback(false);
                } else {
                    if (result.affectedRows === 1) {
                        console.log("Candidature(id=" + result.insertId + ") creee avec succes. - (create)");
                        callback(true); // create candidature succeeded
                } else {
                    console.log("Erreur lors de la creation de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + "): Echec de la requete SQL - (create)");
                    callback(false);
                }
            }
        }); 
    },

    read: function (id_candidat, id_offre_demploi, callback) {
        let sql_query = "SELECT * FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ?";
        
        db.query(sql_query, [id_candidat, id_offre_demploi], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (read) de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") trouvee. - (read)");
                    callback(result[0]);
                } else {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") non trouvee / echec de la requete SQL. - (read)");
                    callback(null);
                }
            }
        });
    },

    readall: function (callback) {
        // recuper toutes les candidatures à une offre d"emploi
        let sql_query = "SELECT * FROM candidature";
        
        db.query(sql_query, function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_offre_demploi + "): " +  err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidatures trouvees pour jobOffer(idjobOffer=" + id_offre_demploi + "). - (readall)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_offre_demploi + "): aucune candidature trouvee / echec de la requete SQL. - (readall)");
                    callback(null);
                }
            }
        });
    },

    readallforOffer: function (id_offre_demploi, callback) {
        // recuper toutes les candidatures à une offre d"emploi
        let sql_query = "SELECT id_candidat, date_candidature FROM candidature WHERE id_offre_demploi = ?";
        
        db.query(sql_query, [id_offre_demploi], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_offre_demploi + "): " +  err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidatures trouvees pour jobOffer(idjobOffer=" + id_offre_demploi + "). - (readall)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures  pour jobOffer(idjobOffer=" + id_offre_demploi + "): aucune candidature trouvee / echec de la requete SQL. - (readall)");
                    callback(null);
                }
            }
        });
    },

    readallforCandidat: function (id_candidat, callback) {
        // recuper toutes les candidatures d'un candidat
        let sql_query = "SELECT id_offre_demploi, date_candidature FROM candidature WHERE id_candidat = ?";
        
        db.query(sql_query, [id_candidat], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallCandidat) des candidatures pour candidat(id_candidat=" + id_candidat + "): " +  err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Candidatures trouvees pour candidat(id_candidat=" + id_candidat + "). - (readallCandidat)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) des candidatures pour candidat(id_candidat=" + id_candidat + "): aucune candidature trouvee / echec de la requete SQL. - (readallCandidat)");
                    callback(null);
                }
            }
        });  
    },

    update: function (id_candidat, id_offre_demploi, date_candidature, callback) {
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET date_candidature = ? WHERE id_candidat = ? AND id_offre_demploi = ?";
        
        db.query(sql_query, [date_candidature, id_candidat, id_offre_demploi], function(err, result) {
            if (err) {
                console.log("Erreur lors de la mise a jour de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + err);
                callback(false); // update failed
            } else {
                if (result.affectedRows === 1) {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") mise a jour avec succes. - (update)");
                    callback(true); // update succeeded
                } else {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") non trouvee/ echec de la requete SQL. - (update)");
                    callback(false); // update failed
                }
            }
        });
    },

    delete: function (id_candidat, id_offre_demploi, callback) {
        let sql_query = "DELETE FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ?";
        
        db.query(sql_query, [id_candidat, id_offre_demploi], function(err, result) {
            if (err) {
                console.log("Erreur lors de la suppression de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + err);
                callback(false); // delete failed
            } else {
                if (result.affectedRows === 1) {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") supprimee avec succes. - (delete)");
                    callback(true); // delete succeeded
                } else {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") non trouvee / echec de la requete SQL. - (delete)");
                    callback(false); // delete failed
                }
            }
        });
    },

    isApplicationValid: function (id_candidat, id_offre_demploi, callback) {
        // verifier si le candidat a postule à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_candidat = ? AND id_offre_demploi = ?";
        
        db.query(sql_query, [id_candidat, id_offre_demploi], function(err, result) {
            if (err) {
                console.log("Erreur lors de la verification de la validite (isApplicationValid) de candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + "): " + err);
                callback(false); // application is not valid
            } else {
                if (result.length === 1) {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") trouvee est valide. - (isApplicationValid)");
                    callback(true); // application is valid
                } else {
                    console.log("Candidature(id_candidat=" + id_candidat + ", id_offre_demploi=" + id_offre_demploi + ", date_candidature=" + date_candidature + ") non trouvee / echec de la requete SQL. - (isApplicationValid)" );
                    callback(false); // application is not valid
                }
            }
        });
    },
        /*    });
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
        **/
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
