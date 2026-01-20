const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Set EJS as the template engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, 'public')));

// Custom middleware to check working hours
const checkWorkingHours = (req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
    const hour = now.getHours(); // 0-23

    // Check if it's a weekday (Monday to Friday: 1-5) and between 9-17
    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHours = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHours) {
        next(); // Continue to the requested route
    } else {
        res.status(403).render('closed', {
            message: 'Our services are only available during working hours: Monday to Friday, 9:00 AM to 5:00 PM.'
        });
    }
};

// Apply middleware to all routes
app.use(checkWorkingHours);

// Routes
app.get('/', (req, res) => {
    res.render('home', { title: 'Home', activePage: 'home' });
});

app.get('/services', (req, res) => {
    res.render('services', { title: 'Our Services', activePage: 'services' });
});

app.get('/contact', (req, res) => {
    res.render('contact', { title: 'Contact Us', activePage: 'contact' });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
    console.log('Available during working hours: Monday-Friday, 9:00-17:00');
});
