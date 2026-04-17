import express from "express"
import {getCommentByUserId, getCommentByPublicacionId} from '../controllers/comments.controller.js'
const appCommets = express.Router();
appCommets.use(express.json());

appCommets.get("/get-comment-by-id-user/:id",
    getCommentByUserId
);

appCommets.get("/get-comment-by-id-publicacion/:id",
    getCommentByPublicacionId
);

export {appCommets};