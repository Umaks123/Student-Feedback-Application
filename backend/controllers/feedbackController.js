const Feedback = require('../models/Feedback');

exports.createFeedback = async (req, res, next) => {
  try {
    const { course, rating, message } = req.body;
    const feedback = new Feedback({ student: req.user.id, course, rating, message });
    await feedback.save();
    res.status(201).json(feedback);
  } catch (err) { next(err); }
};

exports.getMyFeedbacks = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = 5;
    const feedbacks = await Feedback.find({ student: req.user.id })
      .populate('course')
      .skip((page - 1) * limit)
      .limit(limit)
      .sort('-createdAt');
    res.json(feedbacks);
  } catch (err) { next(err); }
};

exports.updateFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findOne({ _id: req.params.id, student: req.user.id });
    if (!feedback) return res.status(404).json({ message: 'Feedback not found' });
    feedback.rating = req.body.rating ?? feedback.rating;
    feedback.message = req.body.message ?? feedback.message;
    await feedback.save();
    res.json(feedback);
  } catch (err) { next(err); }
};

exports.deleteFeedback = async (req, res, next) => {
  try {
    const feedback = await Feedback.findOneAndDelete({ _id: req.params.id, student: req.user.id });
    if (!feedback) return res.status(404).json({ message: 'Feedback not found' });
    res.json({ message: 'Feedback deleted' });
  } catch (err) { next(err); }
};