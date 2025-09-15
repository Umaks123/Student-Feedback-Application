const User = require('../models/User');
const jwt = require('jsonwebtoken');

const validateEmail = email => /\S+@\S+\.\S+/.test(email);
const validatePassword = pass => /^(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/.test(pass);

exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role } = req.body;
    if (!validateEmail(email) || !validatePassword(password)) {
      return res.status(400).json({ message: 'Invalid email or password format.' });
    }
    const user = new User({ name, email, password, role });
    await user.save();
    res.status(201).json({ message: 'User registered successfully.' });
  } catch (err) { next(err); }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || user.isBlocked) return res.status(401).json({ message: 'Invalid credentials or user blocked.' });
    const match = await user.comparePassword(password);
    if (!match) return res.status(401).json({ message: 'Invalid credentials.' });
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, { expiresIn: '2d' });
    res.json({ token, user: { id: user._id, name: user.name, role: user.role, email: user.email } });
  } catch (err) { next(err); }
};