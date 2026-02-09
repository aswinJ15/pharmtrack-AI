const express = require('express');
const router = express.Router();
const chatController = require('../controllers/chatController');
const auth = require('../middleware/auth');

router.use(auth); // Protect all routes

router.post('/message', chatController.chatWithAI);
router.post('/analyze', chatController.analyzeMedicalHistory);

module.exports = router;