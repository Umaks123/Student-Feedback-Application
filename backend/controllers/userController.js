const User = require('../models/User');
const bcrypt = require('bcrypt');

exports.getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (err) { next(err); }
};

exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, dob, address, profilePic } = req.body;
    const user = await User.findByIdAndUpdate(req.user.id, { name, phone, dob, address, profilePic }, { new: true }).select('-password');
    res.json(user);
  } catch (err) { next(err); }
};

exports.changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user.id);
    if (!await user.comparePassword(currentPassword)) return res.status(401).json({ message: 'Current password is incorrect.' });
    user.password = newPassword;
    await user.save();
    res.json({ message: 'Password changed successfully.' });
  } catch (err) { next(err); }
};