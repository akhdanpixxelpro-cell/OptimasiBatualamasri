document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

    // Sticky Navbar
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.05)';
        }
    });
});
// TOC Toggle
const tocHeader = document.querySelector('.toc-header');
if (tocHeader) {
    tocHeader.addEventListener('click', () => {
        const tocList = document.querySelector('.toc-list');
        const icon = tocHeader.querySelector('i');

        tocList.classList.toggle('active');
        if (tocList.classList.contains('active')) {
            icon.classList.remove('fa-chevron-down');
            icon.classList.add('fa-chevron-up');
        } else {
            icon.classList.remove('fa-chevron-up');
            icon.classList.add('fa-chevron-down');
        }
    });
}

// FAQ Toggle
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const icon = question.querySelector('i');

        answer.classList.toggle('active');
        if (answer.classList.contains('active')) {
            icon.classList.remove('fa-plus');
            icon.classList.add('fa-minus');
        } else {
            icon.classList.remove('fa-minus');
            icon.classList.add('fa-plus');
        }
    });
});

// Floating Widgets Injector & Logic
const floatingContainer = document.createElement('div');
floatingContainer.className = 'floating-widgets';
floatingContainer.innerHTML = `
        <button class="float-btn float-top" id="scrollTopBtn" title="Ke Atas" aria-label="Ke Atas">
            <i class="fa-solid fa-arrow-up"></i>
        </button>
        <a href="https://wa.me/6281234567890" target="_blank" class="float-btn float-wa" title="Hubungi via WhatsApp" aria-label="Hubungi via WhatsApp">
            <i class="fa-brands fa-whatsapp"></i>
        </a>
    `;
document.body.appendChild(floatingContainer);

const scrollTopBtn = document.getElementById('scrollTopBtn');
window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        scrollTopBtn.classList.add('show');
    } else {
        scrollTopBtn.classList.remove('show');
    }
});

scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});
