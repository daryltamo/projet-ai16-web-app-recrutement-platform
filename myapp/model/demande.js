const { readall } = require("./candidature.js");
var db = require("./db.js");

module.exports = {
    create: function (id_organisation, id_utilisateur, type_demande, callback) {
        // ajouter une nouvelle demande dans la BD
        let sql_query = "INSERT INTO demande (id_organisation, id_utilisateur, type_demande) VALUES (?,?,?)";
        
        db.query(sql_query, [id_organisation, id_utilisateur, type_demande], function(err, result) {
            if (err) {
                console.log("Erreur lors de la creation de demande(id_organisation=" + id_organisation + ", id_utilisateur=" + id_utilisateur + "): " + err);
                callback(false);
            } else {
                if (result.affectedRows === 1) {
                    console.log("demande(id=", result.insertId, ") creee avec succes. - (create)");
                    callback(true); // create demande succeeded
                } else {
                    console.log("Erreur lors de la creation de demande(id_organisation=" + id_organisation + ", id_utilisateur=" + id_utilisateur + "): aucune demande cree /echec de la requete SQL. - (create)");
                    callback(false);
                }
            }
        });
    },

    read: function (id_demande, callback) {
        // recuperer une demande depuis la BD
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        
        db.query(sql_query, [id_demande], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (read) de demande(id_demande=" + id_demande + "): " + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("demande(id_demande=" + id_demande + ") trouvee. - (read)");
                    callback(result[0]);
                } else {
                    console.log("Erreur lors de la lecture (read) de demande(id_demande=" + id_demande + "): aucune demande trouvee / echec de la requete SQL. - (read)");
                    callback(null);
                }
            }
        });
    },

    readall: function (callback) {
        // recuperer toutes les demandes depuis la BD
        let sql_query = "SELECT * FROM demande";

        db.query(sql_query, function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readall) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("demandes trouvees. - (readall)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readall) de demande: aucune demande trouvee / echec de la requete SQL. - (readall)");
                    callback(null);
                }
            }
        });
    },

    readallDemandesRejoindreOrg: function (callback) {
        // recuperer toutes les demandes d'attribution d'organisations depuis la BD
        const TYPE_DEMANDE_ATTRIBUTION_ORGANISATION = "demande_joindre_organisation";
        let sql_query = "SELECT * FROM demande WHERE type_demande= ?";

        db.query(sql_query, [TYPE_DEMANDE_ATTRIBUTION_ORGANISATION], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallDemandesRejoindreOrg) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Demandes d'attribution d'organisations trouvees. - (readallDemandesRejoindreOrg)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readallDemandesAttrOrg) de demande: aucune organisation trouvee / echec de la requete SQL. - (readallDemandesRejoindreOrg)");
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
                console.log("Erreur lors de la lecture (readallDemandesAjoutOrg) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Demandes de rejoindre une organisation trouvees. - (readallDemandesAjoutOrg)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readallDemandesRejoindreOrg) de demande: aucune organisation trouvee / echec de la requete SQL. - (readallDemandesAjoutOrg)");
                    callback(null);
                }
            }
        });
    },

    readalldDemandesDevenirReruteur: function (callback) {
        // recuperer toutes les demandes de devenir recruteur depuis la BD
        const TYPE_DEMANDE_DEVENIR_RECRUTEUR = "demande_devenir_recruteur";
        let sql_query = "SELECT * FROM demande WHERE type_demande= ?";

        db.query(sql_query, [TYPE_DEMANDE_DEVENIR_RECRUTEUR], function(err, result) {
            if (err) {
                console.log("Erreur lors de la lecture (readallDemandesDevenirRecruteur) de demande." + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log("Demandes de devenir recruteur trouvees. - (readallDemandesDevenirRecruteur)");
                    callback(result);
                } else {
                    console.log("Erreur lors de la lecture (readallDemandesDevenirRecruteur) de demande: aucune organisation trouvee / echec de la requete SQL. - (readallDemandesDevenirRecruteur)");
                    callback(null);
                }
            }
        });
    },
    
    update: function (id_demande, id_organisation, id_utilisateur, type_demande, callback) {
        // mettre a jour une demande dans la BD
        let sql_query = "UPDATE demande SET id_organisation= ?, id_utilisateur= ?, type_demande= ? WHERE id_demande= ?";
        
        db.query(sql_query, [id_organisation, id_utilisateur, type_demande, id_demande], function(err, result) {
            if (err) {
                console.log("Erreur lors de la mise a jour de demande(id_demande=" + id_demande + "): " + err);
                callback(false); // update failed
            } else {
                if (result.affectedRows === 1) {
                    console.log("demande(id_demande=" + id_demande + ") mise a jour avec succes. - (update)");
                    callback(true); // update demande succeeded
                } else {
                    console.log("Erreur lors de la mise a jour de demande(id_demande=" + id_demande + "): aucune demande trouvee/ echec de la requete SQL. - (update)");
                    callback(false); // update failed
                }
            }
        });
    },

    delete: function (id_demande, callback) {
        // supprimer une demande de la BD
        let sql_query = "DELETE FROM demande WHERE id_demande= ?";
        
        db.query(sql_query, [id_demande], function(err, result) {
            if (err) {
                console.log("Erreur lors de la suppression de demande(id_demande=" + id_demande + "): " + err);
                callback(false); // delete faile
            } else {
                if(result.affectedRows === 1) {
                    console.log("demande(id_demande=" + id_demande + ") supprimee avec succes. - (delete)");
                    callback(true); // delete demande succeeded
                } else {
                    console.log("Erreur lirs de la suppression de demande(id_demande=" + id_demande + "): aucune demande trouvee / echec de la requete SQL. - (delete)");
                    callback(false); // delete failed
                }
            }
        });
    },

    isDemandValid: function (id_demande, callback) {
        // verifier si une demande est valide
        let sql_query = "SELECT * FROM demande WHERE id_demande= ?";
        
        db.query(sql_query, [id_demande], function(err, result) {
            if (err) {
                console.log("Erreur lors de la verification de validite (isDemandValid) de demande(id_demande=" + id_demande + "): " + err);
                callback(false);
            } else {
                if (result.length === 1) {
                    console.log("demande(id_demande=" + id_demande + ") est valide. - (isDemandValid)");
                    callback(true);
                } else {
                    console.log("demande(id_demande=" + id_demande + ") est invalide / echec de la requete SQL. - (isDemandValid)");
                    callback(false);
                }
            }
        });
    },
}

