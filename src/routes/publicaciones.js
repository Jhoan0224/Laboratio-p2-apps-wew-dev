import express from "express"
import {getPublicacionesByUserId} from '../controllers/publicaciones.controller.js'


const appPublics = express.Router();
appPublics.use(express.json());

appPublics.get("/get-publicaciones-by-id-user/:id",
    getPublicacionesByUserId
);

appPublics.get("/get-publicaciones-mejor-calificada",
    getPublicacionesByUserId
);

export {appPublics};