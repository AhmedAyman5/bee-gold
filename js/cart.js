class Cart {
    constructor() {
        this.items = JSON.parse(localStorage.getItem('beegold_cart')) || [];
        this.total = 0;
        this.init();
    }

    init() {
        this.updateTotal();
        this.renderCartItems();
        this.updateCount();
    }

    addItem(product, weight = null, qty = 1) {
        const existingItem = this.items.find(item => item.id === product.id && item.selectedWeight === weight);

        if (existingItem) {
            existingItem.qty += qty;
        } else {
            this.items.push({
                ...product,
                selectedWeight: weight || product.weights[0],
                qty: qty
            });
        }

        this.save();
        this.updateUI();
        showToast('تمت إضافة المنتج للسلة');
    }

    removeItem(id, weight) {
        this.items = this.items.filter(item => !(item.id === id && item.selectedWeight === weight));
        this.save();
        this.updateUI();
    }

    updateQty(id, weight, change) {
        const item = this.items.find(item => item.id === id && item.selectedWeight === weight);
        if (item) {
            item.qty += change;
            if (item.qty <= 0) {
                this.removeItem(id, weight);
            } else {
                this.save();
                this.updateUI();
            }
        }
    }

    clear() {
        this.items = [];
        this.save();
        this.updateUI();
    }

    save() {
        localStorage.setItem('beegold_cart', JSON.stringify(this.items));
        this.updateTotal();
    }

    updateTotal() {
        this.total = this.items.reduce((sum, item) => sum + (item.price * item.qty), 0);
    }

    updateCount() {
        const countEl = document.getElementById('cart-count');
        const count = this.items.reduce((sum, item) => sum + item.qty, 0);
        if (countEl) {
            countEl.textContent = count;
            if (count > 0) countEl.classList.remove('hidden');
            else countEl.classList.add('hidden');
        }
    }

    renderCartItems() {
        const container = document.getElementById('cart-items');
        const totalEl = document.getElementById('cart-total');
        const checkoutBtn = document.getElementById('checkout-btn');

        if (!container) return;

        container.innerHTML = '';

        if (this.items.length === 0) {
            container.innerHTML = `
                <div class="flex flex-col items-center justify-center h-full text-gray-400 py-10">
                    <i class="fas fa-shopping-basket text-6xl mb-4 text-gray-200"></i>
                    <p>سلة المشتريات فارغة</p>
                    <button onclick="document.getElementById('cart-overlay').click()" class="mt-4 text-honey-600 font-bold hover:underline">ابدأ التسوق</button>
                </div>
            `;
            if (checkoutBtn) checkoutBtn.disabled = true;
        } else {
            this.items.forEach(item => {
                const el = document.createElement('div');
                el.className = 'flex gap-4 border-b border-gray-100 pb-4 mb-4';
                el.innerHTML = `
                    <div class="h-20 w-20 flex-shrink-0 bg-gray-100 rounded-lg overflow-hidden">
                        <img src="${item.image}" alt="${item.name}" class="h-full w-full object-cover" onerror="handleImageError(this)">
                    </div>
                    <div class="flex-1 flex flex-col justify-between">
                        <div>
                            <h4 class="font-bold text-gray-800 text-sm">${item.name}</h4>
                            <span class="text-xs text-gray-500">${item.selectedWeight}</span>
                        </div>
                        <div class="flex justify-between items-end">
                            <span class="font-bold text-honey-600">${formatPrice(item.price)}</span>
                            <div class="flex items-center gap-2 bg-gray-50 rounded-lg p-1">
                                <button onclick="cart.updateQty(${item.id}, '${item.selectedWeight}', -1)" class="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-red-500 transition">-</button>
                                <span class="text-sm font-bold w-4 text-center">${item.qty}</span>
                                <button onclick="cart.updateQty(${item.id}, '${item.selectedWeight}', 1)" class="w-6 h-6 flex items-center justify-center bg-white rounded shadow-sm text-gray-600 hover:text-green-500 transition">+</button>
                            </div>
                        </div>
                    </div>
                    <button onclick="cart.removeItem(${item.id}, '${item.selectedWeight}')" class="text-gray-400 hover:text-red-500 self-start">
                        <i class="fas fa-trash-alt"></i>
                    </button>
                `;
                container.appendChild(el);
            });
            if (checkoutBtn) checkoutBtn.disabled = false;
        }

        if (totalEl) totalEl.textContent = formatPrice(this.total);
    }

    updateUI() {
        this.updateTotal();
        this.updateCount();
        this.renderCartItems();
    }
}

// Global instance
const cart = new Cart();
