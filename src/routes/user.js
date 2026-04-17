import express from "express"
import { getUsersByName, getUsersByApellido, getUsersByRol } from "../controllers/user.controller.js";
const appUser = express.Router();
appUser.use(express.json());

appUser.get("/get-user-by-nombre/:name",
    getUsersByName
);

appUser.get("/get-user-by-apellido/:apellido",
    getUsersByApellido
);

appUser.get("/get-user-by-rol/:rol",
    getUsersByRol
);

export {appUser};