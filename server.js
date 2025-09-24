// Dependencies
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const app = express();
const PORT = process.env.PORT || 3000;

// Import the Mongoose model
const Plant = require('./models/plant');

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride('_method'));
app.set('view engine', 'ejs');

// Database Connection
mongoose.connect(process.env.MONGODB_URI)
    .then(() => console.log('Connected to MongoDB'))
    .catch(err => console.error('Could not connect to MongoDB:', err));

// Routes

// GET /plants - Index Route (Read all)
app.get('/plants', async (req, res) => {
    try {
        const plants = await Plant.find({});
        res.render('index', { plants });
    } catch (err) {
        res.status(500).send('Error fetching plants.');
    }
});

// GET /plants/new - New Route (Show form to create)
app.get('/plants/new', (req, res) => {
    res.render('new');
});

// POST /plants - Create Route (Handle form submission)
app.post('/plants', async (req, res) => {
    try {
        await Plant.create(req.body);
        res.redirect('/plants');
    } catch (err) {
        res.status(500).send('Error creating plant.');
    }
});

// GET /plants/:id - Show Route (Read one)
app.get('/plants/:id', async (req, res) => {
    try {
        const plant = await Plant.findById(req.params.id);
        if (!plant) return res.status(404).send('Plant not found.');
        res.render('show', { plant });
    } catch (err) {
        res.status(500).send('Error fetching plant.');
    }
});

// GET /plants/:id/edit - Edit Route (Show form to edit)
app.get('/plants/:id/edit', async (req, res) => {
    try {
        const plant = await Plant.findById(req.params.id);
        if (!plant) return res.status(404).send('Plant not found.');
        res.render('edit', { plant });
    } catch (err) {
        res.status(500).send('Error fetching plant for edit.');
    }
});

// PUT /plants/:id - Update Route (Handle form submission)
app.put('/plants/:id', async (req, res) => {
    try {
        await Plant.findByIdAndUpdate(req.params.id, req.body);
        res.redirect(`/plants/${req.params.id}`);
    } catch (err) {
        res.status(500).send('Error updating plant.');
    }
});

// DELETE /plants/:id - Destroy Route (Delete)
app.delete('/plants/:id', async (req, res) => {
    try {
        await Plant.findByIdAndDelete(req.params.id);
        res.redirect('/plants');
    } catch (err) {
        res.status(500).send('Error deleting plant.');
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});