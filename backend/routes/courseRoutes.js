const express = require('express');
const router = express.Router();
const {
  getCourses, createCourse, updateCourse, deleteCourse
} = require('../controllers/courseController');
const { authenticate } = require('../middleware/authMiddleware');
const { isAdmin } = require('../middleware/roleMiddleware');

router.get('/', authenticate, getCourses);
router.post('/', authenticate, isAdmin, createCourse);
router.put('/:id', authenticate, isAdmin, updateCourse);
router.delete('/:id', authenticate, isAdmin, deleteCourse);

module.exports = router;