var db = require('./db.js');
module.exports = {
    create: async function (id_recruteur, num_offre){
        sql_query = "INSERT INTO gestionOffreDemploi (recruteur, num_offre_demploi) VALUES (?, ?)";
        try {
            const result = await db.query(sql_query, [id_recruteur, num_offre]);
            if (result.affectedRows === 1) {
                console.log('gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ') created successfully.');
                return true; //create succeeded
            } else {
                console.log('Error when creating gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ').');
                return false; //create failed
            }
        }
        catch (error) {
            console.log('Error when creating gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + '): ' + error);
            return false; //create failed
        }
    },

    read: async function (id_recruteur, num_offre) {
        let sql_query = "SELECT * FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        try {
            const result = await db.query(sql_query, [id_recruteur, num_offre]);
            if (result.length === 1) {
                console.log('gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ') found.');
                return result[0];
            } else {
                console.log('No gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ') found.');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + '): ' + error);
            return null;
        }
    },

    readall: async function () {
        let sql_query = "SELECT * FROM gestionOffreDemploi";
        try {
            const result = await db.query(sql_query);
            if (result.length > 0) {
                console.log('gestionOffreDemploi found(readall).');
                return result;
            } else {
                console.log('No gestionOffreDemploi found(readall).');
                return null;
            }
        }
        catch (error) {
            console.log('Error when reading(readall) gestionOffreDemploi.' + error);
            return null;
        }
    },

    update: async function (id_recruteur, num_offre) {
        let sql_query = "UPDATE gestionOffreDemploi SET recruteur= ? WHERE num_offre_demploi= ?";
        try {
            const result = await db.query(sql_query, [id_recruteur, num_offre]);
            if (result.affectedRows === 1) {
                console.log('gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ') updated successfully.');
                return true; //update succeeded
            } else {
                console.log('Error when updating gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ').');
                return false; //update failed
            }
        }
        catch (error) {
            console.log('Error when updating gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + '): ' + error);
            return false; //update failed
        }
    },

    delete: async function (id_recruteur, num_offre) {
        let sql_query = "DELETE FROM gestionOffreDemploi WHERE recruteur= ? AND  num_offre_demploi= ?";
        try {
            const result = await db.query(sql_query, [id_recruteur, num_offre]);
            if (result.affectedRows === 1) {
                console.log('gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ') deleted successfully.');
                return true; //delete succeeded
            } else {
                console.log('Error when deleting gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + ').');
                return false; //delete failed
            }
        }
        catch (error) {
            console.log('Error when deleting gestionOffreDemploi(recruteur=' + id_recruteur + ', num_offre_demploi=' + num_offre + '): ' + error);
            return false; //delete failed
        }
    },    
    // other functions are to be implemented here
}

