document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = '../auth/auth.html';
        return;
    }

    // Load saved settings
    loadSettings();

    // Setup theme toggle
    setupThemeToggle();

    // Save settings form
    document.getElementById('settings-form').addEventListener('submit', saveSettings);

    // Clear chats button
    document.getElementById('clear-chats').addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all chat history?')) {
            localStorage.removeItem('chatHistory');
            showNotification('Chat history cleared!', 'success');
        }
    });

    // Reset all data button
    document.getElementById('reset-all').addEventListener('click', () => {
        if (confirm('This will delete ALL data including integrations, chat history, and settings. Are you sure?')) {
            localStorage.clear();
            localStorage.setItem('isLoggedIn', 'true');
            showNotification('All data reset! You will be logged out.', 'success');
            setTimeout(() => {
                window.location.href = '../index.html';
            }, 1500);
        }
    });

    // Logout
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = '../index.html';
    });
});

function loadSettings() {
    const settings = JSON.parse(localStorage.getItem('botSettings') || '{}');
    
    if (settings.botName) {
        document.getElementById('bot-name').value = settings.botName;
    }
    
    if (settings.responseStyle) {
        document.getElementById('response-style').value = settings.responseStyle;
    }
    
    if (settings.theme) {
        document.querySelectorAll('.theme-option').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.theme === settings.theme);
        });
    }
}

function setupThemeToggle() {
    document.querySelectorAll('.theme-option').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.theme-option').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });
}

function saveSettings(e) {
    e.preventDefault();
    
    const botName = document.getElementById('bot-name').value.trim() || 'AI Assistant';
    const responseStyle = document.getElementById('response-style').value;
    const theme = document.querySelector('.theme-option.active').dataset.theme;
    
    const settings = {
        botName,
        responseStyle,
        theme,
        updatedAt: new Date().toISOString()
    };
    
    localStorage.setItem('botSettings', JSON.stringify(settings));
    
    showNotification('Settings saved successfully!', 'success');
}

function showNotification(message, type) {
    const notification = document.createElement('div');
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

    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}
