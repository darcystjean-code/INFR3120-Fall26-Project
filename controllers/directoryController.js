const Listing = require('../models/Listing');

// READ: Display all listings from MongoDB (with optional search/category filter)
exports.getAllListings = async (req, res) => {
  try {
    const { search, category } = req.query;
    const query = {};

    // Filter by category if selected
    if (category && category !== 'All') {
      query.category = category;
    }

    // Case-insensitive search across service name, provider, or location
    if (search && search.trim() !== '') {
      query.$or = [
        { serviceName: { $regex: search.trim(), $options: 'i' } },
        { providerName: { $regex: search.trim(), $options: 'i' } },
        { location: { $regex: search.trim(), $options: 'i' } }
      ];
    }

    // Fetch matching documents sorted newest first
    const listings = await Listing.find(query).sort({ createdAt: -1 });

    res.render('directory/list', {
      title: 'IT Services Directory',
      activePage: 'directory',
      listings,
      search: search || '',
      selectedCategory: category || 'All'
    });
  } catch (error) {
    console.error('Error fetching listings:', error);
    res.status(500).send('Unable to load directory listings.');
  }
};

// CREATE (GET): Render the blank Add Listing form
exports.showAddForm = (req, res) => {
  res.render('directory/add', {
    title: 'Add New Listing',
    activePage: 'add',
    error: null
  });
};

// CREATE (POST): Save a new listing document into MongoDB
exports.createListing = async (req, res) => {
  try {
    const {
      serviceName,
      category,
      providerName,
      location,
      hourlyRate,
      contactEmail,
      availability,
      description
    } = req.body;

    // Create and persist new Mongoose document
    await Listing.create({
      serviceName,
      category,
      providerName,
      location,
      hourlyRate,
      contactEmail,
      availability,
      description
    });

    // Redirect back to the public directory list
    res.redirect('/directory');
  } catch (error) {
    console.error('Error creating listing:', error);
    res.status(400).render('directory/add', {
      title: 'Add New Listing',
      activePage: 'add',
      error: 'Please fill out all required fields with valid information.'
    });
  }
};

// UPDATE: Find an existing listing by ID and populate the Edit form
exports.showEditForm = async (req, res) => {
  try {
    const listing = await Listing.findById(req.params.id);
    if (!listing) {
      return res.redirect('/directory');
    }

    res.render('directory/edit', {
      title: 'Edit Listing',
      activePage: 'directory',
      listing,
      error: null
    });
  } catch (error) {
    console.error('Error loading listing for edit:', error);
    res.redirect('/directory');
  }
};

// UPDATE: Update the listing document in MongoDB
exports.updateListing = async (req, res) => {
  try {
    const {
      serviceName,
      category,
      providerName,
      location,
      hourlyRate,
      contactEmail,
      availability,
      description
    } = req.body;

    // Update record by MongoDB _id with schema validation enabled
    await Listing.findByIdAndUpdate(
      req.params.id,
      {
        serviceName,
        category,
        providerName,
        location,
        hourlyRate,
        contactEmail,
        availability,
        description
      },
      { runValidators: true }
    );

    res.redirect('/directory');
  } catch (error) {
    console.error('Error updating listing:', error);
    res.redirect('/directory');
  }
};

// DELETE: Permanently delete a listing after user confirms
exports.deleteListing = async (req, res) => {
  try {
    await Listing.findByIdAndDelete(req.params.id);
    res.redirect('/directory');
  } catch (error) {
    console.error('Error deleting listing:', error);
    res.redirect('/directory');
  }
};