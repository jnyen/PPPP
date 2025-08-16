  1 document.addEventListener('DOMContentLoaded', () => {
    2     const loginForm = document.getElementById('loginForm');
    3     if (loginForm) {
    4         loginForm.addEventListener('submit', async (e) => {
    5             e.preventDefault();
    6             const usernameInput = document.getElementById('username').value;
    7             const passwordInput = document.getElementById('password').value;
    8             const loginAlert = document.getElementById('login-alert');
    9
   10             loginAlert.style.display = 'none'; // Hide alert by default
   11
   12             try {
   13                 const response = await fetch('/api/login', {
   14                     method: 'POST',
   15                     headers: {
   16                         'Content-Type': 'application/json'
   17                     },
   18                     body: JSON.stringify({ username: usernameInput, password: passwordInput })
   19                 });
   20
   21                 if (response.ok) {
   22                     const data = await response.json();
   23                     sessionStorage.setItem('userRole', data.role);
   24                     sessionStorage.setItem('associateId', data.associateId || 'N/A');
   25
   26                     // Redirect based on role
   27                     if (data.role === 'Admin') {
   28                         window.location.href = 'admin.html';
   29                     } else if (data.role === 'Staff') {
   30                         window.location.href = 'staff.html';
   31                     } else if (data.role === 'Student') {
   32                         window.location.href = 'student.html';
   33                     } else if (data.role === 'Guardian') {
   34                         window.location.href = 'guardian.html';
   35                     } else {
   36                         loginAlert.textContent = 'Unknown user role. Please contact support.';
   37                         loginAlert.style.display = 'block';
   38                     }
   39                 } else {
   40                     const error = await response.json();
   41                     loginAlert.textContent = error.message;
   42                     loginAlert.style.display = 'block';
   43                 }
   44             } catch (error) {
   45                 console.error("Login error:", error);
   46                 loginAlert.textContent = 'An error occurred during login. Please try again
      later.';
   47                 loginAlert.style.display = 'block';
   48             }
   49         });
   50     }
   51 });