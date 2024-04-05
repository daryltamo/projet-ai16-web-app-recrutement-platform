var db = require('./db.js');
module.exports = {
    read: function (email, callback) {
        sql_query = "SELECT * FROM candidature WHERE email = ?";

        db.query(sql_query, email, function (err, results) {
            if (err) throw err;
            callback(results);
        });

        return results;

    },

    readall: function (callback) {
        sql_query = "SELECT * FROM candidature";
        db.query(sql_query, function (err, results) {
            if (err) throw err;
            callback(results);
        });

        return results;
    },

    create: function (id_applicant, id_jobOffer, date_application, callback) {
        sql_query = "INSERT INTO candidature (id_applicant, id_jobOffer, date_application) VALUES (?,?,?)";
        
        db.query(sql_query, [id_applicant, id_jobOffer, date_application], function (err, results) {
            if (err) throw err;
            callback(results);
        });

        return results;
    }

    update: function (id_applicant, id_jobOffer, date_application, callback) {
        // TODO
        // mettre à jour une candidature

        return false;
    }

    delete: function (id_applicant, id_jobOffer, date_application, callback) {
        // TODO
        // supprimer une candidature

        return false;
    }

    isApplicationValid = function (id_applicant, id_jobOffer, date_application, callback) {
        // TODO
        // vérifier si le candidat a postulé à cette offre

        return false;
    }

}