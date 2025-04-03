// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    
    // Close mobile menu if open
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu.style.display === 'flex') {
      mobileMenu.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
    
    // Smooth scroll to target
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Dark mode functionality
  const darkModeToggle = document.getElementById('darkModeToggle');
  const darkModeToggleMobile = document.getElementById('darkModeToggleMobile');
  const sunIcon = document.getElementById('sunIcon');
  const moonIcon = document.getElementById('moonIcon');
  const sunIconMobile = document.getElementById('sunIconMobile');
  const moonIconMobile = document.getElementById('moonIconMobile');
  
  // Check for saved theme preference or use light mode as default
  const savedTheme = localStorage.getItem('theme');
  
  // Apply theme based on saved preference or default to light
  if (savedTheme === 'dark') {
    document.body.setAttribute('data-theme', 'dark');
    toggleDarkModeIcons(true);
  }
  
  // Add keyboard navigation support for dark mode toggle
  darkModeToggle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDarkMode();
    }
  });
  
  darkModeToggleMobile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggleDarkMode();
    }
  });
  
  function toggleDarkMode() {
    const isDark = document.body.getAttribute('data-theme') === 'dark';
    
    if (isDark) {
      document.body.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    } else {
      document.body.setAttribute('data-theme', 'dark');
      localStorage.setItem('theme', 'dark');
    }
    
    toggleDarkModeIcons(!isDark);
    
    // Remove focus from button after toggle
    document.activeElement.blur();
  }
  
  function toggleDarkModeIcons(isDark) {
    if (isDark) {
      moonIcon.classList.add('hidden');
      sunIcon.classList.remove('hidden');
      moonIconMobile.classList.add('hidden');
      sunIconMobile.classList.remove('hidden');
      // Update ARIA attributes for accessibility
      darkModeToggle.setAttribute('aria-checked', 'true');
      darkModeToggleMobile.setAttribute('aria-checked', 'true');
    } else {
      moonIcon.classList.remove('hidden');
      sunIcon.classList.add('hidden');
      moonIconMobile.classList.remove('hidden');
      sunIconMobile.classList.add('hidden');
      // Update ARIA attributes for accessibility
      darkModeToggle.setAttribute('aria-checked', 'false');
      darkModeToggleMobile.setAttribute('aria-checked', 'false');
    }
  }
  
  // Add event listeners to toggle dark mode
  if (darkModeToggle) {
    darkModeToggle.addEventListener('click', toggleDarkMode);
  }
  
  if (darkModeToggleMobile) {
    darkModeToggleMobile.addEventListener('click', toggleDarkMode);
  }
  
  // Mobile menu functionality
  const mobileMenuButton = document.getElementById('mobileMenuButton');
  const closeMenuButton = document.getElementById('closeMenuButton');
  const mobileMenu = document.getElementById('mobileMenu');
  
  mobileMenuButton.addEventListener('click', () => {
    mobileMenu.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Prevent scrolling when menu is open
  });
  
  closeMenuButton.addEventListener('click', () => {
    mobileMenu.style.display = 'none';
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  });
  
  // Logo typing animation - with localStorage to only run once
  const logoText = document.getElementById('logo-text');
  const cursor = document.getElementById('cursor');
  const text = 'Joshua Travis Hiepler';
  
  // Check if user has seen the animation
  const hasSeenAnimation = localStorage.getItem('hasSeenLogoAnimation');
  
  // Create blink animation dynamically
  const style = document.createElement('style');
  style.textContent = `
    @keyframes blink {
      0%, 49% { opacity: 1; }
      50%, 100% { opacity: 0; }
    }
    .cursor-blink {
      animation: blink 1s infinite;
    }
    .nav-active {
      font-weight: 600;
      color: var(--color-heading) !important;
    }
    .nav-active span {
      width: 100% !important;
    }
  `;
  document.head.appendChild(style);
  
  // Hide cursor initially to make it appear after the delay
  cursor.style.opacity = '0';
  
  if (!hasSeenAnimation) {
    // Start typing animation after a small delay
    setTimeout(() => {
      // Show cursor when typing starts
      cursor.style.opacity = '1';
      let i = 0;
      
      const typingInterval = setInterval(() => {
        if (i < text.length) {
          // Add the next character to the text
          logoText.textContent += text.charAt(i);
          i++;
        } else {
          clearInterval(typingInterval);
          // Add blinking animation after typing is complete
          cursor.classList.add('cursor-blink');
          // Mark as seen
          localStorage.setItem('hasSeenLogoAnimation', 'true');
        }
      }, 100); // typing speed in milliseconds
    }, 500); // initial delay before typing starts
  } else {
    // Skip animation for returning visitors
    logoText.textContent = text;
    cursor.style.opacity = '1';
    cursor.classList.add('cursor-blink');
  }
  
  // Initialize scroll reveal animations
  const revealElements = document.querySelectorAll('.reveal');
  
  function checkReveal() {
    const windowHeight = window.innerHeight;
    const revealPoint = 150;
    
    revealElements.forEach(element => {
      const elementTop = element.getBoundingClientRect().top;
      
      if (elementTop < windowHeight - revealPoint) {
        element.classList.add('active');
      }
    });
  }
  
  // Add scroll event listener for reveal animations
  window.addEventListener('scroll', checkReveal);
  // Run once on page load
  checkReveal();
  
  // Highlight active section in navigation
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('nav a[href^="#"]');
  const mobileNavLinks = document.querySelectorAll('#mobileMenu a[href^="#"]');
  
  // Create a single Intersection Observer for all sections
  const observerOptions = {
    rootMargin: '-100px 0px -70% 0px', // Adjust this to change when the active class is applied
    threshold: 0
  };
  
  const updateActiveNavLink = (id) => {
    // Update desktop navigation
    navLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('nav-active');
      } else {
        link.classList.remove('nav-active');
      }
    });
    
    // Update mobile navigation
    mobileNavLinks.forEach(link => {
      if (link.getAttribute('href') === `#${id}`) {
        link.classList.add('nav-active');
      } else {
        link.classList.remove('nav-active');
      }
    });
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        updateActiveNavLink(entry.target.id);
      }
    });
  }, observerOptions);
  
  // Observe all sections
  sections.forEach(section => {
    observer.observe(section);
  });
});