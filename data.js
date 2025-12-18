// Property Data Structure
const properties = [
    {
        id: 1,
        title: "Luxury Penthouse Downtown",
        price: 4500000,
        city: "New York",
        location: "Manhattan, NY",
        bedrooms: 4,
        bathrooms: 3,
        squareMeters: 350,
        description: "Stunning penthouse with panoramic city views. Features floor-to-ceiling windows, modern finishes, and a private rooftop terrace. Located in the heart of Manhattan with access to world-class amenities.",
        tour360: "https://momento360.com/e/u/example1",
        images: [
            "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
        ],
        agentId: 1,
        featured: true
    },
    {
        id: 2,
        title: "Modern Beachfront Villa",
        price: 8200000,
        city: "Miami",
        location: "Miami Beach, FL",
        bedrooms: 5,
        bathrooms: 4,
        squareMeters: 520,
        description: "Exclusive beachfront property with direct ocean access. Contemporary design meets luxury living. Features infinity pool, private beach, and state-of-the-art smart home technology.",
        tour360: "https://momento360.com/e/u/example2",
        images: [
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
        ],
        agentId: 2,
        featured: true
    },
    {
        id: 3,
        title: "Historic Brownstone Renovation",
        price: 3200000,
        city: "New York",
        location: "Brooklyn Heights, NY",
        bedrooms: 3,
        bathrooms: 2,
        squareMeters: 280,
        description: "Beautifully restored historic brownstone with original architectural details preserved. Modern updates throughout while maintaining classic charm. Private garden and rooftop deck.",
        tour360: "https://momento360.com/e/u/example3",
        images: [
            "https://images.unsplash.com/photo-1600607688969-a5dcd32246c8?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800"
        ],
        agentId: 1,
        featured: true
    },
    {
        id: 4,
        title: "Sky-High Loft with Views",
        price: 2800000,
        city: "Los Angeles",
        location: "Downtown LA, CA",
        bedrooms: 2,
        bathrooms: 2,
        squareMeters: 220,
        description: "Sophisticated loft conversion in the heart of downtown. High ceilings, exposed brick, and floor-to-ceiling windows offer stunning city views. Perfect for urban professionals.",
        tour360: "https://momento360.com/e/u/example4",
        images: [
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
            "https://images.unsplash.com/photo-1600607688969-a5dcd32246c8?w=800"
        ],
        agentId: 3,
        featured: true
    },
    {
        id: 5,
        title: "Luxury Estate with Pool",
        price: 12500000,
        city: "Los Angeles",
        location: "Beverly Hills, CA",
        bedrooms: 6,
        bathrooms: 5,
        squareMeters: 850,
        description: "Magnificent estate on prestigious street. Features include tennis court, wine cellar, home theater, and guest house. Meticulously landscaped grounds with resort-style pool and spa.",
        tour360: "https://momento360.com/e/u/example5",
        images: [
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800"
        ],
        agentId: 3,
        featured: true
    },
    {
        id: 6,
        title: "Waterfront Modern Home",
        price: 6800000,
        city: "Miami",
        location: "Key Biscayne, FL",
        bedrooms: 4,
        bathrooms: 3,
        squareMeters: 420,
        description: "Architectural masterpiece on the water. Floor-to-ceiling glass walls, private dock, and seamless indoor-outdoor living. Designed for entertaining with open-concept layout.",
        tour360: "https://momento360.com/e/u/example6",
        images: [
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800",
            "https://images.unsplash.com/photo-1600607688969-a5dcd32246c8?w=800",
            "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800"
        ],
        agentId: 2,
        featured: true
    },
    {
        id: 7,
        title: "Contemporary Townhouse",
        price: 1950000,
        city: "Chicago",
        location: "Lincoln Park, IL",
        bedrooms: 3,
        bathrooms: 2,
        squareMeters: 240,
        description: "Stylish townhouse in desirable neighborhood. Recently renovated with high-end finishes. Private garage, rooftop deck, and close to parks and restaurants.",
        tour360: "https://momento360.com/e/u/example7",
        images: [
            "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800",
            "https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800"
        ],
        agentId: 4,
        featured: false
    },
    {
        id: 8,
        title: "Penthouse with Terrace",
        price: 5500000,
        city: "San Francisco",
        location: "Pacific Heights, CA",
        bedrooms: 3,
        bathrooms: 3,
        squareMeters: 320,
        description: "Elegant penthouse with private terrace and bay views. Premium finishes throughout, chef's kitchen, and master suite with spa-like bathroom. Building amenities include concierge and fitness center.",
        tour360: "https://momento360.com/e/u/example8",
        images: [
            "https://images.unsplash.com/photo-1600607688969-a5dcd32246c8?w=800",
            "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800",
            "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=800"
        ],
        agentId: 5,
        featured: false
    }
];

// Agents Data Structure
const agents = [
    {
        id: 1,
        name: "Sarah Mitchell",
        title: "Senior Luxury Specialist",
        avatar: "👩‍💼",
        email: "sarah@novarealty.com",
        phone: "+1 (555) 123-4567",
        propertiesSold: 127,
        yearsExperience: 12,
        specialties: ["Luxury Condos", "Penthouses", "Historic Properties"]
    },
    {
        id: 2,
        name: "James Rodriguez",
        title: "Beachfront Expert",
        avatar: "👨‍💼",
        email: "james@novarealty.com",
        phone: "+1 (555) 234-5678",
        propertiesSold: 89,
        yearsExperience: 8,
        specialties: ["Waterfront Properties", "Luxury Estates", "Investment Properties"]
    },
    {
        id: 3,
        name: "Emily Chen",
        title: "West Coast Specialist",
        avatar: "👩‍💼",
        email: "emily@novarealty.com",
        phone: "+1 (555) 345-6789",
        propertiesSold: 156,
        yearsExperience: 15,
        specialties: ["Modern Homes", "Estate Properties", "Luxury Lofts"]
    },
    {
        id: 4,
        title: "Midwest Real Estate Pro",
        name: "Michael Thompson",
        avatar: "👨‍💼",
        email: "michael@novarealty.com",
        phone: "+1 (555) 456-7890",
        propertiesSold: 94,
        yearsExperience: 10,
        specialties: ["Family Homes", "Townhouses", "Urban Properties"]
    },
    {
        id: 5,
        name: "Jessica Park",
        title: "Bay Area Luxury Expert",
        avatar: "👩‍💼",
        email: "jessica@novarealty.com",
        phone: "+1 (555) 567-8901",
        propertiesSold: 112,
        yearsExperience: 11,
        specialties: ["Penthouses", "Luxury Condos", "Tech Executive Homes"]
    }
];

// Helper function to format price
function formatPrice(price) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(price);
}

// Helper function to get property by ID
function getPropertyById(id) {
    return properties.find(p => p.id === parseInt(id));
}

// Helper function to get agent by ID
function getAgentById(id) {
    return agents.find(a => a.id === parseInt(id));
}

// Helper function to filter properties
function filterProperties(filters) {
    return properties.filter(property => {
        if (filters.location && property.city.toLowerCase() !== filters.location.toLowerCase()) {
            return false;
        }
        if (filters.minPrice && property.price < filters.minPrice) {
            return false;
        }
        if (filters.maxPrice && property.price > filters.maxPrice) {
            return false;
        }
        if (filters.bedrooms && property.bedrooms < parseInt(filters.bedrooms)) {
            return false;
        }
        return true;
    });
}


