import express from 'express';
import { fileURLToPath } from 'url';
import path from 'path';
import morgan from 'morgan';
import debugLib from 'debug';
import http from 'http';
import "dotenv/config";

// rutas de la API
console.log(process.env.DB_USER);
console.log(process.env.DB_PASS);

import {appUser} from './src/routes/user.js'
import {appCommets} from './src/routes/comments.js'
import {appPublics} from './src/routes/publicaciones.js'

const server = express();
const logger = morgan;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

server.use(express.json());
server.use(express.urlencoded({ extended: false }));

server.get('/', (req, res) => { res.send("ExpressJS server Laboratorio01P02 Vanessa, Jhoan.");});
server.use("", appUser);
server.use("", appCommets);
server.use("", appPublics);

// catch 404 and forward to error handler
server.use(function(req, res) {
    res.status(404).json({
        status: 404,
        method: req.method,
        path: req.originalUrl,
        message: "Ruta no encontrada."
    });
});


const port = process.env.PORT || '3000';
server.set('port', port);
server.listen(port);
server.on('listening', onListening);

function onListening() {
  const addr = server.address();
  const bind = typeof addr === 'string'
    ? 'pipe ' + addr
    : 'port ' + addr.port;
  debug('Listening on ' + bind);
}