const express = require('express');
const router = express.Router();
const { createMessage, getMessages } = require('../controllers/messageController');
const { protect } = require('../middleware/auth');

router.route('/').post(createMessage).get(protect, getMessages);

module.exports = router;
