const express = require('express');
const router = express.Router();
const {
  createFeedback, getMyFeedbacks, updateFeedback, deleteFeedback
} = require('../controllers/feedbackController');
const { authenticate } = require('../middleware/authMiddleware');

router.post('/', authenticate, createFeedback);
router.get('/my', authenticate, getMyFeedbacks);
router.put('/:id', authenticate, updateFeedback);
router.delete('/:id', authenticate, deleteFeedback);

module.exports = router;