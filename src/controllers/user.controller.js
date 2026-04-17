import { getUsersByNameSvc, getUsersByApellidoSvc, getUsersByRolvc } from "../services/user.service.js";

export const getUsersByName = async (req, res) => {
    try {
        console.log(req.params);
        const {name} = req.params;
        console.log(name);
        
        const result = await getUsersByNameSvc(name);
        return res.status(200).json(result);

    } catch (error) {
        console.error("Error en getUserByName " ,error)
        return res.status(500).send("Server Error")
    }
}

export const getUsersByApellido = async (req, res) => {
    try {
        console.log(req.params);
        
        const {apellido} = req.params;

        const result = await getUsersByApellidoSvc(apellido);
        return res.status(200).json(result);

    } catch (error) {
        console.error("Error en getUsersByApellido " ,error)
        return res.status(500).send("Server Error")
    }
}

export const getUsersByRol = async (req, res) => {
    try {
        const {rol} = req.params;
        const result = await getUsersByRolvc(rol);
        return res.status(200).json(result);

    } catch (error) {
        console.error("Error en getUserByRol " ,error)
        return res.status(500).send("Server Error")
    }
}