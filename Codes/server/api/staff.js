const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.database();

router.get('/', async (req, res) => {
  try {
    const staffRef = db.ref('staff');
    const snapshot = await staffRef.once('value');
    res.json(snapshot.val());
  } catch (error) {
    console.error('Error fetching staff:', error);
    res.status(500).send('Error fetching staff');
  }
});

router.delete('/:id', async (req, res) => {
    try {
        const staffId = req.params.id;
        await db.ref(`staff/${staffId}`).remove();
        res.sendStatus(200);
    } catch (error) {
        console.error('Error deleting staff:', error);
        res.status(500).send('Error deleting staff');
    }
});

router.post('/', async (req, res) => {
    try {
        const newStaff = req.body;
        const newStaffRef = await db.ref('staff').push(newStaff);
        res.status(201).json({ id: newStaffRef.key });
    } catch (error) {
        console.error('Error adding staff:', error);
        res.status(500).send('Error adding staff');
    }
});

router.put('/:id', async (req, res) => {
    try {
        const staffId = req.params.id;
        const updatedStaff = req.body;
        await db.ref(`staff/${staffId}`).update(updatedStaff);
        res.sendStatus(200);
    } catch (error) {
        console.error('Error updating staff:', error);
        res.status(500).send('Error updating staff');
    }
});

module.exports = router;
