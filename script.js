// ===== Mobile Menu Toggle =====
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when a link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close menu when clicking outside
document.addEventListener('click', (event) => {
    if (!event.target.closest('.nav-container')) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== Menu Filtering =====
const categoryButtons = document.querySelectorAll('.category-btn');
const menuItems = document.querySelectorAll('.menu-item');

categoryButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Remove active class from all buttons
        categoryButtons.forEach(btn => btn.classList.remove('active'));
        // Add active class to clicked button
        button.classList.add('active');

        const category = button.getAttribute('data-category');

        // Filter menu items
        menuItems.forEach(item => {
            if (category === 'all') {
                item.classList.remove('hidden');
            } else {
                if (item.getAttribute('data-category') === category) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            }
        });
    });
});

// Show all items by default
window.addEventListener('load', () => {
    menuItems.forEach(item => {
        item.classList.remove('hidden');
    });
});

// ===== Add to Cart Button Feedback =====
const addButtons = document.querySelectorAll('.add-btn');

addButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        
        // Add feedback animation
        const icon = button.innerHTML;
        button.innerHTML = '<i class="fas fa-check"></i>';
        button.style.backgroundColor = '#2ecc71';
        
        // Reset after 1.5 seconds
        setTimeout(() => {
            button.innerHTML = icon;
            button.style.backgroundColor = '';
        }, 1500);

        // Get the item name for toast notification
        const itemName = button.closest('.menu-item').querySelector('.menu-info h3').textContent;
        showToast(`${itemName} added to cart!`);
    });
});

// ===== Toast Notification =====
function showToast(message, duration = 3000) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background-color: #2ecc71;
        color: white;
        padding: 15px 25px;
        border-radius: 5px;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);
        z-index: 9999;
        animation: slideIn 0.3s ease-out;
        font-weight: 500;
    `;

    document.body.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideOut 0.3s ease-out';
        toast.addEventListener('animationend', () => {
            toast.remove();
        });
    }, duration);
}

// Add toast animations to styles dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(400px);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }

    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(400px);
            opacity: 0;
        }
    }

    @media (max-width: 480px) {
        .toast {
            bottom: 10px !important;
            right: 10px !important;
            left: 10px !important;
            max-width: none !important;
        }
    }
`;
document.head.appendChild(style);

// ===== Scroll Reveal Animation =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe section elements for reveal animation
document.querySelectorAll('.menu-item, .gallery-item, .contact-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
    observer.observe(el);
});

// ===== Smooth Scrolling for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            document.querySelector(href).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation Link on Scroll =====
const sections = document.querySelectorAll('section');
const navLinks2 = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= sectionTop - sectionHeight / 3) {
            current = section.getAttribute('id');
        }
    });

    navLinks2.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add active styling to CSS
const activeStyle = document.createElement('style');
activeStyle.textContent = `
    .nav-link.active {
        color: var(--accent-color);
    }

    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(activeStyle);

// ===== Page Load Animation =====
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===== Contact Card Interactions =====
const contactCards = document.querySelectorAll('.contact-card');

contactCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-8px)';
    });

    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===== Menu Item Click Behavior =====
const menuItemDivs = document.querySelectorAll('.menu-item');

menuItemDivs.forEach(item => {
    item.style.cursor = 'pointer';
    
    item.addEventListener('click', function(e) {
        // Don't trigger on add button click
        if (!e.target.closest('.add-btn')) {
            const itemName = this.querySelector('.menu-info h3').textContent;
            const price = this.querySelector('.price').textContent;
            showToast(`${itemName} - ${price}`);
        }
    });
});

// ===== Review Submission =====
const reviewForm = document.getElementById('reviewForm');
const reviewPreviewRating = document.getElementById('reviewPreviewRating');
const reviewPreviewText = document.getElementById('reviewPreviewText');
const reviewPreviewUser = document.getElementById('reviewPreviewUser');

function formatRatingStars(rating) {
    const filledStars = '★'.repeat(rating);
    const emptyStars = '☆'.repeat(5 - rating);
    return filledStars + emptyStars;
}

function updateReviewPreview(review) {
    reviewPreviewRating.textContent = formatRatingStars(parseInt(review.rating, 10));
    reviewPreviewText.textContent = review.message || 'Thank you for your thoughtful review.';
    reviewPreviewUser.innerHTML = `<h3>${review.name}</h3><span>Guest</span>`;
}

function loadSavedReview() {
    try {
        const savedReview = JSON.parse(localStorage.getItem('latestReview'));
        if (savedReview && savedReview.name && savedReview.message) {
            updateReviewPreview(savedReview);
        }
    } catch (error) {
        console.warn('Unable to load saved review.', error);
    }
}

if (reviewForm) {
    reviewForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const reviewData = {
            name: document.getElementById('reviewName').value.trim(),
            email: document.getElementById('reviewEmail').value.trim(),
            rating: document.getElementById('reviewRating').value,
            message: document.getElementById('reviewMessage').value.trim()
        };

        if (!reviewData.name || !reviewData.email || !reviewData.rating || !reviewData.message) {
            showToast('Please complete all review fields before submitting.');
            return;
        }

        localStorage.setItem('latestReview', JSON.stringify(reviewData));
        updateReviewPreview(reviewData);
        reviewForm.reset();
        showToast('Thank you for your review!');
    });
}

loadSavedReview();

// ===== Reservation Modal =====
function openReservationModal() {
    document.getElementById('reservationModal').style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeReservationModal() {
    document.getElementById('reservationModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('reservationModal');
    if (event.target == modal) {
        closeReservationModal();
    }
}

// Reservation form submission
const reservationForm = document.getElementById('reservationForm');
if (reservationForm) {
    reservationForm.addEventListener('submit', (event) => {
        event.preventDefault();

        const formData = new FormData(reservationForm);
        const reservationData = Object.fromEntries(formData.entries());

        // Construct email content
        const subject = `Table Reservation Request - ${reservationData.resName}`;
        const body = `
New Table Reservation Request:

Name: ${reservationData.resName}
Email: ${reservationData.resEmail}
Phone: ${reservationData.resPhone}
Date: ${reservationData.resDate}
Time: ${reservationData.resTime}
Guests: ${reservationData.resGuests}
Special Requests: ${reservationData.resMessage || 'None'}

Please confirm this reservation at your earliest convenience.
        `.trim();

        // Create mailto link
        const mailtoLink = `mailto:reservations@deliciousbites.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        // Open email client
        window.location.href = mailtoLink;

        // Show success message
        showToast('Reservation request sent! Check your email client.');

        // Close modal
        closeReservationModal();

        // Reset form
        reservationForm.reset();
    });
}

console.log('✓ Restaurant website loaded successfully!');
