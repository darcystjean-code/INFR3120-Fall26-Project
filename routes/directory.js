
const express = require('express');
const router = express.Router();
const directoryController = require('../controllers/directoryController');

// lists all documents in the collection
router.get('/', directoryController.getAllListings);

// Create routes - display form and process submission
router.get('/add', directoryController.showAddForm);
router.post('/add', directoryController.createListing);

// Update routes - display pre-filled form and save edits
router.get('/edit/:id', directoryController.showEditForm);
router.post('/edit/:id', directoryController.updateListing);

// Delete route - removes document after confirmation
router.post('/delete/:id', directoryController.deleteListing);

module.exports = router;