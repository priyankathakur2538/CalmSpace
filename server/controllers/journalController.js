const Journal = require('../models/Journal');
const User = require('../models/User');

const createEntry = async (req, res) => {
  try {
    const { mood, tags, content, gratitude } = req.body;
    // find or create user by uid/email (simple approach)
    let user = await User.findOne({ email: req.user.email });
    if (!user) {
      user = new User({ name: req.user.email.split('@')[0], email: req.user.email });
      await user.save();
    }
    const entry = new Journal({ user: user._id, mood, tags, content, gratitude });
    await entry.save();
    res.json(entry);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

const getEntries = async (req, res) => {
  try {
    const user = await User.findOne({ email: req.user.email });
    if (!user) return res.json([]);
    const entries = await Journal.find({ user: user._id }).sort({ createdAt: -1 });
    res.json(entries);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

module.exports = { createEntry, getEntries };
