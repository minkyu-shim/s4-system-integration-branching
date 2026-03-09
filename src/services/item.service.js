const itemModel = require("../models/item.model");

async function createItem(name) {
  return itemModel.createItem(name);
}

async function getAllItems() {
  return itemModel.getAllItems();
}

async function getItemById(id) {
  return itemModel.getItemById(id);
}

async function updateItem(id, name) {
  return itemModel.updateItem(id, name);
}

async function deleteItem(id) {
  return itemModel.deleteItem(id);
}

module.exports = {
  createItem,
  getAllItems,
  getItemById,
  updateItem,
  deleteItem,
};
