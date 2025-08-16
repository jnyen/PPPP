const express = require('express');
const path = require('path');
const admin = require('firebase-admin');

// API routes
const loginApi = require('./api/login');
const usersApi = require('./api/users');
const studentsApi = require('./api/students');
const staffApi = require('./api/staff');
const guardiansApi = require('./api/guardians');

// Initialize Firebase Admin SDK
const serviceAccount = require('./serviceAccountKey.json');

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  databaseURL: 'https://stcss-database-default-rtdb.firebaseio.com'
});

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, '../client/public')));

// Use API routes
app.use('/api/login', loginApi);
app.use('/api/users', usersApi);
app.use('/api/students', studentsApi);
app.use('/api/staff', staffApi);
app.use('/api/guardians', guardiansApi);

app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});