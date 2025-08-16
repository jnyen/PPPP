const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.database();

router.post('/', async (req, res) => {
  const { username, password } = req.body;
  try {
    const usersRef = db.ref('users');
    const snapshot = await usersRef.orderByChild('username').equalTo(username).once('value');
    if (snapshot.exists()) {
      let userFound = false;
      snapshot.forEach((childSnapshot) => {
        const user = childSnapshot.val();
        if (user.hashedPassword === password) { // In a real app, hash and compare passwords securely
          userFound = true;
          res.json({ role: user.role, associateId: user.associateId });
          return true; // Stop iterating
        }
      });
      if (!userFound) {
        res.status(401).json({ message: 'Invalid username or password.' });
      }
    } else {
      res.status(401).json({ message: 'Invalid username or password.' });
    }
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'An error occurred during login. Please try again later.' });
  }
});

module.exports = router;
