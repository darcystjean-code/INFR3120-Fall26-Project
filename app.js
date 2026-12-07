
require('dotenv').config();

const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const cookieParser = require('cookie-parser');

// Imports the route files
const indexRoutes = require('./routes/index');
const directoryRoutes = require('./routes/directory');
// imports the activities route file
const activityRoutes = require('./routes/activities');
// Imports the users routes file
const userRoutes = require('./routes/users');
const app = express();

// Connects to MongoDB Atlas using the  dedicated config module
connectDB();

// Sets EJS as the template engine and creates the views folder
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware for parsing URL-encoded form data and JSON payloads
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

//  static files (CSS, images) from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// the route handlers
app.use('/', indexRoutes);
app.use('/directory', directoryRoutes);
app.use('/activities', activityRoutes);
app.use('/users', userRoutes);
// 404 error Fallback handler for unrecognized routes
app.use((req, res) => {
  res.status(404).render('index', {
    title: 'Page Not Found',
    activePage: ''
  });
});

// Start the server on either the cloud host's assigned port or 3000 locally
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});