// Sticky Header on Scroll
const header = document.getElementById('main-header');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Scroll Reveal Animations using Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

// Select elements to animate
const revealElements = [
    ...document.querySelectorAll('.feature-item'),
    ...document.querySelectorAll('.category-item'),
    ...document.querySelectorAll('.product-card'),
    ...document.querySelectorAll('.blog-card'),
    document.querySelector('.hero-content')
];

revealElements.forEach(el => {
    if (!el) return;
    // Initial styles for animation
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.8s cubic-bezier(0.25, 1, 0.5, 1)";
    observer.observe(el);
});

// Simple Log for UX
console.log("HR Premium Footwear 2026 - Loaded Successfully");
