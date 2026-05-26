document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = '../auth/auth.html';
        return;
    }

    // Initialize integrations page
    initIntegrationsPage();
});

function initIntegrationsPage() {
    const form = document.getElementById('integration-form');
    const generateBtn = document.getElementById('generate-json-btn');
    const logoutBtn = document.getElementById('logout-btn');

    // Generate JSON preview
    generateBtn.addEventListener('click', generateJsonPreview);

    // Save integration
    form.addEventListener('submit', saveIntegration);

    // Logout
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = '../index.html';
    });

    // Load saved integrations
    loadSavedIntegrations();
}

function generateJsonPreview() {
    const brandName = document.getElementById('brand-name').value.trim();
    const websiteUrl = document.getElementById('website-url').value.trim();
    const businessInfo = document.getElementById('business-info').value.trim();

    if (!brandName) {
        showNotification('Please enter a brand name', 'error');
        return;
    }

    // Extract domain from URL
    let domain = 'example.com';
    if (websiteUrl) {
        try {
            const url = new URL(websiteUrl);
            domain = url.hostname.replace('www.', '');
        } catch (e) {
            domain = brandName.toLowerCase().replace(/\s+/g, '') + '.com';
        }
    }

    // Simulate extracting FAQ and other info from business info text
    const extractedData = extractBusinessData(businessInfo);

    // Generate JSON structure
    const jsonData = {
        brand_name: brandName,
        domain: domain,
        website_url: websiteUrl || 'Not provided',
        faq: extractedData.faq,
        delivery_time: extractedData.delivery_time || '3-5 business days',
        support_hours: extractedData.support_hours || '9 AM - 6 PM EST',
        response_time: extractedData.response_time || '24 hours',
        return_window: extractedData.return_window || '30 days',
        refund_time: extractedData.refund_time || '5-7 business days',
        warranty_period: extractedData.warranty_period || '1 year',
        free_shipping_threshold: extractedData.free_shipping_threshold || '$50',
        express_delivery_time: extractedData.express_delivery_time || '1-2 business days',
        international_delivery_time: extractedData.international_delivery_time || '7-14 business days',
        pickup_time: extractedData.pickup_time || '2 hours',
        cancellation_window: extractedData.cancellation_window || '24 hours',
        modification_window: extractedData.modification_window || '2 hours',
        restock_time: extractedData.restock_time || '2 weeks',
        gift_wrap_price: extractedData.gift_wrap_price || '$5',
        exchange_window: extractedData.exchange_window || '30 days',
        installment_options: extractedData.installment_options || '4',
        price_match_bonus: extractedData.price_match_bonus || '5',
        subscription_benefits: extractedData.subscription_benefits || 'free shipping and exclusive discounts',
        newsletter_bonus: extractedData.newsletter_bonus || '15%',
        referral_bonus: extractedData.referral_bonus || '$10',
        raw_info: businessInfo.substring(0, 500) || 'No additional information provided'
    };

    // Display JSON preview
    const jsonPreview = document.getElementById('json-preview');
    const jsonOutput = document.getElementById('json-output');
    
    jsonOutput.textContent = JSON.stringify(jsonData, null, 2);
    jsonPreview.classList.remove('hidden');

    // Store temporarily for saving
    window.pendingIntegration = jsonData;
}

function extractBusinessData(text) {
    const data = {
        faq: [],
        delivery_time: null,
        support_hours: null,
        response_time: null,
        return_window: null,
        refund_time: null,
        warranty_period: null,
        free_shipping_threshold: null,
        express_delivery_time: null,
        international_delivery_time: null,
        pickup_time: null,
        cancellation_window: null,
        modification_window: null,
        restock_time: null,
        gift_wrap_price: null,
        exchange_window: null,
        installment_options: null,
        price_match_bonus: null,
        subscription_benefits: null,
        newsletter_bonus: null,
        referral_bonus: null
    };

    if (!text) return data;

    const lowerText = text.toLowerCase();

    // Extract delivery time patterns
    const deliveryMatch = text.match(/(\d+-?\d*\s*(?:business\s*)?days?)/i);
    if (deliveryMatch) data.delivery_time = deliveryMatch[1];

    // Extract support hours
    const supportMatch = text.match(/(\d+\s*[AP]M\s*-\s*\d+\s*[AP]M)/i);
    if (supportMatch) data.support_hours = supportMatch[1];

    // Extract return policy
    const returnMatch = text.match(/(\d+\s*days?)\s*(?:return|refund)/i);
    if (returnMatch) data.return_window = returnMatch[1];

    // Extract warranty
    const warrantyMatch = text.match(/(\d+\s*(?:year|month)s?)\s*(?:warranty|guarantee)/i);
    if (warrantyMatch) data.warranty_period = warrantyMatch[1];

    // Extract FAQs (lines with question marks)
    const lines = text.split('\n');
    lines.forEach(line => {
        const trimmed = line.trim();
        if (trimmed.includes('?') && trimmed.length < 200) {
            data.faq.push(trimmed);
        }
    });

    // Limit FAQs to 10
    data.faq = data.faq.slice(0, 10);

    return data;
}

function saveIntegration(e) {
    e.preventDefault();

    const brandName = document.getElementById('brand-name').value.trim();
    const websiteUrl = document.getElementById('website-url').value.trim();
    const businessInfo = document.getElementById('business-info').value.trim();

    if (!brandName) {
        showNotification('Please enter a brand name', 'error');
        return;
    }

    // Use pending integration if available, otherwise create new one
    let integrationData;
    
    if (window.pendingIntegration && window.pendingIntegration.brand_name === brandName) {
        integrationData = window.pendingIntegration;
    } else {
        // Extract domain from URL
        let domain = 'example.com';
        if (websiteUrl) {
            try {
                const url = new URL(websiteUrl);
                domain = url.hostname.replace('www.', '');
            } catch (e) {
                domain = brandName.toLowerCase().replace(/\s+/g, '') + '.com';
            }
        }

        const extractedData = extractBusinessData(businessInfo);

        integrationData = {
            id: Date.now(),
            brand_name: brandName,
            domain: domain,
            website_url: websiteUrl || 'Not provided',
            faq: extractedData.faq,
            delivery_time: extractedData.delivery_time || '3-5 business days',
            support_hours: extractedData.support_hours || '9 AM - 6 PM EST',
            response_time: extractedData.response_time || '24 hours',
            return_window: extractedData.return_window || '30 days',
            refund_time: extractedData.refund_time || '5-7 business days',
            warranty_period: extractedData.warranty_period || '1 year',
            created_at: new Date().toISOString()
        };
    }

    // Get existing integrations
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');
    
    // Add new integration
    integrations.push(integrationData);
    
    // Save to localStorage
    localStorage.setItem('integrations', JSON.stringify(integrations));

    // Clear form
    document.getElementById('integration-form').reset();
    document.getElementById('json-preview').classList.add('hidden');
    window.pendingIntegration = null;

    // Reload integrations list
    loadSavedIntegrations();

    showNotification('Integration saved successfully!', 'success');
}

function loadSavedIntegrations() {
    const integrationsList = document.getElementById('integrations-list');
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');

    if (integrations.length === 0) {
        integrationsList.innerHTML = '<p class="empty-state">No integrations saved yet. Add your first integration above.</p>';
        return;
    }

    integrationsList.innerHTML = '';

    integrations.forEach((integration, index) => {
        const item = document.createElement('div');
        item.className = 'integration-item';
        
        const date = new Date(integration.created_at).toLocaleDateString();
        
        item.innerHTML = `
            <div class="integration-info">
                <h4>${integration.brand_name}</h4>
                <p>${integration.website_url} • Created: ${date}</p>
            </div>
            <div class="integration-actions">
                <button class="btn-small btn-view" onclick="viewIntegration(${index})">View</button>
                <button class="btn-small btn-delete" onclick="deleteIntegration(${index})">Delete</button>
            </div>
        `;
        
        integrationsList.appendChild(item);
    });
}

function viewIntegration(index) {
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');
    if (integrations[index]) {
        const integration = integrations[index];
        
        // Populate form with integration data
        document.getElementById('brand-name').value = integration.brand_name;
        document.getElementById('website-url').value = integration.website_url !== 'Not provided' ? integration.website_url : '';
        
        // Show JSON preview
        const jsonPreview = document.getElementById('json-preview');
        const jsonOutput = document.getElementById('json-output');
        jsonOutput.textContent = JSON.stringify(integration, null, 2);
        jsonPreview.classList.remove('hidden');
        
        // Scroll to preview
        jsonPreview.scrollIntoView({ behavior: 'smooth' });
    }
}

function deleteIntegration(index) {
    if (!confirm('Are you sure you want to delete this integration?')) return;
    
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');
    integrations.splice(index, 1);
    localStorage.setItem('integrations', JSON.stringify(integrations));
    
    loadSavedIntegrations();
    showNotification('Integration deleted', 'success');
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

// Make functions globally accessible
window.viewIntegration = viewIntegration;
window.deleteIntegration = deleteIntegration;
