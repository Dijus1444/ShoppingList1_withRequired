const express = require('express');
const mongoose = require('./connector');
const Item = require('./spec');

const app = express();
app.use(express.json());


// CREATE
app.post("/spec", (req, res) => {
  const { name, quantity = 1, category } = req.body;

  if (quantity < 1) {
    console.log("Quantity must be >= 1");
    return res.status(400).json({ error: "Quantity must be >= 1" });
  }

  if (!name || !quantity || !category) {
    console.log("All fields (name, quantity, category) are required");
    return res.status(400).json({ 
      error: "All fields (name, quantity, category) are required" 
    });
  }


  const newItem = new Item({ name, quantity, category });
  newItem.save()
    .then(data => {
      console.log("New item successfully added:", data.name);
      res.status(201).json({ message: "Item created", data });
    })
    .catch(err => {
      console.log("Error creating item:", err.message);
      res.status(500).json({ error: "Internal server error" });
    });
});


// READ ALL
app.get("/allspecs", (req, res) => {
  Item.find()
    .then(items => res.status(200).json({ data: items }))
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: "Internal server error" });
    });
});


// READ BY ID
app.get("/spec/:id", (req, res) => {
  Item.findById(req.params.id)
    .then(item => {
      if (!item) return res.status(404).json({ error: "Item not found" });
      res.status(200).json({ data: item });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: "Internal server error" });
    });
});


// UPDATE
app.put("/spec/:id", (req, res) => {
  const { name, quantity, category } = req.body;

  if (quantity !== undefined && quantity < 1) {
    console.log("Quantity must be >= 1");
    return res.status(400).json({ error: "Quantity must be >= 1"});
  }

  Item.findById(req.params.id)
    .then(item => {
      if (!item) return res.status(404).json({ error: "Item not found" });

      if (name !== undefined) item.name = name;
      if (quantity !== undefined) item.quantity = quantity;
      if (category !== undefined) item.category = category;

      return item.save();
    })
    .then(updated => {
      console.log(`Item updated: ${updated.name}`);
      res.status(200).json({ message: "Item updated", data: updated });
    })
    .catch(err => {
      console.log("Update error:", err.message);
      res.status(500).json({ error: "Internal server error" });
    });
});


// DELETE
app.delete("/spec/:id", (req, res) => {
  Item.findByIdAndDelete(req.params.id)
    .then(deleted => {
      if (!deleted) return res.status(404).json({ error: "Item not found" });
      console.log(`Deleted item: ${deleted.name}`);
      res.status(200).json({ message: "Item deleted", data: deleted });
    })
    .catch(err => {
      console.log(err);
      res.status(500).json({ error: "Internal server error" });
    });
});

const PORT = 8080;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));