const User = require('../models/User');
const Feedback = require('../models/Feedback');
const Course = require('../models/Course');
const { exportToCSV } = require('../utils/csvExport');

exports.getDashboardStats = async (req, res, next) => {
  try {
    const feedbackCount = await Feedback.countDocuments();
    const studentCount = await User.countDocuments({ role: 'student' });
    res.json({ feedbackCount, studentCount });
  } catch (err) { next(err); }
};

exports.listStudents = async (req, res, next) => {
  try {
    const students = await User.find({ role: 'student' }).select('-password');
    res.json(students);
  } catch (err) { next(err); }
};

exports.blockUnblockStudent = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user || user.role !== 'student') return res.status(404).json({ message: 'User not found' });
    user.isBlocked = !user.isBlocked;
    await user.save();
    res.json({ message: user.isBlocked ? 'Blocked' : 'Unblocked' });
  } catch (err) { next(err); }
};

exports.deleteStudent = async (req, res, next) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) { next(err); }
};

exports.getAllFeedbacks = async (req, res, next) => {
  try {
    const { course, rating, student } = req.query;
    const filter = {};
    if (course) filter.course = course;
    if (rating) filter.rating = rating;
    if (student) filter.student = student;
    const feedbacks = await Feedback.find(filter).populate('student course');
    res.json(feedbacks);
  } catch (err) { next(err); }
};

exports.exportFeedbackCSV = async (req, res, next) => {
  try {
    const feedbacks = await Feedback.find().populate('student course');
    const csv = exportToCSV(feedbacks); // Assume this returns a CSV string
    res.header('Content-Type', 'text/csv');
    res.attachment('feedbacks.csv');
    res.send(csv);
  } catch (err) { next(err); }
};

exports.getFeedbackTrends = async (req, res, next) => {
  try {
    const trends = await Feedback.aggregate([
      { $group: { _id: "$course", avgRating: { $avg: "$rating" }, count: { $sum: 1 } } }
    ]);
    const courses = await Course.find();
    res.json({ trends, courses });
  } catch (err) { next(err); }
};