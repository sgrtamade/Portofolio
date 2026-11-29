const express = require('express');
const router = express.Router();

// GET /api/projects
router.get('/', (req, res) => {
    res.json([
        { id: 1, title: 'Dynamic Portfolio', tech: ['React', 'Node', 'Express'] }
    ]);
});

module.exports = router;