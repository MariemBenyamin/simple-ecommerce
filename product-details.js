class ProductDetail {
    constructor() {
        this.productId = URLUtils.getParam('id');
        this.product = null;
        this.quantity = 1;
        this.init();
    }

    init() {
        if (!this.productId) {
            this.showError('Product not found');
            return;
        }

        this.product = ProductUtils.findById(this.productId);
        
        if (!this.product) {
            this.showError('Product not found');
            return;
        }

        this.renderProduct();
        this.setupEventListeners();
        this.updatePageTitle();
    }

    renderProduct() {
        const container = document.getElementById('product-detail');
        
        if (!container) return;

        container.innerHTML = `
            <div class="product-detail-image-container">
                <img src="${this.product.image}" alt="${this.product.name}" class="product-detail-image">
            </div>
            <div class="product-detail-info">
                <h2>${this.product.name}</h2>
                <div class="price">${ProductUtils.formatPrice(this.product.price)}</div>
                <div class="description">${this.product.description}</div>
                
                <div class="product-options">
                    <div class="quantity-section">
                        <label for="quantity">Quantity:</label>
                        <div class="quantity-controls">
                            <button class="quantity-btn" id="decrease-qty">-</button>
                            <span class="quantity-display" id="quantity-display">${this.quantity}</span>
                            <button class="quantity-btn" id="increase-qty">+</button>
                        </div>
                    </div>
                    
                    <div class="action-buttons">
                        <button class="btn btn-primary" id="add-to-cart-btn">
                            Add ${this.quantity} to Cart - ${ProductUtils.formatPrice(this.product.price * this.quantity)}
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    setupEventListeners() {
        // Back button
        const backBtn = document.getElementById('back-btn');
        if (backBtn) {
            backBtn.addEventListener('click', () => {
                window.history.back();
            });
        }

        // Quantity controls
        document.addEventListener('click', (e) => {
            if (e.target.id === 'decrease-qty') {
                this.updateQuantity(this.quantity - 1);
            } else if (e.target.id === 'increase-qty') {
                this.updateQuantity(this.quantity + 1);
            } else if (e.target.id === 'add-to-cart-btn') {
                this.addToCart();
            }
        });

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                window.history.back();
            }
        });
    }

    updateQuantity(newQuantity) {
        if (newQuantity < 1) return;
        
        this.quantity = newQuantity;
        
        // Update display
        const quantityDisplay = document.getElementById('quantity-display');
        const addToCartBtn = document.getElementById('add-to-cart-btn');
        
        if (quantityDisplay) {
            quantityDisplay.textContent = this.quantity;
        }
        
        if (addToCartBtn) {
            addToCartBtn.innerHTML = `
                Add ${this.quantity} to Cart - ${ProductUtils.formatPrice(this.product.price * this.quantity)}
            `;
        }
    }

    addToCart() {
        CartUtils.addToCart(this.product.id, this.quantity);
        
        const button = document.getElementById('add-to-cart-btn');
        const originalHTML = button.innerHTML;
        
        // Visual feedback
        button.innerHTML = `✓ Added to Cart!`;
        button.classList.remove('btn-primary');
        button.classList.add('btn-success');
        button.disabled = true;
        
        setTimeout(() => {
            button.innerHTML = originalHTML;
            button.classList.remove('btn-success');
            button.classList.add('btn-primary');
            button.disabled = false;
        }, 2000);

        // Show notification
        this.showNotification(`${this.quantity} ${this.product.name}${this.quantity > 1 ? 's' : ''} added to cart!`);
    }

    updatePageTitle() {
        document.title = `${this.product.name} - TechShop`;
    }

    showError(message) {
        const container = document.getElementById('product-detail');
        if (container) {
            container.innerHTML = `
                <div class="error-message">
                    <h2>Error</h2>
                    <p>${message}</p>
                    <a href="index.html" class="btn btn-primary">Back to Products</a>
                </div>
            `;
        }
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
        }, 3000);
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ProductDetail();
});