async function getDashboardData() {
    const response = await fetch('/api/dashboard');
    return await response.json();
}

async function getUsers() {
    const response = await fetch('/api/users');
    return await response.json();
}

async function deleteUser(userId) {
    const response = await fetch(`/api/users/${userId}`, { method: 'DELETE' });
    return response.ok;
}

async function addUser(userData) {
    const response = await fetch('/api/users', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });
    return response;
}

async function updateUser(userId, userData) {
    const response = await fetch(`/api/users/${userId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(userData)
    });
    return response.ok;
}

async function getStudents() {
    const response = await fetch('/api/students');
    return await response.json();
}

async function deleteStudent(studentId) {
    const response = await fetch(`/api/students/${studentId}`, { method: 'DELETE' });
    return response.ok;
}

async function addStudent(studentData) {
    const response = await fetch('/api/students', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(studentData)
    });
    return response;
}

async function updateStudent(studentId, studentData) {
    const response = await fetch(`/api/students/${studentId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(studentData)
    });
    return response.ok;
}

async function getStaff() {
    const response = await fetch('/api/staff');
    return await response.json();
}

async function deleteStaff(staffId) {
    const response = await fetch(`/api/staff/${staffId}`, { method: 'DELETE' });
    return response.ok;
}

async function addStaff(staffData) {
    const response = await fetch('/api/staff', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(staffData)
    });
    return response;
}

async function updateStaff(staffId, staffData) {
    const response = await fetch(`/api/staff/${staffId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(staffData)
    });
    return response.ok;
}

async function getGuardians() {
    const response = await fetch('/api/guardians');
    return await response.json();
}

async function deleteGuardian(guardianId) {
    const response = await fetch(`/api/guardians/${guardianId}`, { method: 'DELETE' });
    return response.ok;
}

async function addGuardian(guardianData) {
    const response = await fetch('/api/guardians', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(guardianData)
    });
    return response;
}

async function updateGuardian(guardianId, guardianData) {
    const response = await fetch(`/api/guardians/${guardianId}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(guardianData)
    });
    return response.ok;
}

async function getClasses() {
    const response = await fetch('/api/classes');
    return await response.json();
}
