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

async function createUser({
  name,
  realname,
  firstname,
  email,
  password,
  profileId,
  entityId,
}) {
  const sessionToken = await getSessionToken();

  const response = await axios.post(
    `${GLPI_URL}/User`,
    {
      input: {
        name,
        realname,
        firstname,
        email,
        password,
        authtype: 1, // autenticación interna GLPI
        profiles_id: profileId || 4,
        entities_id: entityId || 0,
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

async function getUsers() {
  const sessionToken = await getSessionToken();
  const response = await axios.get(`${GLPI_URL}/User?range=0-50`, {
    headers: {
      "App-Token": APP_TOKEN,
      "Session-Token": sessionToken,
      "Content-Type": "application/json",
    },
  });
  return response.data;
}

async function getProfiles() {
  const sessionToken = await getSessionToken();
  const response = await axios.get(`${GLPI_URL}/Profile`, {
    headers: {
      "App-Token": APP_TOKEN,
      "Session-Token": sessionToken,
      "Content-Type": "application/json",
    },
  });
  return response.data;
}

module.exports = { createUser, getUsers, getProfiles };
