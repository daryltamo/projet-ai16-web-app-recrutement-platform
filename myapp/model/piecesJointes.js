var db = require('./db.js');
module.exports = {
    read: function (id_piece_jointe, callback) {
        sql_query = "SELECT * FROM piecesJointes WHERE id-piece_jointe= ?";
        
        rows = db.query(sql_query, id_piece_jointe, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM piecesJointes";

        rows = db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    create: function (id_piece_jointe, id_candidat, num_offre, chemin_fichier, callback) {
        sql_query = "INSERT INTO piecesJointes (id-piece_jointe, candidature_candidat, candidature_offre_demploi, chemin) VALUES (?, ?, ?, ?)";

        db.query(sql_query, id_piece_jointe, id_candidat, num_offre, chemin_fichier, function(err, results){
            if (err) throw err;
            callback(results);
        });
        //todo
        
    },

    update: function (id_piece_jointe, id_candidat, num_offre, chemin_fichier, callback) {
        sql_query = "UPDATE piecesJointes  SET candidaure_candidat= ?, candidature_offre_demploi = ?, chemin= ? WHERE id-piece_jointe = ?";
        
        db.query(sql_query, id_candidat, num_offre, chemin_fichier, id_piece_jointe, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo
        // Est-ce la bonne façon d'ajouter des données
        // dans une table où la clé primaire est auto incrémentale ?

    },

    delete: function (id_piece_jointe, callback) {
        sql_query = "DELETE FROM piecesJointes WHERE id-piece_jointe= ?";

        db.query(sql_query, id_piece_jointe, function(err, results){
            if (err) throw err;
            callback(results);
        });

    },

}