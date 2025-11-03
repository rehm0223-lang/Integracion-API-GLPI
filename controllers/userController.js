const {
  createUser,
  getProfiles,
  getUsers,
} = require("../services/glpiUserService");

async function newUser(req, res) {
  try {
    console.log("datos---> " + req.body);
    const { name, realname, firstname, email, password, profileId, entityId } =
      req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ error: "Faltan datos obligatorios" });
    }

    const user = await createUser({
      name,
      realname,
      firstname,
      email,
      password,
      profileId,
      entityId,
    });

    res.json({
      message: "Usuario creado por GLPI",
      user,
    });
  } catch (error) {
    console.error(
      "Error al crear usuario:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "No se pudo crear el usuario" });
  }
}

async function listUsers(req, res) {
  try {
    const users = await getUsers();
    res.json(users);
  } catch (error) {
    console.error(
      "Error al listar usuarios:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "No se pudieron obtener los usuarios" });
  }
}

async function listProfiles(req, res) {
  try {
    const profiles = await getProfiles();
    res.json(profiles);
  } catch (error) {
    console.error(
      "Error al listar perfiles:",
      error.response?.data || error.message
    );
    res.status(500).json({ error: "No se pudieron obtener los perfiles" });
  }
}

module.exports = { newUser, listProfiles, listUsers };
