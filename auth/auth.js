document.addEventListener('DOMContentLoaded', () => {
    const toggleBtns = document.querySelectorAll('.toggle-btn');
    const loginForm = document.getElementById('login-form');
    const signupForm = document.getElementById('signup-form');

    // Toggle between login and signup forms
    toggleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const formType = btn.dataset.form;

            // Update button states
            toggleBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show appropriate form
            if (formType === 'login') {
                loginForm.classList.add('active');
                signupForm.classList.remove('active');
            } else {
                loginForm.classList.remove('active');
                signupForm.classList.add('active');
            }
        });
    });

    // Handle login form submission
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        // Simulate login - store user info in localStorage
        const userData = {
            email: email,
            isLoggedIn: true,
            loginTime: new Date().toISOString()
        };

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Show success message
        showNotification('Login successful! Redirecting...', 'success');

        // Redirect to dashboard after short delay
        setTimeout(() => {
            window.location.href = '../dashboard/dashboard.html';
        }, 1000);
    });

    // Handle signup form submission
    signupForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;

        // Simulate signup - store user info in localStorage
        const userData = {
            name: name,
            email: email,
            isLoggedIn: true,
            signupTime: new Date().toISOString()
        };

        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        localStorage.setItem('userData', JSON.stringify(userData));

        // Show success message
        showNotification('Account created successfully! Redirecting...', 'success');

        // Redirect to dashboard after short delay
        setTimeout(() => {
            window.location.href = '../dashboard/dashboard.html';
        }, 1000);
    });

    // Notification function
    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            background: ${type === 'success' ? '#10b981' : '#ef4444'};
            color: white;
            border-radius: 8px;
            font-weight: 500;
            z-index: 10000;
            animation: slideIn 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Remove notification after 3 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 2000);
    }

    // Add keyframe animations dynamically
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideIn {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        @keyframes slideOut {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);

    // Check if already logged in
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn === 'true') {
        // Show option to go to dashboard
        const header = document.querySelector('.auth-header');
        const dashboardLink = document.createElement('p');
        dashboardLink.style.cssText = `
            color: var(--success-color);
            margin-top: 1rem;
            font-size: 0.9rem;
        `;
        dashboardLink.innerHTML = '✓ You are already logged in. <a href="../dashboard/dashboard.html" style="color: var(--primary-color);">Go to Dashboard →</a>';
        header.appendChild(dashboardLink);
    }
});
