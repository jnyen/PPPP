const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.database();

router.get('/', async (req, res) => {
  try {
    const guardiansRef = db.ref('guardians');
    const snapshot = await guardiansRef.once('value');
    res.json(snapshot.val());
  } catch (error) {
    console.error('Error fetching guardians:', error);
    res.status(500).send('Error fetching guardians');
  }
});

router.delete('/:id', async (req, res) => {
    try {
        const guardianId = req.params.id;
        await db.ref(`guardians/${guardianId}`).remove();
        res.sendStatus(200);
    } catch (error) {
        console.error('Error deleting guardian:', error);
        res.status(500).send('Error deleting guardian');
    }
});

router.post('/', async (req, res) => {
    try {
        const newGuardian = req.body;
        const newGuardianRef = await db.ref('guardians').push(newGuardian);
        res.status(201).json({ id: newGuardianRef.key });
    } catch (error) {
        console.error('Error adding guardian:', error);
        res.status(500).send('Error adding guardian');
    }
});

router.put('/:id', async (req, res) => {
    try {
        const guardianId = req.params.id;
        const updatedGuardian = req.body;
        await db.ref(`guardians/${guardianId}`).update(updatedGuardian);
        res.sendStatus(200);
    } catch (error) {
        console.error('Error updating guardian:', error);
        res.status(500).send('Error updating guardian');
    }
});

module.exports = router;
