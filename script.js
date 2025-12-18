// Main JavaScript for Navigation, Chatbot, and Home Page

// Navigation Toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
        });
    }
    
    // Close menu when clicking outside
    document.addEventListener('click', function(e) {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', function() {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        });
    }
});

// Chatbot Functionality
let chatbotOpen = false;

function initChatbot() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotToggle = document.getElementById('chatbotToggle');
    const chatbotClose = document.getElementById('closeChatbot');
    const chatbotInput = document.getElementById('chatbotInput');
    const chatbotSend = document.getElementById('chatbotSend');
    const chatbotMessages = document.getElementById('chatbotMessages');
    
    // Floating toggle button
    if (chatbotToggle) {
        chatbotToggle.addEventListener('click', function() {
            if (chatbotOpen) {
                closeChatbot();
            } else {
                openChatbot();
            }
        });
    }
    
    // Open chatbot handlers
    const openHandlers = [
        document.getElementById('openChatbot'),
        document.getElementById('openChatbotCTA'),
        document.getElementById('openChatbotContact')
    ];
    
    openHandlers.forEach(handler => {
        if (handler) {
            handler.addEventListener('click', function() {
                openChatbot();
            });
        }
    });
    
    // Close chatbot
    if (chatbotClose) {
        chatbotClose.addEventListener('click', function() {
            closeChatbot();
        });
    }
    
    // Send message
    function sendMessage() {
        const message = chatbotInput.value.trim();
        if (!message) return;
        
        // Add user message
        addChatbotMessage(message, 'user');
        chatbotInput.value = '';
        
        // Simulate AI response
        setTimeout(() => {
            const response = generateAIResponse(message);
            addChatbotMessage(response, 'bot');
        }, 1000);
    }
    
    if (chatbotSend) {
        chatbotSend.addEventListener('click', sendMessage);
    }
    
    if (chatbotInput) {
        chatbotInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function openChatbot() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotToggle = document.getElementById('chatbotToggle');
    if (chatbotContainer) {
        chatbotContainer.classList.add('active');
        if (chatbotToggle) {
            chatbotToggle.style.display = 'none';
        }
        chatbotOpen = true;
        const input = document.getElementById('chatbotInput');
        if (input) {
            setTimeout(() => input.focus(), 300);
        }
    }
}

function closeChatbot() {
    const chatbotContainer = document.getElementById('chatbotContainer');
    const chatbotToggle = document.getElementById('chatbotToggle');
    if (chatbotContainer) {
        chatbotContainer.classList.remove('active');
        chatbotOpen = false;
        if (chatbotToggle) {
            chatbotToggle.style.display = 'flex';
        }
    }
}

function addChatbotMessage(text, type) {
    const chatbotMessages = document.getElementById('chatbotMessages');
    if (!chatbotMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `chatbot-message ${type}-message`;
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    contentDiv.innerHTML = `<p>${text}</p>`;
    
    messageDiv.appendChild(contentDiv);
    chatbotMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function generateAIResponse(userMessage) {
    const message = userMessage.toLowerCase();
    
    // Property-related responses
    if (message.includes('property') || message.includes('home') || message.includes('house')) {
        return "I'd be happy to help you find the perfect property! We have luxury listings in New York, Los Angeles, Miami, Chicago, and San Francisco. What location interests you most?";
    }
    
    if (message.includes('price') || message.includes('cost') || message.includes('expensive')) {
        return "Our properties range from $1.9M to $12.5M. I can help you filter by price range. What's your budget?";
    }
    
    if (message.includes('bedroom') || message.includes('room')) {
        return "We have properties ranging from 2 to 6 bedrooms. How many bedrooms are you looking for?";
    }
    
    if (message.includes('tour') || message.includes('view') || message.includes('visit')) {
        return "Great! All our featured properties include immersive 360° virtual tours. You can explore them right from your browser. Would you like me to show you a specific property?";
    }
    
    if (message.includes('location') || message.includes('where') || message.includes('city')) {
        return "We have premium properties in New York, Los Angeles, Miami, Chicago, and San Francisco. Which city are you interested in?";
    }
    
    if (message.includes('agent') || message.includes('contact') || message.includes('realtor')) {
        return "We have expert agents ready to assist you! You can view all our agents on the Agents page, or I can connect you with a specialist based on your needs. What type of property are you looking for?";
    }
    
    if (message.includes('mortgage') || message.includes('loan') || message.includes('finance')) {
        return "I can provide general guidance, but for specific mortgage information, I recommend speaking with one of our financial partners. Would you like me to connect you with a mortgage specialist?";
    }
    
    if (message.includes('schedule') || message.includes('booking') || message.includes('appointment')) {
        return "You can schedule a viewing directly from any property page, or I can help you find the perfect property first. What are you looking for?";
    }
    
    // Default responses
    const defaultResponses = [
        "That's a great question! I'm here to help you find your dream property. Could you tell me more about what you're looking for?",
        "I'd love to help! Are you interested in buying or renting? What location are you considering?",
        "Let me assist you with that! We have amazing properties with 3D virtual tours. What's your primary interest - location, size, or price range?",
        "I'm Nova, your AI Property Guide! I can help you find properties, answer questions, and connect you with our expert agents. What would you like to know?"
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

// Property Filtering and Display
function initPropertyFilters() {
    const filterLocation = document.getElementById('filterLocation');
    const priceRange = document.getElementById('priceRange');
    const filterBedrooms = document.getElementById('filterBedrooms');
    const searchBtn = document.getElementById('searchBtn');
    const minPriceDisplay = document.getElementById('minPrice');
    const maxPriceDisplay = document.getElementById('maxPrice');
    
    // Update price display
    if (priceRange && maxPriceDisplay) {
        priceRange.addEventListener('input', function() {
            const value = parseInt(this.value);
            if (maxPriceDisplay) {
                maxPriceDisplay.textContent = formatPrice(value).replace('$', '').replace(/,/g, ',');
            }
        });
    }
    
    // Search button
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            performSearch();
        });
    }
}

function performSearch() {
    const location = document.getElementById('filterLocation')?.value || '';
    const maxPrice = parseInt(document.getElementById('priceRange')?.value) || 10000000;
    const bedrooms = document.getElementById('filterBedrooms')?.value || '';
    
    const filters = {
        location: location,
        maxPrice: maxPrice,
        bedrooms: bedrooms
    };
    
    // Store filters in sessionStorage for explorer page
    sessionStorage.setItem('propertyFilters', JSON.stringify(filters));
    
    // Redirect to explorer page
    window.location.href = 'explorer.html';
}

// Display Featured Properties
function displayFeaturedProperties() {
    const propertiesGrid = document.getElementById('propertiesGrid');
    if (!propertiesGrid) return;
    
    const featuredProperties = properties.filter(p => p.featured).slice(0, 6);
    
    propertiesGrid.innerHTML = featuredProperties.map(property => {
        const agent = getAgentById(property.agentId);
        return `
            <div class="property-card" onclick="window.location.href='explorer.html?id=${property.id}'">
                <div class="property-image-container">
                    <img src="${property.images[0]}" alt="${property.title}" class="property-image" onerror="this.style.background='linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'">
                    <div class="property-badge">Featured</div>
                </div>
                <div class="property-content">
                    <div class="property-price">${formatPrice(property.price)}</div>
                    <h3 class="property-title">${property.title}</h3>
                    <div class="property-location">
                        <span>📍</span>
                        <span>${property.location}</span>
                    </div>
                    <div class="property-features">
                        <div class="property-feature">
                            <span>🛏️</span>
                            <span>${property.bedrooms} Bed</span>
                        </div>
                        <div class="property-feature">
                            <span>🚿</span>
                            <span>${property.bathrooms} Bath</span>
                        </div>
                        <div class="property-feature">
                            <span>📐</span>
                            <span>${property.squareMeters}m²</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Contact Form Handler
function initContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            type: document.getElementById('contactType').value,
            message: document.getElementById('contactMessage').value
        };
        
        // Simulate form submission
        alert('Thank you for your message! We\'ll get back to you soon.\n\nNote: This is a demo. In production, this would send an email.');
        
        // Reset form
        contactForm.reset();
    });
}

// Initialize everything when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initChatbot();
    initPropertyFilters();
    displayFeaturedProperties();
    initContactForm();
    
    // Parallax effect for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const heroContent = hero.querySelector('.hero-content');
            if (heroContent) {
                heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
                heroContent.style.opacity = 1 - (scrolled / 500);
            }
        });
    }
});

