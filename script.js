
const navigation = document.querySelector('.navigation');
const openMenu = document.querySelector('.open-menu');
const closeMenu = document.querySelector('.close-menu');
const overlay = document.querySelector('.overlay');
const dropdownButtons = document.querySelectorAll('.dropdown-toggle');

function openMobileMenu() {
    navigation.classList.add('active');
    overlay.classList.add('active');
    openMenu.style.display = 'none';
    closeMenu.style.display = 'block';
    openMenu.setAttribute('aria-expanded', 'true');
    document.body.classList.add('menu-open');
}

function closeMobileMenu() {
    navigation.classList.remove('active');
    overlay.classList.remove('active');
    openMenu.style.display = '';
    closeMenu.style.display = 'none';
    openMenu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');

    closeAllDropdowns();
}

function closeAllDropdowns() {
    dropdownButtons.forEach(button => {
        button.setAttribute('aria-expanded', 'false');
        button.classList.remove('link-open'); // added

        const dropdownId = button.getAttribute('aria-controls');
        const dropdown = document.getElementById(dropdownId);

        dropdown.classList.remove('show');
    });
}

// Mobile menu events

openMenu.addEventListener('click', openMobileMenu);

closeMenu.addEventListener('click', closeMobileMenu);

overlay.addEventListener('click', closeMobileMenu);

// Dropdown events

dropdownButtons.forEach(button => {

    button.addEventListener('click', (event) => {

        event.stopPropagation();

        const dropdownId = button.getAttribute('aria-controls');
        const dropdown = document.getElementById(dropdownId);

        const isOpen = button.getAttribute('aria-expanded') === 'true';

        // Close all dropdowns first
        closeAllDropdowns();

        // Open selected dropdown if it was previously closed
        if (!isOpen) {
            dropdown.classList.add('show');
            button.classList.add('link-open'); // added
            button.setAttribute('aria-expanded', 'true');
        }

    });

    // Keyboard support
    button.addEventListener('keydown', (event) => {

        if (event.key === 'Escape') {
            closeAllDropdowns();
            button.focus();
        }

    });

});

// Close dropdowns when clicking outside

document.addEventListener('click', (event) => {

    if (!event.target.closest('.nav-item')) {
        closeAllDropdowns();
    }

});

// Close mobile menu with Escape

document.addEventListener('keydown', (event) => {

    if (event.key === 'Escape' &&
        navigation.classList.contains('active')) {

        closeMobileMenu();
        openMenu.focus();

    }

});

// Reset mobile menu when resizing to desktop

window.addEventListener('resize', () => {

    if (window.innerWidth > 768) {
        closeMobileMenu();
    }

});

// Initial state

closeMenu.style.display = 'none';
