// TODO: VÉRIFIER LA SYNTAXE DE LA CLE PRIMAIRE DE LA TABLE piecesJointes

var db = require("./db.js");
module.exports = {
    create: function (id_candidat, num_offre, chemin_fichier, callback) {
        // ajouter une nouvelle pièce jointe dans la BD
        let sql_query = "INSERT INTO piecesJointes (candidature_candidat, candidature_offre_demploi, chemin) VALUES (?, ?, ?)";
        try {
            db.query(sql_query, [id_candidat, num_offre, chemin_fichier], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("pieceJointe(id=" + result.insertId + ") creee avec succes.");
                        callback(true); // create pieceJointe succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la creation de la pieceJointe: " + error);
            callback(false);
        }
    },

    read: function (id_piece_jointe, callback) {
        // récupérer une pièce jointe depuis la BD
        let sql_query = "SELECT * FROM piecesJointes WHERE id-piece_jointe= ?";
        try {
            db.query(sql_query, [id_piece_jointe], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("pieceJointe(id_piece_jointe=" + id_piece_jointe + ") trouvee.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de pieceJointe(id_piece_jointe=" + id_piece_jointe + "): " + error);
            callback(null);
        }
    },

    readall: function (id_candidat, num_offre, callback) {
        // récupérer toutes les pièces jointes d"une candidature depuis la BD
        let sql_query = "SELECT * FROM piecesJointes WHERE candidature_candidat= ? AND candidature_offre_demploi= ?";
        try {
            db.query(sql_query, [id_candidat, num_offre], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("pieceJointes trouvees pour candidature(id_candidat=" + id_candidat + ", num_offre=" + num_offre + ").");
                        callback(result);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (readall) de pieceJointe for candidature(id_candidat=" + id_candidat + ", num_offre=" + num_offre + "). " + error);
            callback(null);
        }
    },

    update: function (id_piece_jointe, id_candidat, num_offre, chemin_fichier, callback) {
        //mettre à jour une pièce jointe dans la base de données
        let sql_query = "UPDATE piecesJointes  SET candidature_candidat= ?, candidature_offre_demploi = ?, chemin= ? WHERE id-piece_jointe = ?";
        try {
            db.query(sql_query, [id_candidat, num_offre, chemin_fichier, id_piece_jointe], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("pieceJointe(id_picejointe=" + id_piece_jointe + ") mise a jour avec succes.");
                        callback(true); // update pieceJointe succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la mise a jour de pieceJointe(id_picejointe=" + id_piece_jointe + "): " + error);
            callback(false); // update failed
        }
    },

    delete: function (id_piece_jointe, callback) {
        //supprimer une pièce jointe de la BD
        let sql_query = "DELETE FROM piecesJointes WHERE id-piece_jointe= ?";
        try {
            db.query(sql_query, [id_piece_jointe], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.affectedRows === 1) {
                        console.log("pieceJointe(id_picejointe=" + id_piece_jointe + ") supprimee avec succes.");
                        callback(true); // delete pieceJointe succeeded
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la suppression de pieceJointe(id_picejointe=" + id_piece_jointe + "): " + error);
            callback(false); // delete failed
        }
    },
    
    download: function (id_piece_jointe, callback) {
        // récupérer le chemin de la pièce jointe depuis la BD
        let sql_query = "SELECT chemin FROM piecesJointes WHERE id-piece_jointe= ?";
        try {
            db.query(sql_query, [id_piece_jointe], function (err, result) {
                if (err) {
                    throw err;
                } else {
                    if (result.length > 0) {
                        console.log("pieceJointe(id_piece_jointe=" + id_piece_jointe + ") trouvee.");
                        callback(result[0]);
                    } else {
                        throw new Error("Echec de la requete SQL/Aucune piece jointe trouvee.");
                    }
                }
            });
        } catch (error) {
            console.log("Erreur lors de la lecture (read) de pieceJointe(id_piece_jointe=" + id_piece_jointe + "): " + error);
            callback(null);
        }
    },
}

