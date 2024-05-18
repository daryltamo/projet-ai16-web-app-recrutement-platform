// TODO: VÉRIFIER LA SYNTAXE DE LA CLE PRIMAIRE DE LA TABLE piecesJointes

var db = require('./db.js');
module.exports = {
    create: async function (id_candidat, num_offre, chemin_fichier) {
        // ajouter une nouvelle pièce jointe dans la BD
        let sql_query = "INSERT INTO piecesJointes (candidature_candidat, candidature_offre_demploi, chemin) VALUES (?, ?, ?)";
        try {
            const result = await db.query(sql_query, [id_candidat, num_offre, chemin_fichier]);
            if (result.affectedRows === 1) {
                console.log('pieceJointe(id_picejointe=' + result.insertId + ')  created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating pieceJointe.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating a pieceJointe. ' + error);
            return null;
        }
    },

    read: async  function (id_piece_jointe) {
        // récupérer une pièce jointe depuis la BD
        let sql_query = "SELECT * FROM piecesJointes WHERE id-piece_jointe= ?";
        try {
            const result = await db.query(sql_query, [id_piece_jointe]);
            if (result.length === 1) {
                console.log('pieceJointe(id_piece_jointe=' + id_piece_jointe + ') found.');
                return result[0];
            } else {
                console.log('No pieceJointe(id_piece_jointe=' + id_piece_jointe + ') found.');
                return null;
            }
        } catch (error) {
            console.log('Error when reading(read) pieceJointe(id_piece_jointe=' + id_piece_jointe + '): ' + error);
            return null;
        }
    },

    readall: async function (id_candidat, num_offre) {
        // récupérer toutes les pièces jointes d'une candidature depuis la BD
        let sql_query = "SELECT * FROM piecesJointes WHERE candidature_candidat= ? AND candidature_offre_demploi= ?";
        try {
            const result = await db.query(sql_query, [id_candidat, num_offre]);
            if (result.length > 0) {
                console.log('pieceJointes found for candidature(id_candidat=' + id_candidat + ', num_offre=' + num_offre + ').');
                return result;
            } else {
                console.log('No pieceJointe found for candidature(id_candidat=' + id_candidat + ', num_offre=' + num_offre + ').');
                return null;
            }
        } catch (error) {
            console.log('Error when reading(readall) pieceJointe for candidature(id_candidat=' + id_candidat + ', num_offre=' + num_offre + '). ' + error);
            return null;
        }
    },

    update: async function (id_piece_jointe, id_candidat, num_offre, chemin_fichier) {
        //mettre à jour une pièce jointe dans la base de données
        let sql_query = "UPDATE piecesJointes  SET candidature_candidat= ?, candidature_offre_demploi = ?, chemin= ? WHERE id-piece_jointe = ?";
        try {
            const result = await db.query(sql_query, [id_candidat, num_offre, chemin_fichier, id_piece_jointe]);
            if (result.affectedRows === 1) {
                console.log('pieceJointe(id_picejointe=' + id_piece_jointe + ') updated successfully.');
                return true; // update succeeded
            } else {
                console.log('No pieceJointe (id_picejointe=' + id_piece_jointe + ') found.');
                return false; // update failed
            }
        } catch (error) {
            console.log('Error when updating a pieceJointe(id_picejointe=' + id_piece_jointe + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (id_piece_jointe) {
        //supprimer une pièce jointe de la BD
        let sql_query = "DELETE FROM piecesJointes WHERE id-piece_jointe= ?";
        try {
            const result = await db.query(sql_query, [id_piece_jointe]);
            if (result.affectedRows === 1) {
                console.log('pieceJointe(id_picejointe=' + id_piece_jointe + ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No pieceJointe(id_picejointe=' + id_piece_jointe + ') found.');
                return false; // delete failed
            }
        } catch (error) {
            console.log('Error when deleting a pieceJointe(id_picejointe=' + id_piece_jointe + '): ' + error);
            return false; // delete failed
        }
    },
}

