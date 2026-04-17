import {mysqlPool} from "../databases/mysql-db.config.js"

export const getUsersByNameSvc = async (name) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM usuario WHERE usuario.nombre = ? `
        const [rows] = await conn.execute(sql, [name]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}

export const getUsersByApellidoSvc = async (apellido) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM usuario WHERE usuario.apellido = ? `
        const [rows] = await conn.execute(sql, [apellido]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}

export const getUsersByRolvc = async (rol) => {
    let conn = await mysqlPool.getConnection();
    try {  
        const sql = `SELECT * FROM usuario
            JOIN roles r on r.rol = ?
        `;
        const [rows] = await conn.execute(sql, [rol]);

        return rows;

    } catch (error) {
        throw error;
    } finally {conn?.release()};
}