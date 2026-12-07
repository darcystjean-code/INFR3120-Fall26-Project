
const express = require('express');
const router = express.Router();
const Activity = require('../models/activity');

// - Render the  landing page with  live count of directory entries
router.get('/', async (req, res) => {
  try {
    const totalActivities = await Activity.countDocuments();
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalActivities
    });
  } catch (error) {
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalActivities: 0
    });
  }
});

module.exports = router;