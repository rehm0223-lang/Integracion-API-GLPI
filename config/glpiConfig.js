require("dotenv").config();

module.exports = {
  GLPI_URL: process.env.GLPI_URL,
  APP_TOKEN: process.env.APP_TOKEN,
  GLPI_USER: process.env.GLPI_USER,
  GLPI_PASSWORD: process.env.GLPI_PASSWORD,
};
