// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = menuBtn.querySelector('i');

    // --- Sticky Navbar ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // --- Mobile Menu Toggle ---
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle Icon
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });

    // --- Cart Placeholder ---
    const addBtns = document.querySelectorAll('.add-btn');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            cartCount.textContent = count;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = 'var(--accent-green)';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-plus"></i>';
                btn.style.background = 'var(--bg-glass)';
            }, 2000);
        });
    });

    // --- Smooth Scroll reveal ---
    const revealElements = document.querySelectorAll('.feature-card, .category-card, .product-card, .offer-card');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = menuBtn.querySelector('i');

    // --- Sticky Navbar ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // --- Mobile Menu Toggle ---
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle Icon
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });

    // --- Cart Placeholder ---
    const addBtns = document.querySelectorAll('.add-btn');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            cartCount.textContent = count;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = 'var(--accent-green)';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-plus"></i>';
                btn.style.background = 'var(--bg-glass)';
            }, 2000);
        });
    });

    // --- Search Functionality ---
    const searchInputs = document.querySelectorAll('.search-bar input');
    const productCards = document.querySelectorAll('.product-card');
    const inventoryGrid = document.querySelector('.product-grid');
    let noResultsMsg = null;

    const performSearch = (query) => {
        const searchTerm = query.toLowerCase().trim();
        let matchCount = 0;

        productCards.forEach(card => {
            const productName = card.getAttribute('data-name') || card.querySelector('h4').textContent;
            const isMatch = productName.toLowerCase().includes(searchTerm);
            
            if (isMatch) {
                card.style.display = 'block';
                matchCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show "No Results" message if needed
        if (matchCount === 0 && searchTerm !== '') {
            if (!noResultsMsg && inventoryGrid) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results';
                noResultsMsg.innerHTML = `
                    <div style="text-align: center; padding: 60px; width: 100%; grid-column: 1 / -1;">
                        <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                        <h3>No products found for "${searchTerm}"</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Try checking for typos or searching for something else.</p>
                    </div>
                `;
                inventoryGrid.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
            noResultsMsg = null;
        }
    };

    searchInputs.forEach(input => {
        input.addEventListener('input', (e) => {
            performSearch(e.target.value);
            // Sync other search inputs
            searchInputs.forEach(si => { if (si !== input) si.value = e.target.value; });
        });
    });

    // --- Active Link Highlight ---
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navLinksList = document.querySelectorAll('.nav-links a');
    
    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --- Smooth Scroll reveal ---
    const revealElements = document.querySelectorAll('.feature-card, .category-card, .product-card, .offer-card');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.getElementById('navLinks');
    const menuIcon = menuBtn.querySelector('i');

    // --- Sticky Navbar ---
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }
    });

    // --- Mobile Menu Toggle ---
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle Icon
        if (navLinks.classList.contains('active')) {
            menuIcon.classList.remove('fa-bars');
            menuIcon.classList.add('fa-times');
        } else {
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        }
    });

    // Close menu when clicking links
    const links = document.querySelectorAll('.nav-links a');
    links.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            menuIcon.classList.remove('fa-times');
            menuIcon.classList.add('fa-bars');
        });
    });

    // --- Cart Placeholder ---
    const addBtns = document.querySelectorAll('.add-btn');
    const cartCount = document.querySelector('.cart-count');
    let count = 0;

    addBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            count++;
            cartCount.textContent = count;
            btn.innerHTML = '<i class="fas fa-check"></i>';
            btn.style.background = 'var(--accent-green)';
            
            setTimeout(() => {
                btn.innerHTML = '<i class="fas fa-plus"></i>';
                btn.style.background = 'var(--bg-glass)';
            }, 2000);
        });
    });

    // --- Search Functionality ---
    const searchInputs = document.querySelectorAll('.search-bar input');
    const searchBtns = document.querySelectorAll('.search-bar button');
    const productCards = document.querySelectorAll('.product-card');
    const inventoryGrid = document.querySelector('.product-grid');
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    let noResultsMsg = null;

    const performSearch = (query) => {
        const searchTerm = query.toLowerCase().trim();
        let matchCount = 0;

        productCards.forEach(card => {
            const productName = card.getAttribute('data-name') || card.querySelector('h4').textContent;
            const isMatch = productName.toLowerCase().includes(searchTerm);
            
            if (isMatch) {
                card.style.display = 'block';
                matchCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show "No Results" message if needed
        if (matchCount === 0 && searchTerm !== '') {
            if (!noResultsMsg && inventoryGrid) {
                noResultsMsg = document.createElement('div');
                noResultsMsg.className = 'no-results';
                noResultsMsg.innerHTML = `
                    <div style="text-align: center; padding: 60px; width: 100%; grid-column: 1 / -1;">
                        <i class="fas fa-search" style="font-size: 3rem; color: var(--text-muted); margin-bottom: 20px;"></i>
                        <h3>No products found for "${searchTerm}"</h3>
                        <p style="color: var(--text-muted); margin-top: 10px;">Try checking for typos or searching for something else.</p>
                    </div>
                `;
                inventoryGrid.appendChild(noResultsMsg);
            }
        } else if (noResultsMsg) {
            noResultsMsg.remove();
            noResultsMsg = null;
        }
    };

    // Handle initial search from URL parameter (e.g., shop.html?q=iphone)
    const urlParams = new URLSearchParams(window.location.search);
    const queryParam = urlParams.get('q');
    if (queryParam && currentPath === 'shop.html') {
        searchInputs.forEach(si => si.value = queryParam);
        performSearch(queryParam);
    }

    searchInputs.forEach(input => {
        // Real-time filter (if on shop.html)
        input.addEventListener('input', (e) => {
            if (currentPath === 'shop.html') {
                performSearch(e.target.value);
            }
            // Sync other search inputs on page
            searchInputs.forEach(si => { if (si !== input) si.value = e.target.value; });
        });

        // Global search submit (Enter key or button click)
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                const query = input.value.trim();
                if (currentPath !== 'shop.html') {
                    window.location.href = `shop.html?q=${encodeURIComponent(query)}`;
                } else {
                    performSearch(query);
                }
            }
        });
    });

    searchBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const input = btn.parentElement.querySelector('input');
            const query = input.value.trim();
            if (currentPath !== 'shop.html') {
                window.location.href = `shop.html?q=${encodeURIComponent(query)}`;
            } else {
                performSearch(query);
            }
        });
    });

    // --- Profile Persistence (localStorage) ---
    const profileDisplay = {
        name: document.getElementById('profileName'),
        email: document.getElementById('profileEmail'),
        phone: document.getElementById('profilePhone'),
        headerName: document.querySelector('.sidebar h3')
    };

    const loadProfile = () => {
        const savedData = localStorage.getItem('malakProfile');
        if (savedData) {
            const profile = JSON.parse(savedData);
            if (profileDisplay.name) profileDisplay.name.textContent = profile.name;
            if (profileDisplay.email) profileDisplay.email.textContent = profile.email;
            if (profileDisplay.phone) profileDisplay.phone.textContent = profile.phone;
            if (profileDisplay.headerName) profileDisplay.headerName.textContent = profile.name;
            
            // For general navbar/header buttons (if visible)
            const globalProfileBtn = document.querySelector('.profile-btn span');
            if (globalProfileBtn) globalProfileBtn.textContent = profile.name.split(' ')[0];
        }
    };

    const editModal = document.getElementById('editProfileModal');
    const editBtn = document.getElementById('editBtn');
    const saveProfileBtn = document.getElementById('saveProfileBtn');
    const cancelEditBtn = document.getElementById('cancelEditBtn');

    if (editBtn && editModal) {
        editBtn.addEventListener('click', (e) => {
            e.preventDefault();
            editModal.style.display = 'flex';
            
            // Pre-fill inputs
            const savedData = localStorage.getItem('malakProfile') || '{"name":"John Doe","email":"john@example.com","phone":"+1555-000-0000"}';
            const profile = JSON.parse(savedData);
            document.getElementById('editName').value = profile.name;
            document.getElementById('editEmail').value = profile.email;
            document.getElementById('editPhone').value = profile.phone;
        });

        cancelEditBtn.addEventListener('click', () => {
            editModal.style.display = 'none';
        });

        saveProfileBtn.addEventListener('click', () => {
            const newProfile = {
                name: document.getElementById('editName').value,
                email: document.getElementById('editEmail').value,
                phone: document.getElementById('editPhone').value
            };
            localStorage.setItem('malakProfile', JSON.stringify(newProfile));
            loadProfile();
            editModal.style.display = 'none';
        });

        // Close modal when clicking outside
        window.addEventListener('click', (e) => {
            if (e.target === editModal) editModal.style.display = 'none';
        });
    }

    loadProfile();

    // --- Active Link Highlight ---
    const navLinksList = document.querySelectorAll('.nav-links a');
    
    navLinksList.forEach(link => {
        const linkPath = link.getAttribute('href');
        if (linkPath === currentPath) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    // --- Smooth Scroll reveal ---
    const revealElements = document.querySelectorAll('.feature-card, .category-card, .product-card, .offer-card');
    
    const revealOnScroll = () => {
        const triggerBottom = window.innerHeight / 5 * 4;
        
        revealElements.forEach(el => {
            const elTop = el.getBoundingClientRect().top;
            if (elTop < triggerBottom) {
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }
        });
    };

    // Initial styles for reveal
    revealElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'all 0.6s ease-out';
    });

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Run once on load
});
