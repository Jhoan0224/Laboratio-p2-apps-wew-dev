import { getCommentByPublicacionIdSvc, getCommentByUserIdSvc } from "../services/commets.service.js";


export const getCommentByUserId = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await getCommentByUserIdSvc(id);
        return req.status(200).json(result);

    } catch (error) {
        console.error("Error en getCommentByUserId " ,error)
        return req.status(500).send("Server Error")
    }
}

export const getCommentByPublicacionId = async (req, res) => {
    try {
        const {id} = req.params;
        const result = await getCommentByPublicacionIdSvc(id);
        return req.status(200).json(result);

    } catch (error) {
        console.error("Error en getCommentByUserId " ,error)
        return req.status(500).send("Server Error")
    }
}
