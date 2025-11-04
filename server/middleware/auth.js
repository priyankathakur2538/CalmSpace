// Optional middleware to verify Firebase ID token if using Firebase Auth
const admin = require('firebase-admin');
module.exports = async function (req, res, next) {
  const authHeader = req.header('authorization') || '';
  const match = authHeader.match(/Bearer (.*)/);
  const idToken = match ? match[1] : null;
  if (!idToken) return res.status(401).json({ msg: 'No token, authorization denied' });
  try {
    if (!admin.apps.length) {
      // If admin not initialized, reject
      return res.status(500).json({ msg: 'Firebase admin not initialized on server' });
    }
    const decoded = await admin.auth().verifyIdToken(idToken);
    req.user = { uid: decoded.uid, email: decoded.email };
    next();
  } catch (err) {
    console.error('Token verification error', err);
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
