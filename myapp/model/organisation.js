var db = require('./db.js');

module.exports = {
    create: function (siren_org, nom_org, siege_social_org, type_assos_org, callback){
        let sql_query = "INSERT INTO organisation (siren, nom, siege_social, type_assos) VALUES (?, ?, ?, ?)";
        try {
            db.query(sql_query, [siren_org, nom_org, siege_social_org, type_assos_org], function(err, result) {
                if (err)
                    throw err;
                else {
                    if(result.affectedRows !== 1)
                        throw new Error("Echec de la requête SQL/Aucune organisation trouvée.");
                    else {
                        console.log("Organisation(siren= " + siren_org + ") créée avec succès.");
                        callback(true);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la création de l'organisation (siren= " + siren_org + "): " + error);
            callback(false);
        }
    },

    read: function (siren_org, callback) {
        let sql_query = "SELECT * FROM organisation WHERE siren= ?"
        try {
            db.query(sql_query, [siren_org], function (err, result) {
                if (err)
                    throw err;
                else {
                    if(result.length !== 1)
                        throw new Error("Echec de la requête SQL/Aucune organisation trouvée.");
                    else {
                        console.log("Organisation(siren= " + siren_org + ") lue avec succès.");
                        callback(result[0]);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de l'organisation (siren= " + siren_org + "): " + error);
            callback(null);
        }
    },

    readall: function (callback) {
        let sql_query = "SELECT * FROM organisation"
        try {
            db.query(sql_query, function(err, result) {
                if (err)
                    throw err;
                else {
                    if(result.length > 0) {
                        console.log("Organisations trouvées avec succès.");
                        callback(result);
                    } else {
                        throw new Error("Aucune organisation trouvée.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture de toutes les organisations: " + error);
            callback(null);
        }
    },

////////////// TEST ///////////////////////
// readall:  async function () {
//     let sql_query = "SELECT * FROM organisation"
//     try {
//         const result =  await db.query(sql_query);
//         if(result.length > 0) {
//             console.log("Organisations trouvées avec succès (readall).");
//             return result;
//         } else {
//             throw new Error("Aucune organisation trouvée.");
//         }
//     } catch (error) {
//         console.log("Erreur lors de la lecture de toutes les organisations: " + error);
//         return null;
//     }
// },
////////////// END TEST ///////////////////////

    update: function (siren_org, nom_org, siege_social_org, type_assos_org, callback) {
        let sql_query = "UPDATE organisation SET nom= ?, siege_social= ?, type_assos= ? WHERE siren= ?";
        try {
            db.query(sql_query, [nom_org, siege_social_org, type_assos_org, siren_org], function(err, result) {
                if (err)
                    throw err;
                else {
                    if(result.affectedRows !== 1)
                        throw new Error("Echec de la requête SQL/Aucune organisation trouvée.");
                    else {
                        console.log("Organisation(siren= " + siren_org + ") mise à jour avec succès.");
                        callback(true);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise à jour de l'organisation (siren= " + siren_org + "): " + error);
            callback(false);
        }
    },

    delete: function (siren_org, callback) {
        let sql_query = "DELETE FROM organisation WHERE siren= ?";
        try {
            db.query(sql_query, [siren_org], function(err, result) {
                if (err)
                    throw err;
                else {
                    if(result.affectedRows !== 1)
                        throw new Error("Echec de la requête SQL/Aucune organisation trouvée.");
                    else {
                        console.log("Organisation(siren= " + siren_org + ") supprimée avec succès.");
                        callback(true);
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de l'organisation (siren= " + siren_org + "): " + error);
            callback(false);
        }
    },

    listRecruitersInOrganisation: function (siren_org, callback) {
        // le nom devrait être getRecruitersInOrganisation
        const NEEDED_USER_TYPE = "Recruteur"
        let sql_query = "SELECT * FROM utilisateur WHERE type_utilisateur= ? AND organisation= ?";
        try {
            db.query(sql_query, [NEEDED_USER_TYPE, siren_org] , function(err, result) {
                if (err) {
                    throw err;
                } else {
                    callback(result);
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture des recruteurs de l'organisation (siren= " + siren_org + "): " + error);
            callback(null);
        }
        // could also be implemented by filtering the results of users/readall()
    },

    // other functions are to be implemented here
}

