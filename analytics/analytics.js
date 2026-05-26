document.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = '../auth/auth.html';
        return;
    }

    document.getElementById('logout-btn').addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = '../index.html';
    });

    loadAnalytics();
});

function loadAnalytics() {
    const analytics = JSON.parse(localStorage.getItem('analytics') || '{}');
    const chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');

    // Calculate stats
    const totalMessages = chatHistory.length;
    const activeUsers = Math.floor(Math.random() * 50) + 10; // Simulated
    const templatesUsed = Object.keys(analytics.templateUsage || {}).length;
    const satisfactionRate = Math.floor(Math.random() * 20) + 75; // Simulated 75-95%

    // Animate values
    animateValue('total-messages', 0, totalMessages || 48, 1000);
    animateValue('active-users', 0, activeUsers, 1000);
    animateValue('templates-used', 0, templatesUsed || 15, 1000);
    
    const satisfactionEl = document.getElementById('satisfaction-rate');
    let currentSat = 0;
    const satInterval = setInterval(() => {
        currentSat += 2;
        if (currentSat >= satisfactionRate) {
            currentSat = satisfactionRate;
            clearInterval(satInterval);
        }
        satisfactionEl.textContent = currentSat + '%';
    }, 30);

    // Generate chat volume chart (last 7 days - simulated)
    generateChatVolumeChart(totalMessages);

    // Display most used templates
    displayTopTemplates(analytics.templateUsage || {});
}

function generateChatVolumeChart(totalMessages) {
    const chartContainer = document.getElementById('chat-volume-chart');
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    // Generate random but realistic data based on total messages
    const maxValue = Math.max(10, Math.floor(totalMessages / 3));
    const data = days.map(() => Math.floor(Math.random() * maxValue) + 5);
    const maxDataValue = Math.max(...data);

    chartContainer.innerHTML = '';

    data.forEach((value, index) => {
        const heightPercent = (value / maxDataValue) * 100;
        
        const barItem = document.createElement('div');
        barItem.className = 'bar-item';
        barItem.innerHTML = `
            <span class="bar-value">${value}</span>
            <div class="bar" style="height: ${heightPercent}%"></div>
            <span class="bar-label">${days[index]}</span>
        `;
        
        chartContainer.appendChild(barItem);
    });
}

function displayTopTemplates(templateUsage) {
    const templatesList = document.getElementById('templates-list');
    
    // Convert to array and sort by usage
    const sortedTemplates = Object.entries(templateUsage)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 10);

    if (sortedTemplates.length === 0) {
        // Show default templates if no data
        const defaultTemplates = [
            { name: 'Greeting', count: 12 },
            { name: 'Delivery Info', count: 8 },
            { name: 'Pricing', count: 6 },
            { name: 'Return Policy', count: 5 },
            { name: 'Contact Info', count: 4 }
        ];
        
        templatesList.innerHTML = defaultTemplates.map((t, i) => `
            <div class="template-item">
                <div class="template-rank">${i + 1}</div>
                <div class="template-info">
                    <div class="template-name">${t.name}</div>
                    <div class="template-usage">Template usage</div>
                </div>
                <div class="template-count">${t.count} uses</div>
            </div>
        `).join('');
        return;
    }

    // Template name mapping
    const templateNames = {
        'greeting_1': 'Greeting',
        'greeting_2': 'Morning Greeting',
        'delivery_1': 'Delivery Info',
        'price_1': 'Pricing',
        'return_1': 'Return Policy',
        'business_1': 'Company Info',
        'support_1': 'Support Help',
        'order_1': 'Order Info',
        'account_1': 'Account Help',
        'product_1': 'Product Info',
        'closing_1': 'Thank You',
        'default': 'General Response'
    };

    templatesList.innerHTML = sortedTemplates.map((item, index) => {
        const [templateId, count] = item;
        const name = templateNames[templateId] || templateId.replace('_', ' ').toUpperCase();
        
        return `
            <div class="template-item">
                <div class="template-rank">${index + 1}</div>
                <div class="template-info">
                    <div class="template-name">${name}</div>
                    <div class="template-usage">Template ID: ${templateId}</div>
                </div>
                <div class="template-count">${count} uses</div>
            </div>
        `;
    }).join('');
}

function animateValue(id, start, end, duration) {
    const element = document.getElementById(id);
    const range = end - start;
    let current = start;
    const increment = end > start ? Math.ceil(range / (duration / 50)) : 1;

    const timer = setInterval(() => {
        current += increment;
        if (current >= end) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString();
    }, 50);
}
