// Product page specific functionality

// Image Gallery
const productGallery = {
    mainImage: null,
    thumbnails: [],
    
    init() {
        this.mainImage = document.getElementById('main-product-image');
        this.thumbnails = document.querySelectorAll('.thumbnail');
        
        if (!this.mainImage || this.thumbnails.length === 0) return;
        
        this.thumbnails.forEach(thumb => {
            thumb.addEventListener('click', () => this.switchImage(thumb));
        });
    },
    
    switchImage(thumbnail) {
        const fullImageUrl = thumbnail.getAttribute('data-full');
        this.mainImage.src = fullImageUrl;
        
        // Update active state
        this.thumbnails.forEach(t => t.classList.remove('active'));
        thumbnail.classList.add('active');
    }
};

// Size Selection
const sizeSelector = {
    buttons: [],
    
    init() {
        this.buttons = document.querySelectorAll('.size-option');
        
        if (this.buttons.length === 0) return;
        
        this.buttons.forEach(button => {
            button.addEventListener('click', () => this.selectSize(button));
        });
    },
    
    selectSize(button) {
        this.buttons.forEach(btn => btn.classList.remove('selected'));
        button.classList.add('selected');
    }
};

// Product Accordion
const productAccordion = {
    items: [],
    
    init() {
        this.items = document.querySelectorAll('.accordion-item');
        
        if (this.items.length === 0) return;
        
        this.items.forEach(item => {
            const header = item.querySelector('.accordion-header');
            if (header) {
                header.addEventListener('click', () => this.toggle(item));
            }
        });
        
        // Open first item by default
        if (this.items.length > 0) {
            this.items[0].classList.add('active');
        }
    },
    
    toggle(item) {
        const isActive = item.classList.contains('active');
        
        // Close all items
        this.items.forEach(i => i.classList.remove('active'));
        
        // Toggle clicked item
        if (!isActive) {
            item.classList.add('active');
        }
    }
};

// Initialize product page features
document.addEventListener('DOMContentLoaded', () => {
    productGallery.init();
    sizeSelector.init();
    productAccordion.init();
});
