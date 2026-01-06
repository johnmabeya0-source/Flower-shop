// Products Data
const products = [
    {
        id: 1,
        name: "Rose Elegance Bouquet",
        description: "A stunning arrangement of 12 red roses with baby's breath and greenery.",
        price: 45.99,
        image: "images/rose-bouquet.jpg",
        category: "bouquet",
        tags: ["romantic", "popular", "valentine"]
    },
    {
        id: 2,
        name: "Spring Tulip Collection",
        description: "Bright and cheerful mix of pink, yellow, and purple tulips.",
        price: 32.50,
        image: "images/tulips.jpg",
        category: "bouquet",
        tags: ["spring", "colorful", "cheerful"]
    },
    {
        id: 3,
        name: "Sunshine Sunflowers",
        description: "Large, vibrant sunflowers that bring summer indoors.",
        price: 38.75,
        image: "images/sunflowers.jpg",
        category: "single",
        tags: ["summer", "bright", "large"]
    },
    {
        id: 4,
        name: "Elegant White Lilies",
        description: "Pure white lilies symbolizing purity and majesty.",
        price: 42.99,
        image: "images/lilies.jpg",
        category: "bouquet",
        tags: ["elegant", "pure", "wedding"]
    },
    {
        id: 5,
        name: "Exotic Orchid Plant",
        description: "Potted purple orchid that blooms for months.",
        price: 55.00,
        image: "images/orchids.jpg",
        category: "succulent",
        tags: ["exotic", "long-lasting", "indoor"]
    },
    {
        id: 6,
        name: "Succulent Garden",
        description: "Collection of 5 different succulents in a ceramic pot.",
        price: 28.99,
        image: "images/succulents.jpg",
        category: "succulent",
        tags: ["low-maintenance", "modern", "desk"]
    },
    {
        id: 7,
        name: "Autumn Harvest Mix",
        description: "Seasonal flowers in warm orange, red, and yellow tones.",
        price: 39.99,
        image: "images/autumn.jpg",
        category: "seasonal",
        tags: ["autumn", "warm", "seasonal"]
    },
    {
        id: 8,
        name: "Winter Wonderland",
        description: "White roses, eucalyptus, and pine cones for a festive look.",
        price: 52.50,
        image: "images/winter.jpg",
        category: "seasonal",
        tags: ["winter", "festive", "holiday"]
    }
];

// Initialize products on page load
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    setupFilters();
});

// Render products to the page
function renderProducts(filter = 'all') {
    const container = document.getElementById('products-container') || 
                      document.getElementById('featured-products');
    
    if (!container) return;
    
    // Clear container
    container.innerHTML = '';
    
    // Filter products
    let filteredProducts = products;
    if (filter !== 'all') {
        filteredProducts = products.filter(product => product.category === filter);
    }
    
    // For homepage, show only 4 featured products
    if (container.id === 'featured-products') {
        filteredProducts = filteredProducts.slice(0, 4);
    }
    
    // Create product cards
    filteredProducts.forEach(product => {
        const productCard = createProductCard(product);
        container.appendChild(productCard);
    });
}

// Create a product card element
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.innerHTML = `
        <div class="product-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description}</p>
            <div class="product-price">$${product.price.toFixed(2)}</div>
            <button class="add-to-cart" onclick="addToCart(
                ${product.id}, 
                '${product.name.replace("'", "\\'")}', 
                ${product.price}, 
                '${product.image}'
            )">
                <i class="fas fa-cart-plus"></i> Add to Cart
            </button>
        </div>
    `;
    
    return card;
}

// Setup filter buttons
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            // Get filter value
            const filter = this.getAttribute('data-filter');
            
            // Render filtered products
            renderProducts(filter);
        });
    });
}

