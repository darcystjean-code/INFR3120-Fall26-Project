var express = require('express');
var router = express.Router();
var Activity = require('../models/activity');

// loads activities from mongo Db and displays them in date and starttime order
router.get('/', async function(req, res, next) {
    try {
        var activities = await Activity.find().sort({ date: 1, startTime: 1 });
        res.render('activities', { title: 'Activity Board', activePage: 'activities', activities: activities });
    } catch (error) {
        next(error);
    }
});

// shows the form for posting an activity
router.get('/new', async function(req, res) {
    res.render('activity-form', { title: 'Post an Activity', activePage: 'activities'
    });
    });
// save the submitted activity and return to the activity list

router.post('/', async function(req, res, next) {
    try {
        var activity = new Activity({
            title: req.body.title,
            description: req.body.description,
            date: req.body.date,
            startTime: req.body.startTime,
            duration: req.body.duration,
            location: req.body.location,
            setting: req.body.setting
        });
        await activity.save();
        res.redirect(303, '/activities');
    } catch (error) {
        next(error);
    }
});

module.exports = router;