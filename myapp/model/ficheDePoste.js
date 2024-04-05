var db = require('./db.js');
module.exports = {
    read: function (intitule_poste, id_organisation, callback) {
        sql_query = "SELECT * FROM ficheDePoste WHERE intitule = ? and organisation = ?";

        db.query(sql_query, intitule_poste, id_organisation, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM ficheDePoste";

        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

    },
    
    create: function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, callback) {
        sql_query = "INSERT INTO ficheDePoste (intitule, organisation, statut, responsable_hierarchique, type_metier, lieu_mission, rythme, fourchette_salariale, description) VALUES (?,?,?,?,?,?,?,?,?)";
        db.query(sql_query, intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        
        // todo
        
    },

    update: function (intitule_poste, id_organisation, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, callback) {

        sql_query = "UPDATE ficheDePoste SET statut_poste= ?, resp_hierarch= ?, type_metier= ?, lieu_mission= ?, rythme= ?, fourchette_salaire= ?, description= ? WHERE intitule= ? AND organisation= ?";
        
        db.query(sql_query, statut_poste, resp_hierarch, type_metier, lieu_mission, rythme, fourchette_salariale, description, intitule_poste, id_organisation, function(err, results){
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    delete: function (intitule_poste, id_organisation, callback) {
        sql_query = "DELETE FROM offreDemploi WHERE intitule= ? AND organisation= ?";
        db.query(sql_query, num_offre, intitule_poste, id_organisation, function (err, results) {
            if (err) throw err;
            callback(results);
        });
        // todo

    },

    doesFicheDePosteExist: function (intitule_poste, id_organisation, callback) {
        // todo
        
    },
}