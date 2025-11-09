const { createTicket, getTickets } = require("../services/glpiService");

async function newTicket(req, res) {
  try {
    const { title, description, priority } = req.body;
    if (!title || !description) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const ticket = await createTicket({ title, description, priority });

    res.json({
      message: "Ticket creado por GLPI",
      ticket,
    });
  } catch (error) {
    console.error(
      "Error en controlador:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "No se pudo crear el ticket" });
  }
}

async function listTickets(req, res) {
  try {
    const tickets = await getTickets();
    res.json({
      message: "Lista de tickets obtenida con éxito",
      tickets,
    });
  } catch (error) {
    console.error(
      "Error al listar tickets:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "No se pudieron obtener los tickets" });
  }
}

module.exports = { newTicket, listTickets };
