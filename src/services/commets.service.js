import {mysqlPool} from "../databases/mysql-db.config.js"

export const getCommentByUserIdSvc = async (id) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM comentarios WHERE usuario.id_usuario = ? `
        const [rows] = await conn.execute(sql, [id]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}

export const getCommentByPublicacionIdSvc = async (id) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM comentarios WHERE usuario.id_publicacion = ? `
        const [rows] = await conn.execute(sql, [id]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}