var db = require('./db.js');

module.exports = {
    create: async  function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "INSERT INTO candidature (id_applicant, id_jobOffer, date_application) VALUES (?,?,?)";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows === 1) {
                console.log('Candidature created successfully with ID ', result.insertId, '.');
                return result.insertId
            } else {
                console.log('Error when creating candidature.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating candidature.', error);
            return null;
        }
    },

    read: async function (email, callback) {
        let sql_query = "SELECT * FROM candidature WHERE email = ?";
        try {
            const result = await db.query(sql_query, email);
            if (result.length > 0) {
                console.log('Candidature found with the given email.');
                return result[0];
            } else {
                console.log('No candidature found with the given email.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) candidature.', error);
            return null;
        }
    },

    readall: async function () {
        let sql_query = "SELECT * FROM candidature";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('Candidatures found.');
                return result;
            } else {
                console.log('No candidature found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) candidature.', error);
            return null;
        }
    },

    update: async function (id_applicant, id_jobOffer, date_application, callback) {
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET id_applicant = ?, id_jobOffer = ?, date_application = ? WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows > 0) {
                console.log('Candidature updated successfully.');
                return true; // update succeeded
            } else {
                console.log('No candidature found with the given id_applicant, id_jobOffer and date_application.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating candidature.', error);
            return false; // update failed
        }
    },

    delete: async function (id_applicant, id_jobOffer, date_application, callback) {
        let sql_query = "DELETE FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows > 0) {
                console.log('Candidature deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No candidature found with the given id_applicant, id_jobOffer and date_application.');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting candidature.', error);
            return false; // delete failed
        }
    },

    isApplicationValid: async function (id_applicant, id_jobOffer, date_application, callback) {
        // vérifier si le candidat a postulé à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.length > 0) {
                console.log('Candidature found with the given id_applicant, id_jobOffer, and date_application.');
                return true; // application is valid
            } else {
                console.log('No candidature found with the given id_applicant, id_jobOffer, and date_application.');
                return false; // application is not valid
            }
        }
        catch (error) {
            console.log('Error when checking if application is valid.', error);
            return false; // application is not valid
        }
    },

    // other functions are to be implemented here

}