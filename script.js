// Carousel functionality
const carousel = {
    track: null,
    prevBtn: null,
    nextBtn: null,
    currentIndex: 0,
    cardWidth: 352, // 320px + 32px gap
    
    init() {
        this.track = document.querySelector('.carousel-track');
        this.prevBtn = document.querySelector('.carousel-btn-prev');
        this.nextBtn = document.querySelector('.carousel-btn-next');
        
        if (!this.track || !this.prevBtn || !this.nextBtn) return;
        
        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
        
        // Auto-play carousel
        setInterval(() => this.next(), 5000);
    },
    
    prev() {
        if (this.currentIndex > 0) {
            this.currentIndex--;
            this.updatePosition();
        }
    },
    
    next() {
        const cards = this.track.children.length;
        const visibleCards = Math.floor(this.track.parentElement.offsetWidth / this.cardWidth);
        const maxIndex = cards - visibleCards;
        
        if (this.currentIndex < maxIndex) {
            this.currentIndex++;
        } else {
            this.currentIndex = 0;
        }
        this.updatePosition();
    },
    
    updatePosition() {
        const offset = -this.currentIndex * this.cardWidth;
        this.track.style.transform = `translateX(${offset}px)`;
    }
};

// Size Guide Modal
const sizeGuideModal = {
    modal: null,
    openBtns: [],
    closeBtn: null,
    
    init() {
        this.modal = document.getElementById('size-guide-modal');
        this.openBtns = [
            document.getElementById('size-guide-btn'),
            document.getElementById('size-guide-footer')
        ];
        this.closeBtn = document.getElementById('modal-close');
        
        if (!this.modal) return;
        
        this.openBtns.forEach(btn => {
            if (btn) {
                btn.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.open();
                });
            }
        });
        
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }
        
        // Close on outside click
        this.modal.addEventListener('click', (e) => {
            if (e.target === this.modal) {
                this.close();
            }
        });
        
        // Close on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.modal.classList.contains('active')) {
                this.close();
            }
        });
    },
    
    open() {
        this.modal.classList.add('active');
        document.body.style.overflow = 'hidden';
    },
    
    close() {
        this.modal.classList.remove('active');
        document.body.style.overflow = '';
    }
};

// Chat Widget
const chatWidget = {
    button: null,
    window: null,
    closeBtn: null,
    form: null,
    input: null,
    messages: null,
    
    init() {
        this.button = document.getElementById('chat-button');
        this.window = document.getElementById('chat-window');
        this.closeBtn = document.getElementById('chat-close');
        this.form = document.getElementById('chat-form');
        this.input = document.getElementById('chat-input');
        this.messages = document.getElementById('chat-messages');
        
        if (!this.button || !this.window) return;
        
        this.button.addEventListener('click', () => this.toggle());
        
        if (this.closeBtn) {
            this.closeBtn.addEventListener('click', () => this.close());
        }
        
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    },
    
    toggle() {
        if (this.window.classList.contains('active')) {
            this.close();
        } else {
            this.open();
        }
    },
    
    open() {
        this.window.classList.add('active');
        this.button.style.display = 'none';
        if (this.input) {
            this.input.focus();
        }
    },
    
    close() {
        this.window.classList.remove('active');
        this.button.style.display = 'flex';
    },
    
    handleSubmit(e) {
        e.preventDefault();
        const message = this.input.value.trim();
        
        if (message) {
            this.addMessage(message, 'sent');
            this.input.value = '';
            
            // Simulate response
            setTimeout(() => {
                this.addMessage('Thank you for your message. Our team will respond shortly.', 'received');
            }, 1000);
        }
    },
    
    addMessage(text, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `chat-message chat-message-${type}`;
        
        const messagePara = document.createElement('p');
        messagePara.className = 'body-small';
        messagePara.textContent = text;
        
        messageDiv.appendChild(messagePara);
        this.messages.appendChild(messageDiv);
        
        // Scroll to bottom
        this.messages.scrollTop = this.messages.scrollHeight;
    }
};

// Newsletter Form
const newsletter = {
    form: null,
    
    init() {
        this.form = document.getElementById('newsletter-form');
        
        if (!this.form) return;
        
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    },
    
    handleSubmit(e) {
        e.preventDefault();
        const emailInput = this.form.querySelector('input[type="email"]');
        const email = emailInput.value.trim();
        
        if (email) {
            // Simulate submission
            alert('Thank you for subscribing! Welcome to our circle.');
            emailInput.value = '';
        }
    }
};

// Smooth scroll for navigation links
const smoothScroll = {
    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    const target = document.querySelector(href);
                    if (target) {
                        e.preventDefault();
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }
            });
        });
    }
};

// Active navigation link on scroll
const activeNav = {
    init() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.navigation-link');
        
        if (sections.length === 0 || navLinks.length === 0) return;
        
        window.addEventListener('scroll', () => {
            let current = '';
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.clientHeight;
                if (window.pageYOffset >= sectionTop - 200) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${current}`) {
                    link.classList.add('active');
                }
            });
        });
    }
};

// Initialize all components
document.addEventListener('DOMContentLoaded', () => {
    carousel.init();
    sizeGuideModal.init();
    chatWidget.init();
    newsletter.init();
    smoothScroll.init();
    activeNav.init();
});