const { deserialize, MongoDriverError } = require("mongodb");
const swaggerJSDoc = require("swagger-jsdoc");
const swaggerUi = require("swagger-ui-express");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "API de Integración con GLPI",
      version: "1.0.0",
      description:
        "Documentación de la API para interactuar con GLPI (usuarios, tickets, etc.)",
    },
    servers: [
      {
        url: "http://localhost:3000/glpi",
        description: "Servidor local",
      },
    ],
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJSDoc(options);

function swaggerDocs(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log("Swagger disponible");
}

module.exports = { swaggerDocs };
