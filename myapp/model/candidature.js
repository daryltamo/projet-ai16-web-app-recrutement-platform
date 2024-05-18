var db = require('./db.js');

module.exports = {
    create: async  function (id_applicant, id_jobOffer, date_application) {
        let sql_query = "INSERT INTO candidature (id_applicant, id_jobOffer, date_application) VALUES (?,?,?)";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows === 1) {
                console.log('Candidature(id=' + result.insertId + ') created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + '): ' + error);
            return null;
        }
    },

    read: async function (id_applicant, id_jobOffer, date_application) {
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.length === 1) {
                console.log('candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return result[0];
            } else {
                console.log('No candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + '): ' + error);
            return null;
        }
    },

    readall: async function (id_jobOffer) {
        // récuper toutes les candidatures à une offre d'emploi
        let sql_query = "SELECT id_applicant, date_application FROM candidature WHERE id_jobOffer = ?";
        try {
            const result = await db.query(sql_query, [id_jobOffer]);
            if (result.length > 0) {
                console.log('Candidatures found for jobOffer(idjobOffer=' + id_jobOffer + ').');
                return result;
            } else {
                console.log('No candidature found for jobOffer(idjobOffer=' + id_jobOffer + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) candidatures  for jobOffer(idjobOffer=' + id_jobOffer + '): ' +  error);
            return null;
        }
    },

    update: async function (id_applicant, id_jobOffer, date_application) {
        // mettre à jour une candidature
        let sql_query = "UPDATE candidature SET id_applicant = ?, id_jobOffer = ?, date_application = ? WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application, id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows > 0) {
                console.log('Candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') updated successfully.');
                return true; // update succeeded
            } else {
                console.log('No candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (id_applicant, id_jobOffer, date_application) {
        let sql_query = "DELETE FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.affectedRows > 0) {
                console.log('Candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + '): ' + error);
            return false; // delete failed
        }
    },

    isApplicationValid: async function (id_applicant, id_jobOffer, date_application) {
        // vérifier si le candidat a postulé à cette offre
        let sql_query = "SELECT * FROM candidature WHERE id_applicant = ? AND id_jobOffer = ? AND date_application = ?";
        try {
            const result = await db.query(sql_query, [id_applicant, id_jobOffer, date_application]);
            if (result.length === 1) {
                console.log('Candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return true; // application is valid
            } else {
                console.log('No candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') found.');
                return false; // application is not valid
            }
        }
        catch (error) {
            console.log('Error when checking if candidature(id_applicant=' + id_applicant + ', id_jobOffer=' + id_jobOffer + ', date_application=' + date_application + ') is valid.' + error);
            return false; // application is not valid
        }
    },

    // other functions are to be implemented here

}

