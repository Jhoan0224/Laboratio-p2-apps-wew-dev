import { getPublicacionesByUserIdSvc } from "../services/publcaciones.services.js";

export const getPublicacionesByUserId = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await getPublicacionesByUserIdSvc(id);
        return req.status(200).json(result);

    } catch (error) {
        console.error("Error en getUserByName " ,error)
        return req.status(500).send("Server Error")
    }
}

export const getPublicCalifMejor = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await getPublicacionesByUserIdSvc();
        return req.status(200).json(result);

    } catch (error) {
        console.error("Error en getUserByName " ,error)
        return req.status(500).send("Server Error")
    }
}

