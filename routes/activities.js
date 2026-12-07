var express = require('express');
var router = express.Router();
var Activity = require('../models/activity');
const directoryController = require('../controllers/directoryController');

// loads activities from mongo Db and displays them in date and starttime order
router.get('/', async function(req, res, next) {
    const cookieExists = Boolean(req.cookies.user_info);
    try {
        var activities = await Activity.find().sort({ date: 1, startTime: 1 });
        res.render('activities', { title: 'Activity Board', activePage: 'activities', activities: activities, cookieExists });
    } catch (error) {
        next(error);
    }
});

// shows the form for posting an activity
router.get('/new', async function(req, res) {
    const cookieExists = Boolean(req.cookies.user_info);
    if (cookieExists === false){
        res.redirect('/');
    }else{
        res.render('activity-form', { title: 'Post an Activity', activePage: 'activities', cookieExists
    });
    }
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

// Delete route - removes document after confirmation
router.post('/delete/:id', directoryController.deleteListing);

// Update routes - display pre-filled form and save edits
router.get('/edit/:id', directoryController.showEditForm);
router.post('/edit/:id', directoryController.updateListing);

module.exports = router;