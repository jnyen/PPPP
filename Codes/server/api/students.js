const express = require('express');
const router = express.Router();
const admin = require('firebase-admin');
const db = admin.database();

router.get('/', async (req, res) => {
  try {
    const studentsRef = db.ref('students');
    const snapshot = await studentsRef.once('value');
    res.json(snapshot.val());
  } catch (error) {
    console.error('Error fetching students:', error);
    res.status(500).send('Error fetching students');
  }
});

router.delete('/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        await db.ref(`students/${studentId}`).remove();
        res.sendStatus(200);
    } catch (error) {
        console.error('Error deleting student:', error);
        res.status(500).send('Error deleting student');
    }
});

router.post('/', async (req, res) => {
    try {
        const newStudent = req.body;
        const newStudentRef = await db.ref('students').push(newStudent);
        res.status(201).json({ id: newStudentRef.key });
    } catch (error) {
        console.error('Error adding student:', error);
        res.status(500).send('Error adding student');
    }
});

router.put('/:id', async (req, res) => {
    try {
        const studentId = req.params.id;
        const updatedStudent = req.body;
        await db.ref(`students/${studentId}`).update(updatedStudent);
        res.sendStatus(200);
    } catch (error) {
        console.error('Error updating student:', error);
        res.status(500).send('Error updating student');
    }
});

module.exports = router;
