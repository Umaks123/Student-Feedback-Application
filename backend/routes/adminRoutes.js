const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  listStudents,
  blockUnblockStudent,
  deleteStudent,
  getAllFeedbacks,
  exportFeedbackCSV,
  getFeedbackTrends
} = require('../controllers/adminController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/roleMiddleware');

router.get('/dashboard', authenticate, isAdmin, getDashboardStats);
router.get('/students', authenticate, isAdmin, listStudents);
router.put('/students/:id/block', authenticate, isAdmin, blockUnblockStudent);
router.delete('/students/:id', authenticate, isAdmin, deleteStudent);

router.get('/feedbacks', authenticate, isAdmin, getAllFeedbacks);
router.get('/feedbacks/export', authenticate, isAdmin, exportFeedbackCSV);
router.get('/feedbacks/trends', authenticate, isAdmin, getFeedbackTrends);

module.exports = router;