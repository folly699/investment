// Agents Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    displayAgents();
});

function displayAgents() {
    const agentsGrid = document.getElementById('agentsGrid');
    if (!agentsGrid) return;
    
    agentsGrid.innerHTML = agents.map(agent => {
        return `
            <div class="agent-card">
                <div class="agent-avatar">${agent.avatar}</div>
                <h3 class="agent-name">${agent.name}</h3>
                <p class="agent-title">${agent.title}</p>
                <div class="agent-stats">
                    <div class="agent-stat">
                        <div class="agent-stat-value">${agent.propertiesSold}+</div>
                        <div class="agent-stat-label">Properties Sold</div>
                    </div>
                    <div class="agent-stat">
                        <div class="agent-stat-value">${agent.yearsExperience}</div>
                        <div class="agent-stat-label">Years Experience</div>
                    </div>
                </div>
                <div class="agent-specialties" style="margin: 1rem 0; padding: 1rem 0; border-top: 1px solid var(--glass-border); border-bottom: 1px solid var(--glass-border);">
                    <p style="font-size: 0.75rem; color: var(--text-secondary); text-transform: uppercase; letter-spacing: 0.5px; margin-bottom: 0.5rem;">Specialties</p>
                    <div style="display: flex; flex-wrap: wrap; gap: 0.5rem;">
                        ${agent.specialties.map(spec => `
                            <span style="padding: 0.25rem 0.75rem; background: rgba(212, 175, 55, 0.1); border: 1px solid rgba(212, 175, 55, 0.3); border-radius: 12px; font-size: 0.75rem; color: var(--accent-gold);">${spec}</span>
                        `).join('')}
                    </div>
                </div>
                <div class="agent-contact">
                    <a href="https://wa.me/${agent.phone.replace(/[^0-9]/g, '')}" target="_blank" class="agent-contact-btn whatsapp">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M10 2C5.58 2 2 5.13 2 9C2 10.5 2.5 11.9 3.3 13.1L2 18L7.1 16.7C8.2 17.4 9.55 17.8 11 17.8C15.42 17.8 19 14.67 19 10.8C19 6.93 15.42 2 10 2Z" fill="currentColor"/>
                        </svg>
                        WhatsApp
                    </a>
                    <a href="mailto:${agent.email}" class="agent-contact-btn email">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                            <path d="M2 5L10 10L18 5M2 5L2 15L18 15L18 5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                        </svg>
                        Email
                    </a>
                </div>
            </div>
        `;
    }).join('');
}


