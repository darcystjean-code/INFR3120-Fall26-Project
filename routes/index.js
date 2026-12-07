
const express = require('express');
const router = express.Router();
const Activity = require('../models/activity');
const cookieParser = require('cookie-parser');

// - Render the  landing page with  live count of directory entries
router.get('/', async (req, res) => {
  try {
    const cookieExists = Boolean(req.cookies.user_info);
    const totalActivities = await Activity.countDocuments();
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalActivities,
      cookieExists
    });
  } catch (error) {
    res.render('index', {
      title: 'Home',
      activePage: 'home',
      totalActivities: 0,
      cookieExists
    });
  }
});

module.exports = router;