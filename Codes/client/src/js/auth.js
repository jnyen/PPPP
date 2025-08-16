document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const usernameInput = document.getElementById('username').value;
            const passwordInput = document.getElementById('password').value;
            const loginAlert = document.getElementById('login-alert');

            loginAlert.style.display = 'none'; // Hide alert by default

            try {
                const response = await fetch('/api/login', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({ username: usernameInput, password: passwordInput })
                });

                if (response.ok) {
                    const data = await response.json();
                    sessionStorage.setItem('userRole', data.role);
                    sessionStorage.setItem('associateId', data.associateId || 'N/A');

                    // Redirect based on role
                    if (data.role === 'Admin') {
                        window.location.href = 'admin.html';
                    } else if (data.role === 'Staff') {
                        window.location.href = 'staff.html';
                    } else if (data.role === 'Student') {
                        window.location.href = 'student.html';
                    } else if (data.role === 'Guardian') {
                        window.location.href = 'guardian.html';
                    } else {
                        loginAlert.textContent = 'Unknown user role. Please contact support.';
                        loginAlert.style.display = 'block';
                    }
                } else {
                    const error = await response.json();
                    loginAlert.textContent = error.message;
                    loginAlert.style.display = 'block';
                }
            } catch (error) {
                console.error("Login error:", error);
                loginAlert.textContent = 'An error occurred during login. Please try again later.';
                loginAlert.style.display = 'block';
            }
        });
    }
});
