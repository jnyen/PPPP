const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.database();

router.get('/', async (req, res) => {
  try {
    const usersRef = db.ref('users');
    const snapshot = await usersRef.once('value');
    res.json(snapshot.val());
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).send('Error fetching users');
  }
});

router.delete('/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        await db.ref(`users/${userId}`).remove();
        res.sendStatus(200);
    } catch (error) {
        console.error('Error deleting user:', error);
        res.status(500).send('Error deleting user');
    }
});

router.post('/', async (req, res) => {
    try {
        const newUser = req.body;
        const newUserRef = await db.ref('users').push(newUser);
        res.status(201).json({ id: newUserRef.key });
    } catch (error) {
        console.error('Error adding user:', error);
        res.status(500).send('Error adding user');
    }
});

router.put('/:id', async (req, res) => {
    try {
        const userId = req.params.id;
        const updatedUser = req.body;
        await db.ref(`users/${userId}`).update(updatedUser);
        res.sendStatus(200);
    } catch (error) {
        console.error('Error updating user:', error);
        res.status(500).send('Error updating user');
    }
});

module.exports = router;
