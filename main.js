class ProductListing {
    constructor() {
        this.currentProducts = products;
        this.init();
    }

    init() {
        this.renderProducts();
        this.setupSearch();
        this.setupEventListeners();
    }

    renderProducts(productsToRender = this.currentProducts) {
        const grid = document.getElementById('products-grid');
        
        if (!grid) return;

        if (productsToRender.length === 0) {
            grid.innerHTML = `
                <div class="no-products">
                    <h3>No products found</h3>
                    <p>Try adjusting your search terms</p>
                </div>
            `;
            return;
        }

        grid.innerHTML = productsToRender.map(product => `
            <div class="product-card" data-product-id="${product.id}">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <h3 class="product-name">${product.name}</h3>
                    <div class="product-price">${ProductUtils.formatPrice(product.price)}</div>
                    <div class="product-actions">
                        <button class="btn btn-secondary view-details-btn" data-product-id="${product.id}">
                            View Details
                        </button>
                        <button class="btn btn-primary add-to-cart-btn" data-product-id="${product.id}">
                            Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');

        // Animate cards
        const cards = grid.querySelectorAll('.product-card');
        cards.forEach((card, index) => {
            card.style.animationDelay = `${index * 0.1}s`;
        });
    }

    setupSearch() {
        const searchInput = document.getElementById('search-input');
        const searchBtn = document.getElementById('search-btn');

        if (!searchInput || !searchBtn) return;

        const performSearch = () => {
            const query = searchInput.value.trim();
            this.currentProducts = ProductUtils.search(query);
            this.renderProducts(this.currentProducts);
        };

        searchBtn.addEventListener('click', performSearch);
        
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch();
            }
        });

        // Real-time search with debouncing
        let searchTimeout;
        searchInput.addEventListener('input', () => {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(performSearch, 300);
        });
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            // Handle View Details button
            if (e.target.classList.contains('view-details-btn')) {
                const productId = e.target.getAttribute('data-product-id');
                this.viewProductDetails(productId);
            }

            // Handle Add to Cart button
            if (e.target.classList.contains('add-to-cart-btn')) {
                const productId = parseInt(e.target.getAttribute('data-product-id'));
                this.addToCart(productId, e.target);
            }

            // Handle product card click (except buttons)
            if (e.target.closest('.product-card') && !e.target.closest('.product-actions')) {
                const productCard = e.target.closest('.product-card');
                const productId = productCard.getAttribute('data-product-id');
                this.viewProductDetails(productId);
            }
        });
    }

    viewProductDetails(productId) {
        window.location.href = `product-details.html?id=${productId}`;
    }

    addToCart(productId, button) {
        CartUtils.addToCart(productId, 1);
        
        // Visual feedback
        const originalText = button.textContent;
        button.textContent = 'Added!';
        button.classList.remove('btn-primary');
        button.classList.add('btn-success');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('btn-success');
            button.classList.add('btn-primary');
        }, 1500);

        // Show notification
        this.showNotification('Product added to cart!');
    }

    showNotification(message) {
        // Create notification element
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            background-color: var(--accent-color);
            color: white;
            padding: 1rem 1.5rem;
            border-radius: var(--border-radius);
            box-shadow: var(--shadow-lg);
            z-index: 1000;
            transform: translateX(100%);
            transition: transform 0.3s ease;
        `;

        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Animate out and remove
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.parentNode.removeChild(notification);
                }
            }, 300);
        }, 2000);
    }
}

// Initialize the product listing when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new ProductListing();
});