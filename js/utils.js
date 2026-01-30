/**
 * Handles image load errors by switching to a generated SVG placeholder.
 */
function handleImageError(img) {
    // Prevent infinite loop
    img.onerror = null;

    // Create a local fallback SVG data URI
    const text = 'صورة غير متوفرة';
    const svg = `
    <svg width="400" height="400" xmlns="http://www.w3.org/2000/svg" style="background:#f3f4f6">
        <rect width="100%" height="100%" fill="#fef3c7"/>
        <text x="50%" y="50%" font-family="Arial, sans-serif" font-size="20" fill="#d97706" text-anchor="middle" dominant-baseline="middle">
            ${text}
        </text>
        <path d="M150 150 L250 250 M250 150 L150 250" stroke="#d97706" stroke-width="5" opacity="0.2"/>
    </svg>`;

    img.src = `data:image/svg+xml;base64,${btoa(unescape(encodeURIComponent(svg)))}`;
    img.alt = 'صورة بديلة';
    img.classList.add('opacity-80', 'grayscale-0');
}

/**
 * Format price in Arabic currency style
 */
function formatPrice(amount) {
    return amount.toLocaleString('en-US') + ' ج.م';
}

/**
 * Show toast notification
 */
function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    if (!toast) return;

    toast.textContent = message;
    toast.className = `toast show ${type === 'error' ? 'bg-red-600' : 'bg-gray-800'}`;

    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}
