const router = require('express').Router();
const User = require('../models/User');
const bcrypt = require('bcryptjs');

router.post('/register', async (req, res) => {
  const hash = await bcrypt.hash(req.body.password, 10);
  await User.create({ ...req.body, password: hash });
  res.send('User Registered');
});

router.post('/login', async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) return res.status(400).send('Invalid');
  const ok = await bcrypt.compare(req.body.password, user.password);
  if (!ok) return res.status(400).send('Invalid');
  res.send('Login Success');
});

module.exports = router;
