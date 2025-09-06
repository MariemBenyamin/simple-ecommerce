class ShoppingCart {
    constructor() {
        this.cart = CartUtils.getCart();
        this.init();
    }

    init() {
        this.renderCart();
        this.setupEventListeners();
    }

    renderCart() {
        const cartContent = document.getElementById('cart-content');
        const cartSummary = document.getElementById('cart-summary');

        if (!cartContent || !cartSummary) return;

        if (this.cart.length === 0) {
            this.renderEmptyCart(cartContent);
            cartSummary.innerHTML = '';
            return;
        }

        this.renderCartItems(cartContent);
        this.renderCartSummary(cartSummary);
    }

    renderEmptyCart(container) {
        container.innerHTML = `
            <div class="empty-cart">
                <h3>Your cart is empty</h3>
                <p>Looks like you haven't added any products to your cart yet.</p>
                <a href="index.html" class="btn btn-primary">Continue Shopping</a>
            </div>
        `;
    }

    renderCartItems(container) {
        const cartItemsHTML = this.cart.map(item => {
            const product = ProductUtils.findById(item.productId);
            if (!product) return '';

            const itemTotal = product.price * item.quantity;

            return `
                <div class="cart-item" data-product-id="${product.id}">
                    <img src="${product.image}" alt="${product.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h3>${product.name}</h3>
                        <div class="price">${ProductUtils.formatPrice(product.price)} each</div>
                    </div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn decrease-btn" data-product-id="${product.id}">-</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                    </div>
                    <div class="cart-item-total">${ProductUtils.formatPrice(itemTotal)}</div>
                    <button class="btn btn-danger remove-btn" data-product-id="${product.id}">Remove</button>
                </div>
            `;
        }).join('');

        container.innerHTML = cartItemsHTML;
    }

    renderCartSummary(container) {
        const total = CartUtils.getCartTotal();
        const itemCount = CartUtils.getCartCount();

        container.innerHTML = `
            <h3>Order Summary</h3>
            <div class="summary-details">
                <div class="summary-line">
                    <span>Items (${itemCount}):</span>
                    <span>${ProductUtils.formatPrice(total)}</span>
                </div>
                <div class="summary-line">
                    <span>Shipping:</span>
                    <span>Free</span>
                </div>
                <hr style="margin: 1rem 0; border: none; border-top: 1px solid var(--gray-200);">
                <div class="cart-total">
                    <span>Total:</span>
                    <span>${ProductUtils.formatPrice(total)}</span>
                </div>
            </div>
            <div class="cart-actions">
                <button class="checkout-btn" id="checkout-btn">Proceed to Checkout</button>
                <button class="btn btn-secondary" id="clear-cart-btn" style="width: 100%; margin-top: 0.5rem;">Clear Cart</button>
            </div>
        `;
    }

    setupEventListeners() {
        document.addEventListener('click', (e) => {
            const productId = parseInt(e.target.getAttribute('data-product-id'));

            if (e.target.classList.contains('increase-btn')) {
                this.updateQuantity(productId, 1);
            } else if (e.target.classList.contains('decrease-btn')) {
                this.updateQuantity(productId, -1);
            } else if (e.target.classList.contains('remove-btn')) {
                this.removeItem(productId);
            } else if (e.target.id === 'checkout-btn') {
                this.proceedToCheckout();
            } else if (e.target.id === 'clear-cart-btn') {
                this.clearCart();
            }
        });
    }

    updateQuantity(productId, change) {
        const item = this.cart.find(item => item.productId === productId);
        if (!item) return;

        const newQuantity = item.quantity + change;
        
        if (newQuantity <= 0) {
            this.removeItem(productId);
            return;
        }

        CartUtils.updateQuantity(productId, newQuantity);
        this.cart = CartUtils.getCart();
        this.renderCart();

        // Show notification
        const product = ProductUtils.findById(productId);
        const action = change > 0 ? 'increased' : 'decreased';
        this.showNotification(`${product.name} quantity ${action}`);
    }

    removeItem(productId) {
        const product = ProductUtils.findById(productId);
        
        if (confirm(`Remove ${product.name} from your cart?`)) {
            CartUtils.removeFromCart(productId);
            this.cart = CartUtils.getCart();
            this.renderCart();
            this.showNotification(`${product.name} removed from cart`);
        }
    }

    clearCart() {
        if (confirm('Are you sure you want to clear your entire cart?')) {
            CartUtils.clearCart();
            this.cart = [];
            this.renderCart();
            this.showNotification('Cart cleared');
        }
    }

    proceedToCheckout() {
        const total = CartUtils.getCartTotal();
        const itemCount = CartUtils.getCartCount();
        
        alert(`Checkout feature coming soon!\n\nOrder Summary:\n${itemCount} items\nTotal: ${ProductUtils.formatPrice(total)}`);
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

// Initialize when page loads
document.addEventListener('DOMContentLoaded', () => {
    new ShoppingCart();
});