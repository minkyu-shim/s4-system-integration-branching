const express = require("express");
const itemService = require("../services/item.service");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const { name } = req.body;

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const item = await itemService.createItem(name);
    return res.status(201).json(item);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/", async (req, res) => {
  try {
    const items = await itemService.getAllItems();
    return res.json(items);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "invalid id" });
    }

    const item = await itemService.getItemById(id);
    if (!item) {
      return res.status(404).json({ message: "item not found" });
    }

    return res.json(item);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);
    const { name } = req.body;

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "invalid id" });
    }

    if (!name) {
      return res.status(400).json({ message: "name is required" });
    }

    const item = await itemService.updateItem(id, name);
    if (!item) {
      return res.status(404).json({ message: "item not found" });
    }

    return res.json(item);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    const id = Number(req.params.id);

    if (Number.isNaN(id)) {
      return res.status(400).json({ message: "invalid id" });
    }

    const item = await itemService.deleteItem(id);
    if (!item) {
      return res.status(404).json({ message: "item not found" });
    }

    return res.json(item);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
});

module.exports = router;
