// ChatBot Pro - Core Chatbot Engine with 80+ Templates

document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (isLoggedIn !== 'true') {
        window.location.href = '../auth/auth.html';
        return;
    }

    // Initialize chat system
    initChatSystem();
});

// 80+ Pre-built Templates
const TEMPLATES = [
    // Greeting & Welcome (1-5)
    { id: 'greeting_1', keywords: ['hello', 'hi', 'hey', 'greetings'], response: 'Hello! 👋 Welcome to {brand_name}. How can I assist you today?' },
    { id: 'greeting_2', keywords: ['good morning'], response: 'Good morning! ☀️ Hope you have a wonderful day. What can I help you with?' },
    { id: 'greeting_3', keywords: ['good afternoon'], response: 'Good afternoon! 🌤️ How may I assist you today?' },
    { id: 'greeting_4', keywords: ['good evening'], response: 'Good evening! 🌙 How can I help you this evening?' },
    { id: 'greeting_5', keywords: ['how are you', 'how\'s it going'], response: 'I\'m doing great, thank you for asking! 😊 How can I assist you today?' },
    
    // Business Info (6-12)
    { id: 'business_1', keywords: ['about', 'company', 'business'], response: '{brand_name} is dedicated to providing excellent service to all our customers. We specialize in delivering quality products and exceptional support.' },
    { id: 'business_2', keywords: ['what do you do', 'services', 'offer'], response: 'We offer a wide range of services tailored to meet your needs. Our team is committed to excellence and customer satisfaction.' },
    { id: 'business_3', keywords: ['location', 'where', 'address'], response: 'Our main office is located at our headquarters. We serve customers worldwide through our online platform.' },
    { id: 'business_4', keywords: ['contact', 'reach', 'phone'], response: 'You can reach us through our support channels. Our team is available {support_hours} to assist you.' },
    { id: 'business_5', keywords: ['email', 'write'], response: 'You can email us at support@{brand_domain}. We typically respond within {response_time}.' },
    { id: 'business_6', keywords: ['hours', 'open', 'schedule'], response: 'Our business hours are {support_hours}. Feel free to reach out during this time!' },
    { id: 'business_7', keywords: ['team', 'staff', 'employees'], response: 'Our dedicated team works around the clock to ensure you receive the best service possible.' },
    
    // Delivery & Shipping (13-20)
    { id: 'delivery_1', keywords: ['delivery', 'shipping', 'ship'], response: 'Delivery typically takes {delivery_time} depending on your location. We offer various shipping options to suit your needs.' },
    { id: 'delivery_2', keywords: ['track', 'tracking', 'where is my order'], response: 'You can track your order using the tracking number provided in your confirmation email. Would you like help with that?' },
    { id: 'delivery_3', keywords: ['shipping cost', 'delivery fee', 'shipping price'], response: 'Shipping costs vary based on location and order size. Orders over {free_shipping_threshold} qualify for free shipping!' },
    { id: 'delivery_4', keywords: ['express', 'fast delivery', 'urgent'], response: 'We offer express delivery options that can get your order to you within {express_delivery_time}. This option is available at checkout.' },
    { id: 'delivery_5', keywords: ['international', 'worldwide', 'global shipping'], response: 'Yes, we ship internationally! International delivery typically takes {international_delivery_time}.' },
    { id: 'delivery_6', keywords: ['pickup', 'collect', 'pick up'], response: 'Store pickup is available at our locations. Your order will be ready within {pickup_time}.' },
    { id: 'delivery_7', keywords: ['delayed', 'late', 'not arrived'], response: 'I apologize for the delay. Let me check on your order status. Sometimes delays occur due to high demand or weather conditions.' },
    { id: 'delivery_8', keywords: ['damaged', 'broken', 'defective'], response: 'I\'m sorry to hear about the damaged item. We\'ll make this right! Please contact our support team for a replacement or refund.' },
    
    // Orders & Purchases (21-28)
    { id: 'order_1', keywords: ['order', 'purchase', 'buy'], response: 'Great! You can place your order directly on our website. Need help finding something specific?' },
    { id: 'order_2', keywords: ['cancel', 'cancel order'], response: 'To cancel an order, please contact us as soon as possible. Orders can be cancelled within {cancellation_window} of placement.' },
    { id: 'order_3', keywords: ['modify', 'change order', 'update'], response: 'Order modifications can be made within {modification_window} of placing your order. Contact our support team for assistance.' },
    { id: 'order_4', keywords: ['status', 'order status'], response: 'You can check your order status in your account dashboard or by using the tracking link sent to your email.' },
    { id: 'order_5', keywords: ['receipt', 'invoice', 'confirmation'], response: 'Your receipt/invoice was sent to your email after purchase. You can also find it in your account under Order History.' },
    { id: 'order_6', keywords: ['out of stock', 'unavailable', 'sold out'], response: 'This item is currently out of stock. We expect new inventory in {restock_time}. Would you like to be notified when it\'s available?' },
    { id: 'order_7', keywords: ['bulk', 'wholesale', 'large order'], response: 'For bulk orders, please contact our sales team at sales@{brand_domain}. We offer special pricing for large quantities.' },
    { id: 'order_8', keywords: ['gift', 'gift wrap'], response: 'Yes! We offer gift wrapping services. You can add this option during checkout for just {gift_wrap_price}.' },
    
    // Returns & Refunds (29-35)
    { id: 'return_1', keywords: ['return', 'send back'], response: 'Our return policy allows returns within {return_window} of purchase. Items must be in original condition with tags attached.' },
    { id: 'return_2', keywords: ['refund', 'money back'], response: 'Refunds are processed within {refund_time} after we receive your returned item. The amount will be credited to your original payment method.' },
    { id: 'return_3', keywords: ['exchange', 'swap', 'replace'], response: 'Exchanges are easy! You can exchange items within {exchange_window} for a different size, color, or product of equal value.' },
    { id: 'return_4', keywords: ['return policy', 'warranty'], response: 'Our comprehensive return policy covers all purchases for {return_window}. Some exclusions apply to final sale items.' },
    { id: 'return_5', keywords: ['wrong item', 'incorrect order'], response: 'I apologize for sending the wrong item. We\'ll send you the correct one right away and provide a prepaid return label.' },
    { id: 'return_6', keywords: ['not working', 'doesn\'t work'], response: 'If the product isn\'t working as expected, please check our troubleshooting guide. If issues persist, we\'re happy to process a return or exchange.' },
    { id: 'return_7', keywords: ['quality', 'poor quality'], response: 'We stand behind the quality of our products. If you\'re not satisfied, please contact us and we\'ll make it right.' },
    
    // Pricing & Payments (36-43)
    { id: 'price_1', keywords: ['price', 'cost', 'how much'], response: 'Our prices are clearly listed on each product page. We also offer competitive pricing and regular discounts!' },
    { id: 'price_2', keywords: ['discount', 'coupon', 'promo code'], response: 'Check our promotions page for current discounts! Use code WELCOME10 for 10% off your first order.' },
    { id: 'price_3', keywords: ['payment', 'pay', 'payment methods'], response: 'We accept all major credit cards, PayPal, and other secure payment methods. All transactions are encrypted for your security.' },
    { id: 'price_4', keywords: ['installment', 'payment plan', 'financing'], response: 'We offer flexible payment plans through our partners. You can split your purchase into {installment_options} interest-free payments.' },
    { id: 'price_5', keywords: ['tax', 'vat', 'sales tax'], response: 'Prices include applicable taxes where required. Tax rates vary by location and are calculated at checkout.' },
    { id: 'price_6', keywords: ['currency', 'different currency'], response: 'Our website supports multiple currencies. You can change your currency preference in the settings menu.' },
    { id: 'price_7', keywords: ['price match', 'cheaper elsewhere'], response: 'We offer price matching! If you find a lower price, contact us and we\'ll match it plus give you an additional {price_match_bonus}% off.' },
    { id: 'price_8', keywords: ['subscription', 'membership'], response: 'Our subscription service offers exclusive benefits including {subscription_benefits}. Would you like to learn more?' },
    
    // Account & Profile (44-50)
    { id: 'account_1', keywords: ['account', 'profile', 'my account'], response: 'You can manage your account settings, view orders, and update preferences from your account dashboard.' },
    { id: 'account_2', keywords: ['login', 'sign in', 'can\'t login'], response: 'Having trouble logging in? Try resetting your password or contact support if you continue experiencing issues.' },
    { id: 'account_3', keywords: ['register', 'sign up', 'create account'], response: 'Creating an account is easy! Click "Sign Up" and follow the prompts. It only takes a minute!' },
    { id: 'account_4', keywords: ['password', 'reset password', 'forgot password'], response: 'To reset your password, click "Forgot Password" on the login page. A reset link will be sent to your email.' },
    { id: 'account_5', keywords: ['delete account', 'close account'], response: 'To delete your account, please contact our support team. Note that this action cannot be undone.' },
    { id: 'account_6', keywords: ['update', 'change email', 'edit profile'], response: 'You can update your profile information anytime from your account settings page.' },
    { id: 'account_7', keywords: ['privacy', 'data', 'personal information'], response: 'We take your privacy seriously. Your data is protected and never shared with third parties without consent.' },
    
    // Products & Features (51-58)
    { id: 'product_1', keywords: ['product', 'item', 'goods'], response: 'Browse our catalog to see all available products. Each product page includes detailed descriptions and specifications.' },
    { id: 'product_2', keywords: ['specifications', 'specs', 'details'], response: 'Product specifications are listed on each product page. Need specific information? I\'m here to help!' },
    { id: 'product_3', keywords: ['review', 'rating', 'feedback'], response: 'Customer reviews are available on each product page. We value honest feedback from our customers!' },
    { id: 'product_4', keywords: ['recommend', 'suggest', 'best'], response: 'Based on popularity, our customers love our featured products. What specific needs are you looking to fulfill?' },
    { id: 'product_5', keywords: ['compare', 'difference', 'vs'], response: 'I\'d be happy to help you compare products. Which items are you considering?' },
    { id: 'product_6', keywords: ['warranty', 'guarantee', 'protection'], response: 'All our products come with a {warranty_period} warranty. Extended warranty options are also available.' },
    { id: 'product_7', keywords: ['care', 'maintain', 'clean'], response: 'Product care instructions are included with each purchase. Proper maintenance ensures longevity!' },
    { id: 'product_8', keywords: ['size', 'dimension', 'measurements'], response: 'Size guides are available on product pages. For specific measurements, check the specifications tab.' },
    
    // Support & Help (59-66)
    { id: 'support_1', keywords: ['help', 'assist', 'support'], response: 'I\'m here to help! What do you need assistance with today?' },
    { id: 'support_2', keywords: ['problem', 'issue', 'trouble'], response: 'I\'m sorry you\'re experiencing issues. Let me help you resolve this. Can you provide more details?' },
    { id: 'support_3', keywords: ['complaint', 'unhappy', 'dissatisfied'], response: 'I sincerely apologize for any inconvenience. Your satisfaction is important to us. Let me escalate this to our support team.' },
    { id: 'support_4', keywords: ['speak', 'human', 'agent', 'representative'], response: 'I understand you\'d like to speak with a human agent. Let me connect you with our support team. They\'re available {support_hours}.' },
    { id: 'support_5', keywords: ['faq', 'frequently asked questions'], response: 'Our FAQ section covers common questions. You can find it on our website under Help Center.' },
    { id: 'support_6', keywords: ['tutorial', 'guide', 'how to'], response: 'We have detailed tutorials and guides available in our Help Center. What would you like to learn about?' },
    { id: 'support_7', keywords: ['bug', 'error', 'glitch'], response: 'Thank you for reporting this. Our technical team will investigate. Could you provide more details about the error?' },
    { id: 'support_8', keywords: ['feedback', 'suggestion', 'improve'], response: 'We appreciate your feedback! Your suggestions help us improve. Please share your thoughts at feedback@{brand_domain}.' },
    
    // Technical & Website (67-72)
    { id: 'tech_1', keywords: ['website', 'site', 'app'], response: 'Our website is designed for easy navigation. Is there something specific you\'re looking for?' },
    { id: 'tech_2', keywords: ['download', 'mobile app', 'application'], response: 'Our mobile app is available for download on iOS and Android. Search for "{brand_name}" in your app store!' },
    { id: 'tech_3', keywords: ['browser', 'compatibility', 'supported'], response: 'Our website works best on modern browsers like Chrome, Firefox, Safari, and Edge.' },
    { id: 'tech_4', keywords: ['slow', 'loading', 'performance'], response: 'If the site is loading slowly, try clearing your browser cache or refreshing the page.' },
    { id: 'tech_5', keywords: ['cookie', 'privacy settings'], response: 'Cookie settings can be managed in your browser preferences. We use cookies to enhance your experience.' },
    { id: 'tech_6', keywords: ['accessibility', 'disabled', 'accessible'], response: 'We strive to make our website accessible to everyone. Contact us if you encounter accessibility issues.' },
    
    // Promotions & Marketing (73-78)
    { id: 'promo_1', keywords: ['sale', 'promotion', 'deal'], response: 'Check out our current promotions! We have amazing deals on selected items. Visit our Sale section for more.' },
    { id: 'promo_2', keywords: ['newsletter', 'subscribe', 'updates'], response: 'Subscribe to our newsletter for exclusive offers and updates! You\'ll receive {newsletter_bonus} off your next purchase.' },
    { id: 'promo_3', keywords: ['loyalty', 'rewards', 'points'], response: 'Join our loyalty program to earn points on every purchase! Points can be redeemed for discounts and exclusive rewards.' },
    { id: 'promo_4', keywords: ['referral', 'refer', 'invite'], response: 'Refer a friend and you both get {referral_bonus}! Share your unique referral link from your account.' },
    { id: 'promo_5', keywords: ['birthday', 'anniversary', 'special occasion'], response: 'We love celebrating with our customers! Sign up for our rewards program to receive special birthday offers.' },
    { id: 'promo_6', keywords: ['seasonal', 'holiday', 'christmas'], response: 'Holiday specials are coming soon! Follow us on social media for early access to seasonal promotions.' },
    
    // Closing & Farewell (79-84)
    { id: 'closing_1', keywords: ['thank', 'thanks', 'appreciate'], response: 'You\'re welcome! 😊 Is there anything else I can help you with?' },
    { id: 'closing_2', keywords: ['bye', 'goodbye', 'see you'], response: 'Goodbye! Have a wonderful day! Feel free to return anytime you need assistance. 👋' },
    { id: 'closing_3', keywords: ['have a nice day', 'take care'], response: 'Thank you! You too! Take care and don\'t hesitate to reach out if you need anything else!' },
    { id: 'closing_4', keywords: ['great', 'awesome', 'perfect'], response: 'I\'m glad I could help! Is there anything else you\'d like to know?' },
    { id: 'closing_5', keywords: ['later', 'talk later'], response: 'Sure thing! I\'ll be here whenever you need assistance. Have a great day!' },
    { id: 'closing_6', keywords: ['done', 'finished', 'all set'], response: 'Perfect! I\'m glad everything is sorted out. Feel free to reach out anytime. Have a wonderful day!' },
    
    // Default fallback
    { id: 'default', keywords: [], response: 'Thank you for your message! I\'m an AI assistant for {brand_name}. While I\'m learning, I may not understand everything. For complex inquiries, please contact our support team at {support_hours}.' }
];

// Chat System State
let chatHistory = [];
let currentIntegration = null;

function initChatSystem() {
    // Load saved chat history
    chatHistory = JSON.parse(localStorage.getItem('chatHistory') || '[]');
    
    // Load integration data
    const integrations = JSON.parse(localStorage.getItem('integrations') || '[]');
    if (integrations.length > 0) {
        currentIntegration = integrations[integrations.length - 1];
    }
    
    // Load bot settings
    const settings = JSON.parse(localStorage.getItem('botSettings') || '{}');
    const botName = settings.botName || 'AI Assistant';
    document.getElementById('bot-name').textContent = botName;
    
    // Setup event listeners
    setupEventListeners();
    
    // Render chat history sidebar
    renderChatList();
    
    // Load previous chat messages if any
    if (chatHistory.length > 0) {
        loadChatMessages();
    }
}

function setupEventListeners() {
    const chatForm = document.getElementById('chat-form');
    const userInput = document.getElementById('user-input');
    const clearChatsBtn = document.getElementById('clear-chats');
    const logoutBtn = document.getElementById('logout-btn');
    
    chatForm.addEventListener('submit', handleUserMessage);
    
    clearChatsBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to clear all chat history?')) {
            chatHistory = [];
            localStorage.removeItem('chatHistory');
            document.getElementById('chat-messages').innerHTML = `
                <div class="message bot">
                    <div class="message-content">
                        <p>Hello! I'm your AI assistant. How can I help you today?</p>
                        <span class="message-time">Now</span>
                    </div>
                </div>
            `;
            renderChatList();
        }
    });
    
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('userEmail');
        localStorage.removeItem('userName');
        window.location.href = '../index.html';
    });
}

function handleUserMessage(e) {
    e.preventDefault();
    
    const userInput = document.getElementById('user-input');
    const message = userInput.value.trim();
    
    if (!message) return;
    
    // Add user message to chat
    addMessage(message, 'user');
    
    // Save to history
    saveChatMessage(message, 'user');
    
    // Clear input
    userInput.value = '';
    
    // Show typing indicator
    showTypingIndicator();
    
    // Generate bot response after delay
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateResponse(message);
        addMessage(response, 'bot');
        saveChatMessage(response, 'bot', getCurrentTemplateId(message));
        
        // Track analytics
        trackAnalytics(message, response);
    }, 800 + Math.random() * 700);
}

function generateResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Find best matching template
    let bestMatch = TEMPLATES.find(t => t.id === 'default');
    let maxScore = 0;
    
    for (const template of TEMPLATES) {
        if (template.keywords.length === 0) continue;
        
        let score = 0;
        for (const keyword of template.keywords) {
            if (lowerMessage.includes(keyword.toLowerCase())) {
                score++;
            }
        }
        
        if (score > maxScore) {
            maxScore = score;
            bestMatch = template;
        }
    }
    
    // Get response and replace placeholders
    let response = bestMatch.response;
    response = replacePlaceholders(response);
    
    return response;
}

function replacePlaceholders(text) {
    if (!currentIntegration) {
        return text
            .replace(/{brand_name}/g, 'our company')
            .replace(/{brand_domain}/g, 'example.com')
            .replace(/{delivery_time}/g, '3-5 business days')
            .replace(/{support_hours}/g, '9 AM - 6 PM EST')
            .replace(/{response_time}/g, '24 hours')
            .replace(/{return_window}/g, '30 days')
            .replace(/{refund_time}/g, '5-7 business days')
            .replace(/{warranty_period}/g, '1 year')
            .replace(/{free_shipping_threshold}/g, '$50')
            .replace(/{express_delivery_time}/g, '1-2 business days')
            .replace(/{international_delivery_time}/g, '7-14 business days')
            .replace(/{pickup_time}/g, '2 hours')
            .replace(/{cancellation_window}/g, '24 hours')
            .replace(/{modification_window}/g, '2 hours')
            .replace(/{restock_time}/g, '2 weeks')
            .replace(/{gift_wrap_price}/g, '$5')
            .replace(/{exchange_window}/g, '30 days')
            .replace(/{installment_options}/g, '4')
            .replace(/{price_match_bonus}/g, '5')
            .replace(/{subscription_benefits}/g, 'free shipping and exclusive discounts')
            .replace(/{newsletter_bonus}/g, '15%')
            .replace(/{referral_bonus}/g, '$10');
    }
    
    // Replace with actual integration data
    return text
        .replace(/{brand_name}/g, currentIntegration.brand_name || 'our company')
        .replace(/{brand_domain}/g, currentIntegration.domain || 'example.com')
        .replace(/{delivery_time}/g, currentIntegration.delivery_time || '3-5 business days')
        .replace(/{support_hours}/g, currentIntegration.support_hours || '9 AM - 6 PM EST')
        .replace(/{response_time}/g, currentIntegration.response_time || '24 hours')
        .replace(/{return_window}/g, currentIntegration.return_window || '30 days')
        .replace(/{refund_time}/g, currentIntegration.refund_time || '5-7 business days')
        .replace(/{warranty_period}/g, currentIntegration.warranty_period || '1 year')
        .replace(/{free_shipping_threshold}/g, currentIntegration.free_shipping_threshold || '$50')
        .replace(/{express_delivery_time}/g, currentIntegration.express_delivery_time || '1-2 business days')
        .replace(/{international_delivery_time}/g, currentIntegration.international_delivery_time || '7-14 business days')
        .replace(/{pickup_time}/g, currentIntegration.pickup_time || '2 hours')
        .replace(/{cancellation_window}/g, currentIntegration.cancellation_window || '24 hours')
        .replace(/{modification_window}/g, currentIntegration.modification_window || '2 hours')
        .replace(/{restock_time}/g, currentIntegration.restock_time || '2 weeks')
        .replace(/{gift_wrap_price}/g, currentIntegration.gift_wrap_price || '$5')
        .replace(/{exchange_window}/g, currentIntegration.exchange_window || '30 days')
        .replace(/{installment_options}/g, currentIntegration.installment_options || '4')
        .replace(/{price_match_bonus}/g, currentIntegration.price_match_bonus || '5')
        .replace(/{subscription_benefits}/g, currentIntegration.subscription_benefits || 'free shipping and exclusive discounts')
        .replace(/{newsletter_bonus}/g, currentIntegration.newsletter_bonus || '15%')
        .replace(/{referral_bonus}/g, currentIntegration.referral_bonus || '$10');
}

function getCurrentTemplateId(message) {
    const lowerMessage = message.toLowerCase();
    let bestMatch = 'default';
    let maxScore = 0;
    
    for (const template of TEMPLATES) {
        if (template.keywords.length === 0) continue;
        
        let score = 0;
        for (const keyword of template.keywords) {
            if (lowerMessage.includes(keyword.toLowerCase())) {
                score++;
            }
        }
        
        if (score > maxScore) {
            maxScore = score;
            bestMatch = template.id;
        }
    }
    
    return bestMatch;
}

function addMessage(content, type) {
    const chatMessages = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    messageDiv.innerHTML = `
        <div class="message-content">
            <p>${content}</p>
            <span class="message-time">${time}</span>
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function showTypingIndicator() {
    const chatMessages = document.getElementById('chat-messages');
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot';
    typingDiv.id = 'typing-indicator';
    
    typingDiv.innerHTML = `
        <div class="message-content">
            <div class="typing-indicator">
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
                <div class="typing-dot"></div>
            </div>
        </div>
    `;
    
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTypingIndicator() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

function saveChatMessage(content, type, templateId = null) {
    chatHistory.push({
        content,
        type,
        templateId,
        timestamp: new Date().toISOString()
    });
    
    // Keep last 100 messages
    if (chatHistory.length > 100) {
        chatHistory = chatHistory.slice(-100);
    }
    
    localStorage.setItem('chatHistory', JSON.stringify(chatHistory));
    renderChatList();
}

function loadChatMessages() {
    const chatMessages = document.getElementById('chat-messages');
    chatMessages.innerHTML = '';
    
    // Show last 20 messages
    const recentMessages = chatHistory.slice(-20);
    
    recentMessages.forEach(msg => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${msg.type}`;
        
        const time = new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        
        messageDiv.innerHTML = `
            <div class="message-content">
                <p>${msg.content}</p>
                <span class="message-time">${time}</span>
            </div>
        `;
        
        chatMessages.appendChild(messageDiv);
    });
    
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function renderChatList() {
    const chatList = document.getElementById('chat-list');
    
    if (chatHistory.length === 0) {
        chatList.innerHTML = '<div class="empty-chats">No chat history yet</div>';
        return;
    }
    
    // Group messages into sessions
    const sessions = groupMessagesIntoSessions();
    
    chatList.innerHTML = '';
    
    sessions.forEach((session, index) => {
        const chatItem = document.createElement('div');
        chatItem.className = 'chat-item';
        
        const firstMessage = session.messages[0];
        const preview = firstMessage.content.substring(0, 30) + '...';
        const time = formatSessionTime(session.startTime);
        
        chatItem.innerHTML = `
            <div class="chat-item-title">Chat Session ${sessions.length - index}</div>
            <div class="chat-item-preview">${preview}</div>
            <div class="chat-item-time">${time}</div>
        `;
        
        chatList.appendChild(chatItem);
    });
}

function groupMessagesIntoSessions() {
    const sessions = [];
    let currentSession = null;
    
    chatHistory.forEach((msg, index) => {
        const msgTime = new Date(msg.timestamp);
        
        if (!currentSession) {
            currentSession = {
                startTime: msgTime,
                messages: [msg]
            };
        } else {
            const timeDiff = msgTime - currentSession.startTime;
            
            // New session if more than 30 minutes gap
            if (timeDiff > 30 * 60 * 1000 || msg.type === 'user') {
                if (currentSession.messages.length > 0) {
                    sessions.push(currentSession);
                }
                currentSession = {
                    startTime: msgTime,
                    messages: [msg]
                };
            } else {
                currentSession.messages.push(msg);
            }
        }
    });
    
    if (currentSession && currentSession.messages.length > 0) {
        sessions.push(currentSession);
    }
    
    return sessions.reverse();
}

function formatSessionTime(date) {
    const now = new Date();
    const diff = now - date;
    
    if (diff < 60 * 1000) return 'Just now';
    if (diff < 60 * 60 * 1000) return `${Math.floor(diff / (60 * 1000))}m ago`;
    if (diff < 24 * 60 * 60 * 1000) return `${Math.floor(diff / (60 * 60 * 1000))}h ago`;
    return date.toLocaleDateString();
}

function trackAnalytics(userMessage, botResponse) {
    const analytics = JSON.parse(localStorage.getItem('analytics') || '{}');
    
    analytics.totalMessages = (analytics.totalMessages || 0) + 1;
    analytics.templateUsage = analytics.templateUsage || {};
    
    const templateId = getCurrentTemplateId(userMessage);
    analytics.templateUsage[templateId] = (analytics.templateUsage[templateId] || 0) + 1;
    
    localStorage.setItem('analytics', JSON.stringify(analytics));
}
