const { readall } = require("./candidature.js");
var db = require("./db.js");

module.exports = {
    create: function (id_organisation, id_utilisateur, type_demande, callback) {
        // ajouter une nouvelle demande dans la BD
        let sql_query = "INSERT INTO demande (id_organisation, id_utilisateur, type_demande) VALUES (?,?,?)";
        try {
            db.query(sql_query, [id_organisation, id_utilisateur, type_demande], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("demande(id=", result.insertId, ") creee avec succes.");
                        callback(true); // create demande succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune demande cree.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la creation de demande(id_organisation=" + id_organisation + ", id_utilisateur=" + id_utilisateur + "): " + error);
            callback(false);
        }
    },

    read: function (id_demande, callback) {
        // recuperer une demande depuis la BD
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        try {
            db.query(sql_query, [id_demande], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("demande(id_demande=" + id_demande + ") trouvee.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune demande trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de demande(id_demande=" + id_demande + "): " + error);
            callback(null);
        }
    },

    readall: function (callback) {
        // recuperer toutes les demandes depuis la BD
        let sql_query = "SELECT * FROM demande";
        try {
            db.query(sql_query, function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("demandes trouvees(readall).");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune demande trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readall) de demande." + error);
            callback(null);
        }
    },

    readallDemandesRejoindreOrg: function (callback) {
        // recuperer toutes les demandes d'attribution d'organisations depuis la BD
        const TYPE_DEMANDE_ATTRIBUTION_ORGANISATION = "demande_rejoindre_organisation";
        let sql_query = "SELECT * FROM demande WHERE type_demande= ?";
        db.query(sql_query, [TYPE_DEMANDE_ATTRIBUTION_ORGANISATION], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallDemandesAttrOrg) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Demandes d'attribution d'organisations trouvees (readallDemandesAttrOrg).");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readallDemandesAttrOrg) de demande: aucune organisation trouvee.");
                    callback(null);
                }
            }
        });
    },

    readallDemandesAjoutOrg: function (callback) {
        // recuperer toutes les demandes de rejoindre une organisation depuis la BD
        const TYPE_DEMANDE_AJOUT_ORGANISATION = "demande_ajout_organisation";
        let sql_query = "SELECT * FROM demande WHERE type_demande= ?";
        db.query(sql_query, [TYPE_DEMANDE_AJOUT_ORGANISATION], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallDemandesRejoindreOrg) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Demandes de rejoindre une organisation trouvees (readallDemandesRejoindreOrg).");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readallDemandesRejoindreOrg) de demande: aucune organisation trouvee");
                    callback(null);
                }
            }
        });
    },
    
    update: function (id_demande, id_organisation, id_utilisateur, type_demande, callback) {
        // mettre a jour une demande dans la BD
        let sql_query = "UPDATE demande SET id_organisation= ?, id_utilisateur= ?, type_demande= ? WHERE id_demande= ?";
        try {
            db.query(sql_query, [id_organisation, id_utilisateur, type_demande, id_demande], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("demande(id_demande=" + id_demande + ") mise a jour avec succes.");
                        callback(true); // update demande succeeded
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune demande trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise a jour de demande(id_demande=" + id_demande + "): " + error);
            callback(false); // update failed
        }
    },

    delete: function (id_demande, callback) {
        // supprimer une demande de la BD
        let sql_query = "DELETE FROM demande WHERE id_demande= ?";
        try {
            db.query(sql_query, [id_demande], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("demande(id_demande=" + id_demande + ") supprimee avec succes.");
                        callback(true); // delete demande succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune demande trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lirs de la suppression de demande(id_demande=" + id_demande + ").");
            callback(false); // delete failed
        }
    },

    isDemandValid: function (id_demande, callback) {
        // verifier si une demande est valide
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        try {
            db.query(sql_query, [id_demande], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length === 1) {
                        console.log("demande(id_demande=" + id_demande + ") est valide.");
                        callback(true);
                    } else {
                        console.log("demande(id_demande=" + id_demande + ") est invalide.");
                        callback(false);
                    }
                }
            }); 
        } catch (error) {
            console.log("Erreur lors de la verification de validite (isDemandValid) de demande(id_demande=" + id_demande + "): " + error);
            callback(false);
        }
    },
}

