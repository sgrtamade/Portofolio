const express = require('express');
const router = express.Router();

// GET /api/profile
router.get('/', (req, res) => {
    res.json({
        brandName: 'DEV.FOLIO',
        availability: '● Available for freelance & full-time roles',
        headline: 'Building interactive web experiences with precision.',
        bio: 'Full-stack developer specializing in React, Node.js, and custom frontend architecture.',
        socials: {
            github: 'https://github.com',
            linkedin: 'https://linkedin.com',
            email: 'hello@example.com'
        }
    });
});

module.exports = router;