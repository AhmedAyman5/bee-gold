/* Mobile Menu Toggle */
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        mobileMenu.classList.toggle('flex');
    });
}

/* Cart Drawer Toggle */
const cartTrigger = document.getElementById('cart-btn');
const cartDrawer = document.getElementById('cart-drawer');
const cartOverlay = document.getElementById('cart-overlay');
const cartContent = document.getElementById('cart-content');
const closeCartBtn = document.getElementById('close-cart');

function toggleCart(show) {
    if (show) {
        cartDrawer.classList.remove('invisible');
        setTimeout(() => {
            cartOverlay.classList.remove('opacity-0');
            cartContent.classList.remove('-translate-x-full'); // Check direction for RTL
            // In RTL, translate-x-full moves right, -translate moves left. 
            // We want it to slide in from left (or right? usually menu is start, cart is end?)
            // If cart button is on left (ltr) or right (rtl)? 
            // In our HTML, cart button is on left in code but visual order depends on dir.
            // Let's assume standard slide from side.
            // If we want drawer to come from Left (standard for some RTL or LTR depends on design preference).
            // Actually, in RTL standard, 'left' is the end (left side of screen). 
            // If we want it to slide from the left edge:
            // closed: -translate-x-full (off-screen left). open: translate-x-0.
        }, 10);
    } else {
        cartOverlay.classList.add('opacity-0');
        cartContent.classList.add('-translate-x-full');
        setTimeout(() => {
            cartDrawer.classList.add('invisible');
        }, 300);
    }
}

if (cartTrigger) cartTrigger.addEventListener('click', () => toggleCart(true));
if (closeCartBtn) closeCartBtn.addEventListener('click', () => toggleCart(false));
if (cartOverlay) cartOverlay.addEventListener('click', () => toggleCart(false));

/* Modal Logic */
const productModal = document.getElementById('product-modal');
const modalOverlay = document.getElementById('modal-overlay');
const modalContent = document.getElementById('modal-content');
const closeModalBtn = document.getElementById('close-modal');
const modalBody = document.getElementById('modal-body');

function openProductModal(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    // Render Modal Content
    modalBody.innerHTML = `
        <div class="w-full md:w-1/2 bg-gray-50 h-64 md:h-auto min-h-[300px] relative">
             <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover absolute inset-0" onerror="handleImageError(this)">
        </div>
        <div class="w-full md:w-1/2 p-6 md:p-8 flex flex-col">
            <div class="mb-4">
                <span class="text-sm text-honey-600 font-bold bg-honey-100 px-2 py-1 rounded inline-block mb-2">${getCategoryName(product.category)}</span>
                <h2 class="text-2xl font-bold text-gray-800">${product.name}</h2>
                <div class="flex items-center gap-2 mt-2">
                    <div class="flex text-honey-400 text-sm">
                        ${Array(5).fill(0).map((_, i) => `<i class="fas fa-star ${i < Math.floor(product.rating) ? '' : 'text-gray-300'}"></i>`).join('')}
                    </div>
                    <span class="text-xs text-gray-400">(${product.rating})</span>
                </div>
            </div>
            
            <p class="text-gray-600 leading-relaxed mb-6">${product.description}</p>
            
            <div class="mt-auto">
                <div class="mb-4">
                    <label class="block text-sm font-bold text-gray-700 mb-2">اختر الوزن:</label>
                    <div class="flex gap-2" id="weight-options">
                        ${product.weights.map((w, idx) => `
                            <button class="weight-btn px-4 py-2 border rounded-lg hover:border-honey-500 hover:text-honey-600 transition ${idx === 0 ? 'border-honey-500 text-honey-600 bg-honey-50 font-bold selected' : 'border-gray-300 text-gray-600'}" 
                                onclick="selectWeight(this, '${w}')">
                                ${w}
                            </button>
                        `).join('')}
                    </div>
                </div>

                <div class="flex items-center justify-between gap-4 border-t pt-4">
                    <div class="flex flex-col">
                        <span class="text-gray-400 text-xs">السعر</span>
                        <span class="text-2xl font-bold text-honey-700">${formatPrice(product.price)}</span>
                    </div>
                    
                    <button onclick="addToCartFromModal(${product.id})" class="flex-1 bg-honey-600 hover:bg-honey-700 text-white font-bold py-3 px-6 rounded-xl shadow-lg transform active:scale-95 transition flex items-center justify-center gap-2">
                        <i class="fas fa-cart-plus"></i>
                        <span>إضافة للسلة</span>
                    </button>
                </div>
            </div>
        </div>
    `;

    productModal.classList.remove('invisible');
    setTimeout(() => {
        modalOverlay.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95', 'opacity-0');
        modalContent.classList.add('scale-100', 'opacity-100');
    }, 10);

    document.body.style.overflow = 'hidden';
}

function closeProductModal() {
    modalOverlay.classList.add('opacity-0');
    modalContent.classList.remove('scale-100', 'opacity-100');
    modalContent.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
        productModal.classList.add('invisible');
        document.body.style.overflow = '';
    }, 300);
}

if (closeModalBtn) closeModalBtn.addEventListener('click', closeProductModal);
if (modalOverlay) modalOverlay.addEventListener('click', closeProductModal);

// Modal Helpers
function selectWeight(btn, weight) {
    // Visual selection only for this demo unless price changes
    document.querySelectorAll('.weight-btn').forEach(b => {
        b.classList.remove('border-honey-500', 'text-honey-600', 'bg-honey-50', 'font-bold', 'selected');
        b.classList.add('border-gray-300', 'text-gray-600');
    });
    btn.classList.remove('border-gray-300', 'text-gray-600');
    btn.classList.add('border-honey-500', 'text-honey-600', 'bg-honey-50', 'font-bold', 'selected');
}

function addToCartFromModal(id) {
    const product = products.find(p => p.id === id);
    const selectedWeightBtn = document.querySelector('.weight-btn.selected');
    const weight = selectedWeightBtn ? selectedWeightBtn.innerText : product.weights[0];

    cart.addItem(product, weight);
    closeProductModal();
    // Open cart automatically? Maybe just toast.
    // toggleCart(true); 
}

/* Checkout Button */
const checkoutBtn = document.getElementById('checkout-btn');
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        window.location.href = 'checkout.html';
    });
}
