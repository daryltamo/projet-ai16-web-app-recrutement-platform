var db = require("./db.js");
module.exports = {
    create: function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description) {
        let sql_query = "INSERT INTO ficheDePoste (intitule, organisation, statut, responsable_hierarchique, type_metier, lieu_mission, rythme, fourchette_salariale, description) VALUES (?,?,?,?,?,?,?,?,?)";
        try {
            db.query(sql_query, [intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + ") créée avec succès.");
                        callback(true);
                    } else {
                        throw new Error("Echec de la requête SQL.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la création de ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + "): " + error);
            callback(false);
        }  
    },

    read: async function (intitule_poste, id_organisation) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            db.query(sql_query, [intitule_poste, id_organisation], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.length > 0) {
                        console.log("ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + ") trouvée (read).");
                        callback(result[0]);
                    } else {
                        throw new Error("Aucune fiche de poste trouvée.");
                    }
                }
            
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + "): " + error);
            callback(null);;
        }
    },

    readall: function (callback) {
        let sql_query = "SELECT * FROM ficheDePoste";
        try {
            db.query(sql_query, function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.length > 0) {
                        console.log("Fiches de postes trouvées avec succès.");
                        callback(result);
                    } else {
                        throw new Error("Aucune fiche de poste trouvée.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture des fiches de poste: " + error);
            callback(null);
        }
    },

    readallInOrganisation: function (siren_org, callback) {

        let sql_query = "SELECT * FROM ficheDePoste WHERE id_organisation = ?";
        
        db.query(sql_query, [siren_org], function(err, results) {
            if (err) {
                console.log("Erreur lors de la lecture (readallInOrganisation) des fiches de poste de l'organisation " + siren_org + ": " + err);
                callback(null);
            } else {
                if(results.length > 0) {
                    console.log("Fiches de postes de l'organisation " + siren_org + " trouvées avec succès. (readallInOrganisation)");
                    callback(results);
                } else {
                    console.log("Erreur lors de la lecture (readallInOrganisation) des fiches de poste de l'organisation " + siren_org + ": " + error);
                    callback(null);
                }
            }
        });
    },

    update: function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, callback) {
        let sql_query = "UPDATE ficheDePoste SET statut_poste= ?, resp_hierarch= ?, type_metier= ?, lieu_mission= ?, rythme= ?, fourchette_salaire= ?, description= ? WHERE intitule= ? AND organisation= ?";
        try {
            db.query(sql_query, [statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, intitule_poste, id_organisation], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + ") mise à jour avec succès.");
                        callback(true);
                    } else {
                        throw new Error("Echec de la requête SQL.")
                    }
                }
            
            });
        } catch (error) {
            console.log("Erreur lors de la mise à jour de ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + "): " + error);
            callback(false); // update failed
        }
    },

    delete: function (intitule_poste, id_organisation, callback) {
        let sql_query = "DELETE FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            db.query(sql_query, [intitule_poste, id_organisation], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.affectedRows === 1) {
                        console.log("ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + ") supprimée avec succès.");
                        callback(true); // delete succeeded
                    } else {
                        throw new Error("Echec de la requête SQL/Aucune ficheDePoste trouvee .")
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + "): " + error);
            callback(false); // delete failed
        }
    },

    doesFicheDePosteExist: function (intitule_poste, id_organisation, callback) {
        let sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";
        try {
            db.query(sql_query, [intitule_poste, id_organisation], function(err, result) {
                if (err) {
                    throw err;
                } else {
                    if(result.length > 0) {
                        console.log("ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + ") existe.");
                        callback(true);
                    } else {
                        throw new Error("ficheDePoste non trouvée.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la vérification de l'existence de ficheDePoste(intitule=" + intitule_poste + ", organisation=" + id_organisation + "): " + error);
            callback(false);
        }
    },
}

