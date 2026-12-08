var express = require('express');
var router = express.Router();
var User = require('../models/user');

// loads new user page
router.get('/signup', function(req, res) {
    const cookieExists = Boolean(req.cookies.user_info);
    if (cookieExists === true){
        res.redirect('/')
    } else {
        res.render('register', { title: 'Sign Up', activePage: 'signup', error: ''});
    }
});

// loads user login page
router.get('/login', function(req, res) {
    const cookieExists = Boolean(req.cookies.user_info);
    if (cookieExists === true){
        res.redirect('/')
    } else {
        res.render('login', { title: 'Login', activePage: 'login'});
    }
    
});

// takes data from new user page and adds it to the users database
router.post('/signup', async function(req, res, next) {
    try {
    var user = await User.findOne({ email: req.body.email});
    if(user){
        res.render('register', { title: 'Sign Up', activePage: 'signup', error: 'Email is already in use'});
    } else{
        var user = new User({
        name: req.body.name,
        email: req.body.email,
        password: req.body.password
        });
        await user.save();
        res.redirect(303, '/');
    }
    
  } catch (error) {
    next(error);
  }
}); 

// takes in data from login page, checks if it exists in the database, and if it exists, adds it to the users browser as a cookie
router.post('/login', async function(req, res, next) {
  try {
    var user = await User.findOne({ email: req.body.email, password: req.body.password });
    res.cookie('user_info', user.email);
    res.redirect('/');
  } catch (error) {
    next(error);
  }
});

// deletes the user_info cookie and bring the user back to the home page
router.get('/logout', async function(req, res, next) {
  res.clearCookie('user_info');
  res.redirect('/');
}); 
module.exports = router;