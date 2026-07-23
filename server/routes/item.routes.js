const express = require('express');
const router = express.Router();
const Item = require('../models/Item');

// GET /api/items - List all items
router.get('/', async (req, res) => {
  try {
    const items = await Item.find().sort({ _id: -1 });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch items.' });
  }
});

// GET /api/items/:id - Get single item
router.get('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found.' });
    res.json(item);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.status(500).json({ error: 'Failed to fetch item.' });
  }
});

// POST /api/items - Create item
router.post('/', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof description !== 'string'
    ) {
      return res.status(400).json({ error: 'Invalid input.' });
    }

    const item = new Item({
      title: title.trim(),
      description: description.trim(),
    });

    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create item.' });
  }
});

// PUT /api/items/:id - Update item
router.put('/:id', async (req, res) => {
  try {
    const { title, description } = req.body;
    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof description !== 'string'
    ) {
      return res.status(400).json({ error: 'Invalid input.' });
    }

    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found.' });

    item.title = title.trim();
    item.description = description.trim();
    await item.save();
    res.json(item);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.status(500).json({ error: 'Failed to update item.' });
  }
});

// DELETE /api/items/:id - Delete item
router.delete('/:id', async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ error: 'Item not found.' });

    await item.deleteOne();
    res.json({ success: true });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Item not found.' });
    }
    res.status(500).json({ error: 'Failed to delete item.' });
  }
});

module.exports = router;