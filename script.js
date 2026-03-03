/**
 * Mehran Sindh - Premium Heritage Shop
 * Core Interactions Script
 */

document.addEventListener('DOMContentLoaded', () => {
    // 1. Sticky Header & Top Bar Logic
    const header = document.getElementById('main-header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('header-scrolled');
        } else {
            header.classList.remove('header-scrolled');
        }
    });

    // 2. Search Logic (Enhanced for Global & Real-time)
    const searchInput = document.querySelector('.search-bar input');
    const searchBtn = document.querySelector('.search-bar button');

    function performSearch(term) {
        const products = document.querySelectorAll('.product-card');
        const searchVal = term.toLowerCase();

        // If we are on a page with products, filter them
        if (products.length > 0) {
            products.forEach(product => {
                const name = product.getAttribute('data-name').toLowerCase();
                const category = product.getAttribute('data-category').toLowerCase();

                if (name.includes(searchVal) || category.includes(searchVal)) {
                    product.classList.remove('hidden');
                } else {
                    product.classList.add('hidden');
                }
            });
        } else {
            // If on Home/About and we have a search term, redirect to Shop
            if (searchVal.length > 2) {
                window.location.href = `shop.html?search=${encodeURIComponent(searchVal)}`;
            }
        }
    }

    if (searchInput) {
        // Real-time filtering
        searchInput.addEventListener('input', (e) => {
            performSearch(e.target.value);
        });

        // Trigger on "Enter" key
        searchInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                performSearch(searchInput.value);
            }
        });
    }

    if (searchBtn) {
        searchBtn.addEventListener('click', () => {
            performSearch(searchInput.value);
        });
    }

    // Handle Search from URL (for cross-page results)
    const urlParams = new URLSearchParams(window.location.search);
    const searchQuery = urlParams.get('search');
    if (searchQuery && searchInput) {
        searchInput.value = searchQuery;
        performSearch(searchQuery);
    }

    // 3. Reveal Animations on Scroll
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                entry.target.classList.add('active'); // Supporting both naming conventions in CSS
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // 4. Wishlist Toggle
    const wishlistBtns = document.querySelectorAll('.wishlist-btn');
    wishlistBtns.forEach(btn => {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            const icon = this.querySelector('i');
            if (icon.classList.contains('fa-regular')) {
                icon.classList.remove('fa-regular');
                icon.classList.add('fa-solid');
                icon.style.color = 'var(--ajrak-red)';
            } else {
                icon.classList.remove('fa-solid');
                icon.classList.add('fa-regular');
                icon.style.color = 'var(--text-muted)';
            }
        });
    });

    // 5. Checkout Form Submission (WhatsApp Redirect)
    const checkoutForm = document.getElementById('checkoutForm');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const pName = document.getElementById('orderProductName').value;
            const pPrice = document.getElementById('orderUnitPrice').value;
            const pQty = document.getElementById('orderQuantity').value;
            const pTotal = document.getElementById('orderTotalAmount').value;
            const cName = document.getElementById('customerName').value;
            const cPhone = document.getElementById('customerWhatsApp').value;
            const cAddress = document.getElementById('customerAddress').value;

            // Construct WhatsApp Message
            const message = `*Royal Order from Mehran Sindh*%0A%0A` +
                `*Product:* ${pName}%0A` +
                `*Category:* Heritage Collection%0A` +
                `*Unit Price:* Rs. ${pPrice}%0A` +
                `*Quantity:* ${pQty}%0A` +
                `*Total Amount:* Rs. ${pTotal}%0A%0A` +
                `*-- Customer Details --*%0A` +
                `*Name:* ${cName}%0A` +
                `*WhatsApp:* ${cPhone}%0A` +
                `*Shipping Address:* ${cAddress}%0A%0A` +
                `_Please confirm my Cash on Delivery order._`;

            // Redirect to WhatsApp
            const waLink = `https://wa.me/923113148194?text=${message}`;
            window.open(waLink, '_blank');

            closeOrderModal();
            showNotification('Order redirecting to WhatsApp...');
        });
    }
});

// Global Helper Functions (Accessible via HTML onclick)

/**
 * Opens the order modal and populates it with product data
 */
function openOrderForm(productName, price) {
    const modal = document.getElementById('orderModal');
    document.getElementById('orderProductName').value = productName;
    document.getElementById('orderUnitPrice').value = price;
    document.getElementById('orderQuantity').value = 1;
    document.getElementById('orderTotalAmount').value = price;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop scroll
}

/**
 * Closes the order modal
 */
function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto'; // Restore scroll
}

/**
 * Calculates total amount based on quantity
 */
function calculateTotal() {
    const price = parseInt(document.getElementById('orderUnitPrice').value) || 0;
    const qty = parseInt(document.getElementById('orderQuantity').value) || 1;
    document.getElementById('orderTotalAmount').value = price * qty;
}

/**
 * Filters products by category from circular UI or Sidebar
 */
function filterByCategory(category) {
    const products = document.querySelectorAll('.product-card');
    const checkboxes = document.querySelectorAll('.sidebar-filters input[type="checkbox"]');

    products.forEach(product => {
        const pCat = product.getAttribute('data-category');
        if (category === 'all' || pCat === category) {
            product.classList.remove('hidden');
        } else {
            product.classList.add('hidden');
        }
    });

    showNotification(`Showing ${category === 'all' ? 'all collections' : category + ' collection'}`);
}

/**
 * Utility: Global Notification System
 */
function showNotification(message) {
    // Remove existing if any
    const old = document.querySelector('.shop-notification-container');
    if (old) old.remove();

    const container = document.createElement('div');
    container.className = 'shop-notification-container';
    container.innerHTML = `
        <div style="background: var(--indigo-blue); color: white; padding: 15px 30px; border-left: 4px solid var(--royal-gold); 
                    position: fixed; bottom: 30px; right: 30px; border-radius: 4px; z-index: 9999; box-shadow: 0 10px 30px rgba(0,0,0,0.2);
                    transform: translateY(20px); opacity: 0; transition: all 0.3s ease;">
            <i class="fa-solid fa-circle-check" style="color: var(--royal-gold); margin-right: 10px;"></i>
            ${message}
        </div>
    `;
    document.body.appendChild(container);
    const inner = container.querySelector('div');

    setTimeout(() => {
        inner.style.transform = 'translateY(0)';
        inner.style.opacity = '1';
    }, 100);

    setTimeout(() => {
        inner.style.transform = 'translateY(20px)';
        inner.style.opacity = '0';
        setTimeout(() => container.remove(), 300);
    }, 3000);
}
/**
 * Slider Logic for Shop Hero
 */
let currentSlide = 0;

function moveSlide(direction) {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;

    // Remove active class from current
    slides[currentSlide].classList.remove('active');

    // Calculate new slide index
    currentSlide = (currentSlide + direction + slides.length) % slides.length;

    // Add active class to new
    slides[currentSlide].classList.add('active');
}

// Auto-advance slides every 5 seconds
document.addEventListener('DOMContentLoaded', () => {
    const slides = document.querySelectorAll('.slide');
    if (slides.length > 0) {
        setInterval(() => {
            moveSlide(1);
        }, 5000);
    }
});
