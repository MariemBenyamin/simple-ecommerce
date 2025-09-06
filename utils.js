// Cart utilities
const CartUtils = {
    // Get cart from localStorage
    getCart() {
        const cart = localStorage.getItem('shopping_cart');
        return cart ? JSON.parse(cart) : [];
    },

    // Save cart to localStorage
    saveCart(cart) {
        localStorage.setItem('shopping_cart', JSON.stringify(cart));
        this.updateCartCount();
    },

    // Add item to cart
    addToCart(productId, quantity = 1) {
        const cart = this.getCart();
        const existingItem = cart.find(item => item.productId === productId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cart.push({ productId, quantity });
        }
        
        this.saveCart(cart);
        return cart;
    },

    // Remove item from cart
    removeFromCart(productId) {
        const cart = this.getCart();
        const updatedCart = cart.filter(item => item.productId !== productId);
        this.saveCart(updatedCart);
        return updatedCart;
    },

    // Update item quantity
    updateQuantity(productId, quantity) {
        const cart = this.getCart();
        const item = cart.find(item => item.productId === productId);
        
        if (item) {
            if (quantity <= 0) {
                return this.removeFromCart(productId);
            }
            item.quantity = quantity;
            this.saveCart(cart);
        }
        
        return cart;
    },

    // Get cart total count
    getCartCount() {
        const cart = this.getCart();
        return cart.reduce((total, item) => total + item.quantity, 0);
    },

    // Get cart total price
    getCartTotal() {
        const cart = this.getCart();
        return cart.reduce((total, item) => {
            const product = products.find(p => p.id === item.productId);
            return total + (product ? product.price * item.quantity : 0);
        }, 0);
    },

    // Update cart count display
    updateCartCount() {
        const cartCountElements = document.querySelectorAll('#cart-count');
        const count = this.getCartCount();
        cartCountElements.forEach(element => {
            if (element) {
                element.textContent = count;
            }
        });
    },

    // Clear entire cart
    clearCart() {
        localStorage.removeItem('shopping_cart');
        this.updateCartCount();
    }
};

// Product utilities
const ProductUtils = {
    // Find product by ID
    findById(id) {
        return products.find(product => product.id === parseInt(id));
    },

    // Search products
    search(query) {
        if (!query) return products;
        
        const searchTerm = query.toLowerCase();
        return products.filter(product =>
            product.name.toLowerCase().includes(searchTerm) ||
            product.description.toLowerCase().includes(searchTerm)
        );
    },

    // Format price
    formatPrice(price) {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(price);
    }
};

// URL utilities
const URLUtils = {
    // Get URL parameter
    getParam(param) {
        const urlParams = new URLSearchParams(window.location.search);
        return urlParams.get(param);
    },

    // Set URL parameter
    setParam(param, value) {
        const url = new URL(window.location);
        url.searchParams.set(param, value);
        window.history.pushState({}, '', url);
    }
};

// DOM utilities
const DOMUtils = {
    // Create element with attributes
    createElement(tag, attributes = {}, innerHTML = '') {
        const element = document.createElement(tag);
        
        Object.keys(attributes).forEach(key => {
            if (key === 'className') {
                element.className = attributes[key];
            } else {
                element.setAttribute(key, attributes[key]);
            }
        });
        
        if (innerHTML) {
            element.innerHTML = innerHTML;
        }
        
        return element;
    },

    // Show loading state
    showLoading(container) {
        container.innerHTML = '<div class="loading">Loading...</div>';
    },

    // Show error message
    showError(container, message) {
        container.innerHTML = `<div class="error">${message}</div>`;
    }
};

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', () => {
    CartUtils.updateCartCount();
});