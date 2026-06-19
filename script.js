document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. THEME TOGGLE (LIGHT / DARK MODE)
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const rootElement = document.documentElement;

  // Check for saved theme preference, otherwise use system preference or default to dark
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

  if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
    rootElement.classList.add('light-mode');
  } else {
    rootElement.classList.remove('light-mode');
  }

  themeToggleBtn.addEventListener('click', () => {
    rootElement.classList.toggle('light-mode');
    
    // Save current theme to localStorage
    if (rootElement.classList.contains('light-mode')) {
      localStorage.setItem('theme', 'light');
    } else {
      localStorage.setItem('theme', 'dark');
    }
  });


  /* ==========================================================================
     2. SCROLL HEADER EFFECT
     ========================================================================== */
  const header = document.querySelector('.header');
  const scrollThreshold = 50;

  const handleScrollHeader = () => {
    if (window.scrollY > scrollThreshold) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScrollHeader);
  handleScrollHeader(); // Run once on startup in case page starts scrolled down


  /* ==========================================================================
     3. MOBILE NAVIGATION MENU
     ========================================================================== */
  const mobileToggleBtn = document.getElementById('mobile-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  mobileToggleBtn.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Toggle icon visual between menu and close
    const isActive = navMenu.classList.contains('active');
    mobileToggleBtn.setAttribute('aria-expanded', isActive);
    
    if (isActive) {
      mobileToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`;
    } else {
      mobileToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    }
  });

  // Close mobile menu when clicking a nav link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        mobileToggleBtn.setAttribute('aria-expanded', false);
        mobileToggleBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
      }
    });
  });


  /* ==========================================================================
     4. ANIMATED SKILL BARS ON SCROLL
     ========================================================================== */
  const skillBars = document.querySelectorAll('.skill-bar-fill');
  
  const animateSkills = () => {
    skillBars.forEach(bar => {
      const targetWidth = bar.getAttribute('data-percent');
      bar.style.width = targetWidth + '%';
    });
  };

  // Setup IntersectionObserver for skills section
  const skillsSection = document.getElementById('skills');
  
  if (skillsSection && 'IntersectionObserver' in window) {
    const skillsObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.unobserve(entry.target); // Trigger animation only once
        }
      });
    }, {
      threshold: 0.15 // Trigger when 15% of the section is visible
    });
    
    skillsObserver.observe(skillsSection);
  } else {
    // Fallback: Animate immediately if IntersectionObserver isn't supported
    setTimeout(animateSkills, 500);
  }


  /* ==========================================================================
     5. ACTIVE LINK TRACKING ON SCROLL
     ========================================================================== */
  const sections = document.querySelectorAll('section');
  
  if ('IntersectionObserver' in window) {
    const navObserverOptions = {
      root: null,
      rootMargin: '-20% 0px -60% 0px', // Shift observer zone toward upper middle of screen
      threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const sectionId = entry.target.getAttribute('id');
          
          navLinks.forEach(link => {
            if (link.getAttribute('href') === `#${sectionId}`) {
              link.classList.add('active');
            } else {
              link.classList.remove('active');
            }
          });
        }
      });
    }, navObserverOptions);

    sections.forEach(section => {
      navObserver.observe(section);
    });
  }


  /* ==========================================================================
     6. CONTACT FORM HANDLING & VALIDATION
     ========================================================================== */
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nameInput = document.getElementById('name').value.trim();
    const emailInput = document.getElementById('email').value.trim();
    const subjectInput = document.getElementById('subject').value.trim();
    const messageInput = document.getElementById('message').value.trim();

    // Reset status
    formStatus.className = 'form-status';
    formStatus.textContent = '';

    // Frontend validation
    if (!nameInput || !emailInput || !subjectInput || !messageInput) {
      formStatus.classList.add('error');
      formStatus.textContent = 'Please fill out all fields.';
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailInput)) {
      formStatus.classList.add('error');
      formStatus.textContent = 'Please enter a valid email address.';
      return;
    }

    // Success response simulation
    formStatus.classList.add('success');
    formStatus.textContent = 'Thank you, your message has been sent successfully!';
    
    // Clear form inputs
    contactForm.reset();

    // Auto fadeout success message after 5 seconds
    setTimeout(() => {
      formStatus.style.opacity = '0';
      setTimeout(() => {
        formStatus.className = 'form-status';
        formStatus.textContent = '';
        formStatus.style.opacity = '1';
      }, 400);
    }, 5000);
  });

});
