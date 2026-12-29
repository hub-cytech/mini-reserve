const db = require('../db');

const query = (sql, params = []) => {
    return new Promise((resolve, reject) => {
        db.query(sql, params, (error, results) => {
            if (error) {
                reject(error);
                return;
            }

            resolve(results);
        });
    });
};

const withTransaction = async (work) => {
    const connection = await db.promise().getConnection();

    try {
        await connection.beginTransaction();
        const txQuery = async (sql, params = []) => {
            const [results] = await connection.query(sql, params);
            return results;
        };
        const result = await work(txQuery);
        await connection.commit();
        return result;
    } catch (error) {
        try {
            await connection.rollback();
        } catch {
            // Conserver l'erreur d'origine si le rollback échoue aussi.
        }
        throw error;
    } finally {
        connection.release();
    }
};

module.exports = { query, withTransaction };
