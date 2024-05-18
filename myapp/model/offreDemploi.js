

var db = require('./db.js');

module.exports = {
    create: async function (date_validite, indication, num_docs_req, etat, recruteur) {
        let sql_query = "INSERT INTO offreDemploi (date_validite, indication, num_docs_req, etat, id_recruteur) VALUES (?, ?, ?, ?, ?)";
        try {
            const result = await db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur]);
            if (result.affectedRows === 1) {
                console.log('offreDemploi(num_offre=', result.insertId, ') created successfully.');
                return result.insertId
            } else {
                console.log('Error when creating offreDemploi(id_recruteur=' + recruteur + ' , date_validite=' + date_validite + ').');
                return null;
            }
        }
        catch (error) {
            console.log('Error when creating offreDemploi(id_recruteur=' + recruteur + ' , date_validite=' + date_validite + '): ' + error);
            return null;
        }
    },

    read: async function (num_offre) {
        let sql_query = "SELECT * FROM offreDemploi WHERE num= ?";
        try {
            const result = await db.query(sql_query, num_offre);
            if (result.length === 1) {
                console.log('offreDemploi(num_offre=' + num_offre + ') found.');
                return result[0];
            } else {
                console.log('No offreDemploi(num_offre=' + num_offre + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(read) offreDemploi(num_offre=' + num_offre + '): ' + error);
            return null;
        }
    },

    readall: async function () {
        let sql_query = "SELECT * FROM offreDemploi";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('offreDemploi found(readall).');
                return result;
            } else {
                console.log('No offreDemploi found(readall).');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) offreDemploi.' + error);
            return null;
        }
    },

    update: async function (num_offre, date_validite, indication, num_docs_req, etat, recruteur) {
        let sql_query = "UPDATE offreDemploi SET date_validite= ?, indication= ?, num_docs_req= ?, etat= ?, id_recruteur= ? WHERE num= ?";
        try {
            const result = await db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur, num_offre]);
            if (result.affectedRows > 0) {
                console.log('offreDemploi(num_offre=' + num_offre + ') updated successfully.');
                return true; // updated succeeded
            } else {
                console.log('No offreDemploi(num_offre=' + num_offre + ') found.');
                return false; // update failed
            }
        }
        catch (error) {
            console.log('Error when updating offreDemploi(num_offre=' + num_offre + '): ' + error);
            return false; // update failed
        }
    },

    delete: async function (num_offre) {
        let sql_query = "DELETE FROM offreDemploi WHERE num= ?";
        try {
            const result = await db.query(sql_query, num_offre);
            if (result.affectedRows > 0) {
                console.log('offreDemploi(num_offre=', num_offre, ') deleted successfully.');
                return true; // delete succeeded
            } else {
                console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                return false; // delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting offreDemploi(num_offre=', num_offre, '): ', error);
            return false; // delete failed
        }
    },

    isOfferValid: async function (num_offre) {
        let sql_query = "SELECT date_validite FROM offreDemploi WHERE num_offre = ?";
        try {
            const result = await db.query(sql_query, [num_offre]);
            if (result.length > 0) {
                const date_validite_offer = new Date(result[0].date_validite);
                const currentDate = new Date();
                // Check if date_validite is greater than the current date
                if (date_validite_offer > currentDate) {
                    return true;
                } else {
                    return false;
                }

            } else {
                console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                return false;
            } 
        }
        catch (error) {
            console.log('Error when checking if offreDemploi(num_offre=', num_offre, ') is valid.', error);
            return false;
        }
    },
    
    publishOffer: async function (num_offre) {
        const NEED_OFFER_STATE = 'publié'
        let sql_query = "UPDATE offreDemploi SET etat= ? WHERE num= ?";
        try {
            const result = await db.query(sql_query, [NEED_OFFER_STATE, num_offre]);
            if (result.affectedRows === 1) {
                console.log('offreDemploi(num_offre=', num_offre, ') published successfully.');
                return true;
            } else {
                console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                return false;
            }
        }
        catch (error) {
            console.log('Error when publishing offreDemploi(num_offre=', num_offre, '): ' + error);
            return false;
        }
    },

    // other functions are to be implemented here
}

