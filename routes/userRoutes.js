const express = require("express");
const router = express.Router();
const {
  newUser,
  listUsers,
  listProfiles,
} = require("../controllers/userController");

/**
 * @swagger
 * /create-user:
 *   post:
 *     summary: Crea un nuevo usuario en GLPI
 *     description: Registra un usuario en GLPI usando la API.
 *     tags: [Usuarios]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *                 example: "rafa"
 *               realname:
 *                 type: string
 *                 example: "Pérez"
 *               firstname:
 *                 type: string
 *                 example: "Rafael"
 *               email:
 *                 type: string
 *                 example: "rafa@example.com"
 *               password:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: Usuario creado exitosamente
 *       400:
 *         description: Faltan datos obligatorios
 *       500:
 *         description: Error interno del servidor
 */
router.post("/create-user", newUser);

/**
 * @swagger
 * /list-users:
 *   get:
 *     summary: Lista todos los usuarios GLPI
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de usuarios
 */
router.get("/list-users", listUsers);

/**
 * @swagger
 * /list-profiles:
 *   get:
 *     summary: Lista los perfiles GLPI
 *     tags: [Usuarios]
 *     responses:
 *       200:
 *         description: Lista de perfiles
 */
router.get("/list-profiles", listProfiles);

module.exports = router;
