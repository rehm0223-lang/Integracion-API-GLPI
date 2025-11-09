const axios = require("axios");
const {
  GLPI_URL,
  APP_TOKEN,
  GLPI_USER,
  GLPI_PASSWORD,
} = require("../config/glpiConfig");

async function getSessionToken() {
  const response = await axios.get(`${GLPI_URL}initSession`, {
    headers: {
      Authorization:
        "Basic " +
        Buffer.from(`${GLPI_USER}:${GLPI_PASSWORD}`).toString("base64"),
      "App-token": APP_TOKEN,
      "Content-Type": "application/json",
    },
  });
  return response.data.session_token;
}

async function createTicket({ title, description, priority }) {
  const sessionToken = await getSessionToken();
  const response = await axios.post(
    `${GLPI_URL}/Ticket`,
    {
      input: {
        name: title,
        content: description,
        priority: priority || 2,
      },
    },
    {
      headers: {
        "App-Token": APP_TOKEN,
        "Session-Token": sessionToken,
        "Content-Type": "application/json",
      },
    }
  );
  return response.data;
}

async function getTickets() {
  const sessionToken = await getSessionToken();
  const response = await axios.get(`${GLPI_URL}/Ticket?range=0-50`, {
    headers: {
      "App-Token": APP_TOKEN,
      "Session-Token": sessionToken,
      "Content-Type": "application/json",
    },
  });
  return response.data;
}

module.exports = { createTicket, getTickets };
