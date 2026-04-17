import {mysqlPool} from "../databases/mysql-db.config.js"

export const getPublicacionesByUserIdSvc = async (id) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM publicaciones p WHERE p.id_usuario = ?`;

        const [rows] = await conn.execute(sql, [id]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}
export const getPublicMEjor = async () => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM publicaciones 
        JOIN calificaciones c on c
        = ?`;

        const [rows] = await conn.execute(sql, [id]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}