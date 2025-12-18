// Property Explorer Page JavaScript

let currentPropertyIndex = 0;
let filteredProperties = [];

document.addEventListener('DOMContentLoaded', function() {
    // Get property ID from URL or use filters
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id');
    
    // Check for filters from search
    const savedFilters = sessionStorage.getItem('propertyFilters');
    if (savedFilters) {
        const filters = JSON.parse(savedFilters);
        filteredProperties = filterProperties(filters);
        sessionStorage.removeItem('propertyFilters');
    } else {
        filteredProperties = properties;
    }
    
    // Load property
    if (propertyId) {
        const property = getPropertyById(propertyId);
        if (property) {
            currentPropertyIndex = filteredProperties.findIndex(p => p.id === parseInt(propertyId));
            if (currentPropertyIndex === -1) {
                filteredProperties = properties;
                currentPropertyIndex = properties.findIndex(p => p.id === parseInt(propertyId));
            }
            loadProperty(property);
        } else {
            loadProperty(filteredProperties[0] || properties[0]);
        }
    } else {
        loadProperty(filteredProperties[0] || properties[0]);
    }
    
    // Navigation buttons
    const prevBtn = document.getElementById('prevProperty');
    const nextBtn = document.getElementById('nextProperty');
    
    if (prevBtn) {
        prevBtn.addEventListener('click', function() {
            navigateProperty(-1);
        });
    }
    
    if (nextBtn) {
        nextBtn.addEventListener('click', function() {
            navigateProperty(1);
        });
    }
    
    // Fullscreen button
    const fullscreenBtn = document.getElementById('fullscreenBtn');
    if (fullscreenBtn) {
        fullscreenBtn.addEventListener('click', function() {
            toggleFullscreen();
        });
    }
    
    // Booking modal
    const bookViewingBtn = document.getElementById('bookViewingBtn');
    const bookingModal = document.getElementById('bookingModal');
    const closeBookingModal = document.getElementById('closeBookingModal');
    const bookingForm = document.getElementById('bookingForm');
    
    if (bookViewingBtn) {
        bookViewingBtn.addEventListener('click', function() {
            if (bookingModal) {
                bookingModal.classList.add('active');
            }
        });
    }
    
    if (closeBookingModal) {
        closeBookingModal.addEventListener('click', function() {
            if (bookingModal) {
                bookingModal.classList.remove('active');
            }
        });
    }
    
    if (bookingModal) {
        bookingModal.addEventListener('click', function(e) {
            if (e.target === bookingModal) {
                bookingModal.classList.remove('active');
            }
        });
    }
    
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Viewing scheduled! We\'ll confirm the details via email.\n\nNote: This is a demo. In production, this would send a confirmation email.');
            bookingModal.classList.remove('active');
            bookingForm.reset();
        });
    }
    
    // Ask AI button
    const askAIBtn = document.getElementById('askAIBtn');
    if (askAIBtn) {
        askAIBtn.addEventListener('click', function() {
            openChatbot();
            // Pre-fill chatbot with property question
            setTimeout(() => {
                const input = document.getElementById('chatbotInput');
                if (input) {
                    const currentProperty = filteredProperties[currentPropertyIndex] || properties[0];
                    input.value = `Tell me more about ${currentProperty.title}`;
                    const sendBtn = document.getElementById('chatbotSend');
                    if (sendBtn) {
                        sendBtn.click();
                    }
                }
            }, 500);
        });
    }
});

function loadProperty(property) {
    if (!property) return;
    
    // Update title
    const propertyTitle = document.getElementById('propertyTitle');
    if (propertyTitle) {
        propertyTitle.textContent = property.title;
    }
    
    // Update price
    const propertyPrice = document.getElementById('propertyPrice');
    if (propertyPrice) {
        propertyPrice.textContent = formatPrice(property.price);
    }
    
    // Update details
    const propertyLocation = document.getElementById('propertyLocation');
    if (propertyLocation) {
        propertyLocation.textContent = property.location;
    }
    
    const propertyBedrooms = document.getElementById('propertyBedrooms');
    if (propertyBedrooms) {
        propertyBedrooms.textContent = property.bedrooms;
    }
    
    const propertyBathrooms = document.getElementById('propertyBathrooms');
    if (propertyBathrooms) {
        propertyBathrooms.textContent = property.bathrooms;
    }
    
    const propertySize = document.getElementById('propertySize');
    if (propertySize) {
        propertySize.textContent = `${property.squareMeters} m²`;
    }
    
    const propertyDescription = document.getElementById('propertyDescription');
    if (propertyDescription) {
        propertyDescription.textContent = property.description;
    }
    
    // Update agent info
    const agent = getAgentById(property.agentId);
    const agentAvatar = document.getElementById('agentAvatar');
    const agentName = document.getElementById('agentName');
    
    if (agentAvatar && agent) {
        agentAvatar.textContent = agent.avatar;
    }
    if (agentName && agent) {
        agentName.textContent = agent.name;
    }
    
    // Load 360° tour
    loadPanoramaViewer(property.tour360);
    
    // Load gallery
    loadGallery(property.images);
    
    // Update URL without reload
    const newUrl = `explorer.html?id=${property.id}`;
    window.history.pushState({ propertyId: property.id }, '', newUrl);
}

function loadPanoramaViewer(tourUrl) {
    const panoramaViewer = document.getElementById('panoramaViewer');
    if (!panoramaViewer) return;
    
    // For demo purposes, we'll show a placeholder
    // In production, you would embed an actual 360° viewer like:
    // - Momento360 embed
    // - Matterport embed
    // - Custom Three.js panorama viewer
    
    panoramaViewer.innerHTML = `
        <div class="viewer-placeholder">
            <div style="font-size: 4rem; margin-bottom: 1rem;">🏛️</div>
            <h3 style="color: var(--accent-gold); margin-bottom: 0.5rem;">360° Virtual Tour</h3>
            <p style="color: var(--text-secondary); margin-bottom: 1rem;">Interactive 3D Property Viewer</p>
            <p style="color: var(--text-tertiary); font-size: 0.875rem;">
                Click and drag to explore • Scroll to zoom
            </p>
            <div style="margin-top: 2rem; padding: 1rem; background: rgba(212, 175, 55, 0.1); border-radius: 8px; border: 1px solid rgba(212, 175, 55, 0.3);">
                <p style="font-size: 0.875rem; color: var(--text-secondary);">
                    <strong>Demo Mode:</strong> In production, this would display an embedded 360° panorama viewer.
                    <br>Tour URL: ${tourUrl}
                </p>
            </div>
        </div>
    `;
    
    // Add interactive effect
    let isDragging = false;
    let startX = 0;
    let startY = 0;
    let currentX = 0;
    let currentY = 0;
    
    panoramaViewer.addEventListener('mousedown', function(e) {
        isDragging = true;
        startX = e.clientX;
        startY = e.clientY;
    });
    
    document.addEventListener('mousemove', function(e) {
        if (!isDragging) return;
        currentX = e.clientX - startX;
        currentY = e.clientY - startY;
        panoramaViewer.style.transform = `perspective(1000px) rotateY(${currentX * 0.1}deg) rotateX(${-currentY * 0.1}deg)`;
    });
    
    document.addEventListener('mouseup', function() {
        isDragging = false;
    });
}

function loadGallery(images) {
    const propertyGallery = document.getElementById('propertyGallery');
    if (!propertyGallery) return;
    
    propertyGallery.innerHTML = images.map((image, index) => `
        <div class="gallery-item" onclick="openGalleryModal(${index})">
            <img src="${image}" alt="Property image ${index + 1}" onerror="this.style.background='linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)'">
        </div>
    `).join('');
}

function navigateProperty(direction) {
    currentPropertyIndex += direction;
    
    if (currentPropertyIndex < 0) {
        currentPropertyIndex = filteredProperties.length - 1;
    } else if (currentPropertyIndex >= filteredProperties.length) {
        currentPropertyIndex = 0;
    }
    
    const property = filteredProperties[currentPropertyIndex];
    if (property) {
        loadProperty(property);
    }
}

function toggleFullscreen() {
    const viewerWrapper = document.querySelector('.viewer-wrapper');
    if (!viewerWrapper) return;
    
    if (!document.fullscreenElement) {
        viewerWrapper.requestFullscreen().catch(err => {
            alert('Error attempting to enable fullscreen mode');
        });
    } else {
        document.exitFullscreen();
    }
}

function openGalleryModal(index) {
    // Simple gallery modal (can be enhanced)
    const property = filteredProperties[currentPropertyIndex] || properties[0];
    const image = property.images[index];
    
    // Create modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.innerHTML = `
        <div class="modal-content glass-card" style="max-width: 90vw; max-height: 90vh;">
            <div class="modal-header">
                <h2>Property Gallery</h2>
                <button class="modal-close" onclick="this.closest('.modal').remove()">×</button>
            </div>
            <div style="text-align: center;">
                <img src="${image}" alt="Property image" style="max-width: 100%; max-height: 70vh; border-radius: 8px;">
            </div>
        </div>
    `;
    
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    document.body.appendChild(modal);
}


