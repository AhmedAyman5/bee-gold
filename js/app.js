document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderProductGrid(products);
    setupFilters();
    setupSearch();
    setupSort();
});

const productsGrid = document.getElementById('products-grid');

function renderProductGrid(items) {
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    if (items.length === 0) {
        productsGrid.innerHTML = `
            <div class="col-span-full text-center py-10 text-gray-500">
                <i class="fas fa-search text-4xl mb-3 text-gray-300"></i>
                <p>لا توجد منتجات مطابقة للبحث</p>
            </div>
        `;
        return;
    }

    items.forEach(product => {
        const card = document.createElement('div');
        card.className = 'bg-white rounded-xl shadow-sm hover:shadow-lg transition overflow-hidden group border border-gray-100 flex flex-col h-full';

        // Rating Stars
        const stars = Array(5).fill(0).map((_, i) =>
            `<i class="fas fa-star text-xs ${i < Math.floor(product.rating) ? 'text-honey-400' : 'text-gray-200'}"></i>`
        ).join('');

        card.innerHTML = `
            <div class="relative h-64 overflow-hidden bg-gray-50 cursor-pointer" onclick="openProductModal(${product.id})">
                <img src="${product.image}" alt="${product.name}" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500" onerror="handleImageError(this)">
                ${product.badges.length ? `<div class="absolute top-3 right-3 flex flex-col gap-1">
                    ${product.badges.map(b => `<span class="bg-honey-500 text-white text-xs font-bold px-2 py-1 rounded shadow-sm">${b}</span>`).join('')}
                </div>` : ''}
                
                <!-- Quick Add Button Overlay -->
                <button onclick="event.stopPropagation(); cart.addItem(products.find(p => p.id === ${product.id}))" 
                    class="absolute bottom-3 left-3 bg-white hover:bg-honey-500 hover:text-white text-gray-800 w-10 h-10 rounded-full shadow-md flex items-center justify-center transition transform translate-y-12 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 z-10">
                    <i class="fas fa-cart-plus"></i>
                </button>
            </div>
            
            <div class="p-4 flex flex-col flex-1">
                <div class="flex justify-between items-start mb-2">
                    <span class="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-md">${getCategoryName(product.category)}</span>
                    <div class="flex gap-1">${stars}</div>
                </div>
                
                <h3 class="font-bold text-gray-800 text-lg mb-2 cursor-pointer hover:text-honey-600 transition" onclick="openProductModal(${product.id})">${product.name}</h3>
                <p class="text-gray-500 text-sm line-clamp-2 mb-4 flex-1">${product.description}</p>
                
                <div class="flex items-center justify-between mt-auto">
                    <span class="text-honey-600 font-bold text-xl">${formatPrice(product.price)}</span>
                    <button onclick="openProductModal(${product.id})" class="text-sm font-medium text-gray-500 hover:text-honey-600 border border-gray-200 hover:border-honey-500 px-3 py-1 rounded-full transition">
                        تفاصيل أكثر
                    </button>
                </div>
            </div>
        `;
        productsGrid.appendChild(card);
    });
}

function getCategoryName(cat) {
    const map = {
        'sidr': 'سدر',
        'clover': 'برسيم',
        'citrus': 'موالح',
        'wildflower': 'زهور',
        'other': 'أخرى',
        'all': 'عسل'
    };
    return map[cat] || cat;
}

// Filtering Logic
function setupFilters() {
    const btns = document.querySelectorAll('.filter-btn');
    if (!btns.length) return;

    btns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Active state
            btns.forEach(b => {
                b.classList.remove('bg-honey-500', 'text-white', 'active');
                b.classList.add('bg-gray-100', 'text-gray-700');
            });
            btn.classList.remove('bg-gray-100', 'text-gray-700');
            btn.classList.add('bg-honey-500', 'text-white', 'active');

            const category = btn.dataset.category;
            filterProducts(category, document.getElementById('search-input').value);
        });
    });
}

// Search Logic
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const activeCat = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
            filterProducts(activeCat, e.target.value);
        });
    }
}

function filterProducts(category, query) {
    let filtered = products;

    if (category !== 'all') {
        filtered = filtered.filter(p => p.category === category);
    }

    if (query) {
        const term = query.toLowerCase();
        filtered = filtered.filter(p => p.name.toLowerCase().includes(term) || p.description.toLowerCase().includes(term));
    }

    // Apply Sort here as well if needed, but sort has its own trigger usually
    const sortVal = document.getElementById('sort-select').value;
    sortProductsList(filtered, sortVal);

    // Animate grid change (simple)
    renderProductGrid(filtered);
}

// Sort Logic
function setupSort() {
    const sortSelect = document.getElementById('sort-select');
    if (sortSelect) {
        sortSelect.addEventListener('change', (e) => {
            const activeCat = document.querySelector('.filter-btn.active')?.dataset.category || 'all';
            const query = document.getElementById('search-input').value;
            // Refilter triggers render, which should include sort
            filterProducts(activeCat, query);
        });
    }
}

function sortProductsList(list, sortType) {
    if (sortType === 'price-low') {
        list.sort((a, b) => a.price - b.price);
    } else if (sortType === 'price-high') {
        list.sort((a, b) => b.price - a.price);
    }
    // Default or other sorting can be added
    return list;
}
