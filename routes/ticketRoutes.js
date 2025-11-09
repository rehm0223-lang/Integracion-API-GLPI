const express = require("express");
const router = express.Router();
const { newTicket, listTickets } = require("../controllers/ticketController");

/**
 * @swagger
 * /create-ticket:
 *   post:
 *     summary: Crea un nuevo ticket en GLPI
 *     description: Permite crear un ticket con título, descripción y prioridad.
 *     tags: [Tickets]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *                 example: "Error en el sistema"
 *               description:
 *                 type: string
 *                 example: "No carga el módulo de usuarios"
 *               priority:
 *                 type: integer
 *                 example: 3
 *     responses:
 *       200:
 *         description: Ticket creado correctamente
 *       400:
 *         description: Datos incompletos
 *       500:
 *         description: Error interno del servidor
 */
router.post("/create-ticket", newTicket);

/**
 * @swagger
 * /list-tickets:
 *   get:
 *     summary: Lista todos los tickets de GLPI
 *     description: Retorna un listado de los primeros 50 tickets registrados en GLPI.
 *     tags: [Tickets]
 *     responses:
 *       200:
 *         description: Lista de tickets obtenida correctamente
 *       500:
 *         description: Error al obtener los tickets
 */
router.get("/list-tickets", listTickets);

module.exports = router;
