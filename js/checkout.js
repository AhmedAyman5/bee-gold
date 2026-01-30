// Re-use simplified cart logic for summary
document.addEventListener('DOMContentLoaded', () => {
    renderOrderSummary();
    setupForm();
});

function renderOrderSummary() {
    const container = document.getElementById('order-items');
    const subtotalEl = document.getElementById('subtotal');
    const totalEl = document.getElementById('total-final');

    if (!cart.items.length) {
        window.location.href = 'index.html'; // Redirect if empty
        return;
    }

    container.innerHTML = '';
    cart.items.forEach(item => {
        const row = document.createElement('div');
        row.className = 'flex justify-between items-center';
        row.innerHTML = `
            <div class="flex items-center gap-3">
                <img src="${item.image}" alt="${item.name}" class="w-10 h-10 rounded object-cover border" onerror="handleImageError(this)">
                <div class="flex flex-col">
                    <span class="text-sm font-bold text-gray-800 line-clamp-1">${item.name}</span>
                    <span class="text-xs text-gray-500">${item.selectedWeight} × ${item.qty}</span>
                </div>
            </div>
            <span class="text-sm font-bold text-gray-600">${formatPrice(item.price * item.qty)}</span>
        `;
        container.appendChild(row);
    });

    const shipping = 50;
    subtotalEl.innerText = formatPrice(cart.total);
    totalEl.innerText = formatPrice(cart.total + shipping);
}

function setupForm() {
    const form = document.getElementById('checkout-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Simple Validation
        const phone = document.getElementById('phone').value;
        if (phone.length < 10) {
            alert('يرجى إدخال رقم هاتف صحيح');
            return;
        }

        // Simulate API call
        const btn = form.querySelector('button[type="submit"]');
        const originalText = btn.innerText;
        btn.disabled = true;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> جاري الطلب...';

        setTimeout(() => {
            showSuccess();
            cart.clear(); // Clear cart logic
        }, 1500);
    });
}

function showSuccess() {
    const modal = document.getElementById('success-modal');
    const content = document.getElementById('success-content');

    modal.classList.remove('invisible');
    setTimeout(() => {
        content.classList.remove('scale-90', 'opacity-0');
        content.classList.add('scale-100', 'opacity-100');
    }, 10);
}
