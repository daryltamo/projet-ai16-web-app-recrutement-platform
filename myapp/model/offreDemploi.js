

var db = require('./db.js');

module.exports = {
    create: async function (num_offre, date_validite, indication, num_docs_req, etat, id_recruteur, callback) {
        let sql_query = "INSERT INTO offreDemploi (num, date_validite, indication, num_docs_req, etat, id_recruteur) VALUES (?, ?, ?, ?, ?, ?)";
        db.query(sql_query, [num_offre, date_validite, indication, num_docs_req, etat, id_recruteur], function (err, result) {
            if (err) {
                console.log('Error when creating offreDemploi: ' + err);
                callback(false);
                return;
            } else {
                if (result.affectedRows > 0) {
                    console.log('offreDemploi created successfully.');
                    callback(true);
                } else {
                    console.log('No offreDemploi created.');
                    callback(false);
                }
            }
        });
    },

    read: function (num_offre, callback) {
        let sql_query = "SELECT * FROM offreDemploi WHERE num= ?";
        db.query(sql_query, num_offre, function (err, result) {
            if (err) {
                console.log('Error when reading offreDemploi(num_offre=', num_offre, '): ' + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log('offreDemploi(num_offre=', num_offre, ') found.');
                    callback(result);
                } else {
                    console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                    callback(null);
                }
            }
        });
    },

    readall:function (callback) {
        let sql_query = "SELECT * FROM offreDemploi";
        db.query(sql_query, function (err, result) {
            if (err) {
                console.log('Error when reading all offresDemploi: ' + err);
                callback(null);
            } else {
                if (result.length > 0) {
                    console.log('offresDemploi found.');
                    callback(result);
                } else {
                    console.log('No offresDemploi found.');
                    callback(null);
                }
            }
        });
    },

    update:function (num_offre, date_validite, indication, num_docs_req, etat, recruteur, callback) {
        let sql_query = "UPDATE offreDemploi SET date_validite= ?, indication= ?, num_docs_req= ?, etat= ?, id_recruteur= ? WHERE num= ?";
        db.query(sql_query, [date_validite, indication, num_docs_req, etat, recruteur, num_offre], function (err, result) {
            if (err) {
                console.log('Error when updating offreDemploi(num_offre=', num_offre, '): ' + err);
                callback(false);
                return;
            } else {
                if (result.affectedRows > 0) {
                    console.log('offreDemploi(num_offre=', num_offre, ') updated successfully.');
                    callback(true);
                } else {
                    console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                    callback(false);
                }
            }
        });
    },

    delete: function (num_offre, callback) {
        let sql_query = "DELETE FROM offreDemploi WHERE num= ?";
        db.query(sql_query, num_offre
        , function (err, result) {
            if (err) {
                console.log('Error when deleting offreDemploi(num_offre=', num_offre, '): ' + err);
                callback(false);
                return;
            } else {
                if (result.affectedRows > 0) {
                    console.log('offreDemploi(num_offre=', num_offre, ') deleted successfully.');
                    callback(true);
                } else {
                    console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                    callback(false);
                }
            }
        });
    },

    isOfferValid: function (num_offre, callback) {
        let sql_query = "SELECT date_validite FROM offreDemploi WHERE num_offre = ?";
        db.query(sql_query, [num_offre], function (err, result) {
            if (err) {
                console.log('Error when checking validity of offreDemploi(num_offre=', num_offre, '): ' + err);
                return false;
            } else {
                if (result.length > 0) {
                    const date_validite_offer = new Date(result[0].date_validite);
                    const currentDate = new Date();
                    // Check if date_validite is greater than the current date
                    if (date_validite_offer > currentDate) {
                        callback(true);
                    } else {
                        callback(false);
                    }
                } else {
                    console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                    callback(false);
                }
            }
        });
    },
    
    publishOffer: function (num_offre, callback) {
        const NEED_OFFER_STATE = 'publié'
        let sql_query = "UPDATE offreDemploi SET etat= ? WHERE num= ?";
        db.query(sql_query, [NEED_OFFER_STATE, num_offre], function (err, result) {
            if (err) {
                console.log('Error when publishing offreDemploi(num_offre=', num_offre, '): ' + err);
                callback(false);
            } else {
                if (result.affectedRows > 0) {
                    console.log('offreDemploi(num_offre=', num_offre, ') published successfully.');
                    callback(true);
                } else {
                    console.log('No offreDemploi(num_offre=', num_offre, ') found.');
                    callback(false);
                }
            }
        });
    },

    // other functions are to be implemented here
}

