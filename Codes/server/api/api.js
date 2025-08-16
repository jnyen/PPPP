  19         headers: {
    20             'Content-Type': 'application/json'
    21         },
    22         body: JSON.stringify(userData)
    23     });
    24     return response;
    25 }
    26
    27 async function updateUser(userId, userData) {
    28     const response = await fetch(`/api/users/${userId}`, {
    29         method: 'PUT',
    30         headers: {
    31             'Content-Type': 'application/json'
    32         },
    33         body: JSON.stringify(userData)
    34     });
    35     return response.ok;
    36 }
    37
    38 async function getStudents() {
    39     const response = await fetch('/api/students');
    40     return await response.json();
    41 }
    42
    43 async function deleteStudent(studentId) {
    44     const response = await fetch(`/api/students/${studentId}`, { method: 'DELETE' });
    45     return response.ok;
    46 }
    47
    48 async function addStudent(studentData) {
    49     const response = await fetch('/api/students', {
    50         method: 'POST',
    51         headers: {
    52             'Content-Type': 'application/json'
    53         },
    54         body: JSON.stringify(studentData)
    55     });
    56     return response;
    57 }
    58
    59 async function updateStudent(studentId, studentData) {
    60     const response = await fetch(`/api/students/${studentId}`, {
    61         method: 'PUT',
    62         headers: {
    63             'Content-Type': 'application/json'
    64         },
    65         body: JSON.stringify(studentData)
    66     });
    67     return response.ok;
    68 }
    69
    70 async function getStaff() {
    71     const response = await fetch('/api/staff');
    72     return await response.json();
    73 }
    74
    75 async function deleteStaff(staffId) {
    76     const response = await fetch(`/api/staff/${staffId}`, { method: 'DELETE' });
    77     return response.ok;
    78 }
    79
    80 async function addStaff(staffData) {
    81     const response = await fetch('/api/staff', {
    82         method: 'POST',
    83         headers: {
    84             'Content-Type': 'application/json'
    85         },
    86         body: JSON.stringify(staffData)
    87     });
    88     return response;
    89 }
    90
    91 async function updateStaff(staffId, staffData) {
    92     const response = await fetch(`/api/staff/${staffId}`, {
    93         method: 'PUT',
    94         headers: {
    95             'Content-Type': 'application/json'
    96         },
    97         body: JSON.stringify(staffData)
    98     });
    99     return response.ok;
   100 }
   101
   102 async function getGuardians() {
   103     const response = await fetch('/api/guardians');
   104     return await response.json();
   105 }
   106
   107 async function deleteGuardian(guardianId) {
   108     const response = await fetch(`/api/guardians/${guardianId}`, { method: 'DELETE' });
   109     return response.ok;
   110 }
   111
   112 async function addGuardian(guardianData) {
   113     const response = await fetch('/api/guardians', {
   114         method: 'POST',
   115         headers: {
   116             'Content-Type': 'application/json'
   117         },
   118         body: JSON.stringify(guardianData)
   119     });
   120     return response;
   121 }
   122
   123 async function updateGuardian(guardianId, guardianData) {
   124     const response = await fetch(`/api/guardians/${guardianId}`, {
   125         method: 'PUT',
   126         headers: {
   127             'Content-Type': 'application/json'
   128         },
   129         body: JSON.stringify(guardianData)
   130     });
   131     return response.ok;
   132 }
   133
   134 async function getClasses() {
   135     const response = await fetch('/api/classes');
   136     return await response.json();
   137 }