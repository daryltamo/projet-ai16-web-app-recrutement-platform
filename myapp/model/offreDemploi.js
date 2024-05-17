var db = require('./db.js');

module.exports = {

    create: async function (date_validite, indication, num_docs_req, etat, recruteur) {
        let sql_query = "INSERT INTO offreDemploi (date_validite, indication, num_docs_req, etat, id_recruteur) VALUES (?, ?, ?, ?, ?)";
        try {
            const result = await db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur]);
            if (result.affectedRows === 1) {
                console.log('Job offer created successfully with ID ', result.insertId, '.');
                return result.insertId
            } else {
                console.error('Error when creating job offer.');
                return null;
            }
        }
        catch (error) {
            console.error('Error when creating job Offer.', error);
            return null;
        }
    },

    read: async function (num_offre) {
        let sql_query = "SELECT * FROM offreDemploi WHERE num= ?";
        try {
            const result = await db.query(sql_query, num_offre);
            if (result.length > 0) {
                return result[0];
            } else {
                console.error('No job offer found with the given num_offre.');
                return null;
            }
        }
        catch (error) {
            console.error('Error when reading job Offer.', error);
            return null;
        }
    },

    readall: async function () {
        let sql_query = "SELECT * FROM offreDemploi";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                return result[0];
            } else {
                console.error('No job offer found with the given num_offre.');
                return null;
            }
        }
        catch (error) {
            console.error('Error when reading all job offers.', error);
            return null;
        }
    },

    update: async function (num_offre, date_validite, indication, num_docs_req, etat, recruteur) {
        let sql_query = "UPDATE offreDemploi SET date_validite= ?, indication= ?, num_docs_req= ?, etat= ?, id_recruteur= ? WHERE num= ?";
        try {
            updated_offer = await db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur, num_offre]);
            return updated_offer;
        }
        catch (error) {
            console.error('Error when updating job Offer.', error);
            return null;
        }
    },

    delete: async function (num_offre) {
        let sql_query = "DELETE FROM offreDemploi WHERE num= ?";
        try {
            deleted_offer = await db.query(sql_query, num_offre);
        }
        catch (error) {
            console.error('Error when deleting job offer.', error);
            return null;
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
                console.error('No job offer found with the given num_offre.');
                return false;
            } 
        }
        catch (error) {
            console.error('Error when checking if job offer is valid.');
            return false;
        }
    },
    
    publishOffer: async function (num_offre) {
        const NEED_OFFER_STATE = 'publié'
        let sql_query = "UPDATE offreDemploi SET etat= ? WHERE num= ?";
        try {
            const result = await db.query(sql_query, [NEED_OFFER_STATE, num_offre]);
            if (result.affectedRows > 0) {
                console.log('Job offer published successfully.');
                return true;
            } else {
                console.error('No job offer found with the given num_offre.');
                return false;
            }
        }
        catch (error) {
            console.error('Error when publishing offer.', error);
            return false;
        }
    },

    // other functions are to be implemented here
}