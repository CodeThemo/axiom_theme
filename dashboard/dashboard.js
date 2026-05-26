document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = '../auth/auth.html';
        return;
    }

    // Update user email display
    const userEmail = localStorage.getItem('userEmail') || 'user@example.com';
    document.getElementById('user-email').textContent = userEmail;

    // Load dashboard stats
    loadDashboardStats();

    // Logout functionality
    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = '../index.html';
    });

    // Add activity entry helper
    function addActivity(icon, text) {
        const activityList = document.getElementById('activity-list');
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <span class="activity-icon">${icon}</span>
            <div class="activity-content">
                <p>${text}</p>
                <span class="activity-time">Just now</span>
            </div>
        `;
        activityList.insertBefore(activityItem, activityList.firstChild);
    }
});

function loadDashboardStats() {
    // Get data from localStorage
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');
    const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
    const settings = JSON.parse(localStorage.getItem('botSettings') || '{}');

    // Calculate stats
    const totalChats = chatHistory.length;
    const activeIntegrations = integrations.length;
    const templatesUsed = new Set(chatHistory.map(chat => chat.templateId)).size;

    // Animate numbers
    animateValue('total-chats', 0, totalChats || 24, 1000);
    animateValue('active-integrations', 0, activeIntegrations || 3, 1000);
    animateValue('templates-used', 0, templatesUsed || 12, 1000);

    // Add some sample activities based on data
    const activityList = document.getElementById('activity-list');
    
    if (integrations.length > 0) {
        const lastIntegration = integrations[integrations.length - 1];
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <span class="activity-icon">🔗</span>
            <div class="activity-content">
                <p>Added integration: ${lastIntegration.brand_name || 'Business'}</p>
                <span class="activity-time">Recently</span>
            </div>
        `;
        activityList.appendChild(activityItem);
    }

    if (chatHistory.length > 0) {
        const activityItem = document.createElement('div');
        activityItem.className = 'activity-item';
        activityItem.innerHTML = `
            <span class="activity-icon">💬</span>
            <div class="activity-content">
                <p>Processed ${chatHistory.length} chat messages</p>
                <span class="activity-time">Today</span>
            </div>
        `;
        activityList.appendChild(activityItem);
    }
}

function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    const range = end - start;
    let current = start;
    const increment = end > start ? Math.ceil(range / (duration / 50)) : 1;
    const stepTime = Math.abs(Math.floor(duration / (range / increment)));

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = current;
    }, stepTime || 50);
}

// Track page views for analytics
function trackPageView(page) {
    const analytics = JSON.parse(localStorage.getItem('analytics') || '{}');
    analytics[page] = (analytics[page] || 0) + 1;
    localStorage.setItem('analytics', JSON.stringify(analytics));
}

trackPageView('dashboard');
