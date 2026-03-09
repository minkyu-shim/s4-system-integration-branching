const pool = require("../db/pool");

async function createItem(name) {
  const result = await pool.query(
    "INSERT INTO items (name) VALUES ($1) RETURNING id, name",
    [name]
  );
  return result.rows[0];
}

async function getAllItems() {
  const result = await pool.query("SELECT id, name FROM items ORDER BY id ASC");
  return result.rows;
}

async function getItemById(id) {
  const result = await pool.query("SELECT id, name FROM items WHERE id = $1", [
    id,
  ]);
  return result.rows[0] || null;
}

async function updateItem(id, name) {
  const result = await pool.query(
    "UPDATE items SET name = $1 WHERE id = $2 RETURNING id, name",
    [name, id]
  );
  return result.rows[0] || null;
}

async function deleteItem(id) {
  const result = await pool.query(
    "DELETE FROM items WHERE id = $1 RETURNING id, name",
    [id]
  );
  return result.rows[0] || null;
}

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
