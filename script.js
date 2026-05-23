/*
========================================================================
   FREELANCER PORTFOLIO - LIGHTWEIGHT INTERACTIVE JAVASCRIPT
   Built for Data Entry & Virtual Assistant Services
========================================================================
*/

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Initialize Lucide Icons ---
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // --- 2. Sticky Header & Shrink Nav ---
  const header = document.getElementById('header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('sticky');
    } else {
      header.classList.remove('sticky');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Run once in case page loaded scrolled down

  // --- 3. Responsive Mobile Menu ---
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-link');

  const toggleMobileMenu = () => {
    hamburger.classList.toggle('open');
    navMenu.classList.toggle('open');
  };

  const closeMobileMenu = () => {
    hamburger.classList.remove('open');
    navMenu.classList.remove('open');
  };

  hamburger.addEventListener('click', toggleMobileMenu);

  navLinks.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // --- 4. Scroll Active Nav Link Highlight ---
  const sections = document.querySelectorAll('section');
  
  const highlightNavLink = () => {
    let scrollPosition = window.scrollY + 120; // offset for sticky header

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute('id');

      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${sectionId}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', highlightNavLink);
  highlightNavLink();

  // --- 5. Intersection Observer Scroll Animations ---
  const animateOnScroll = () => {
    const animationTargets = document.querySelectorAll('.scroll-reveal, .section-title-wrap, .service-card, .portfolio-item, .pricing-card');
    
    const observerOptions = {
      root: null,
      threshold: 0.12, // Trigger when 12% is visible
      rootMargin: '0px 0px -40px 0px'
    };

    const observer = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target); // Stop observing after animation triggers
        }
      });
    }, observerOptions);

    animationTargets.forEach(target => {
      observer.observe(target);
    });
  };

  animateOnScroll();

  // --- 6. Animated Filterable Portfolio Grid ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle Active Button
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');

        if (filterValue === 'all' || itemCategory === filterValue) {
          item.style.display = 'block';
          // Small timeout to allow css animations to react nicely
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transform = 'translateY(0) scale(1)';
          }, 50);
        } else {
          item.style.opacity = '0';
          item.style.transform = 'translateY(20px) scale(0.95)';
          setTimeout(() => {
            item.style.display = 'none';
          }, 300); // matches transition time
        }
      });
    });
  });

  // --- 7. Portfolio Showcase Modals ---
  const zoomBtns = document.querySelectorAll('[data-modal]');
  const closeModalBtns = document.querySelectorAll('.modal-close');
  const modals = document.querySelectorAll('.portfolio-modal');

  zoomBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modalId = btn.getAttribute('data-modal');
      const targetModal = document.getElementById(modalId);
      if (targetModal) {
        targetModal.classList.add('open');
        document.body.style.overflow = 'hidden'; // Lock background scroll
      }
    });
  });

  const closeModal = (modal) => {
    modal.classList.remove('open');
    document.body.style.overflow = 'auto'; // Unlock background scroll
  };

  closeModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const modal = btn.closest('.portfolio-modal');
      closeModal(modal);
    });
  });

  // Close modal when clicking outside contents
  modals.forEach(modal => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal(modal);
      }
    });
  });

  // Close modals on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      modals.forEach(modal => {
        if (modal.classList.contains('open')) {
          closeModal(modal);
        }
      });
    }
  });

  // --- 8. Testimonials Carousel / Slider ---
  const slides = document.querySelectorAll('.testimonial-slide');
  const dots = document.querySelectorAll('.dot');
  const prevBtn = document.getElementById('testimonial-prev');
  const nextBtn = document.getElementById('testimonial-next');
  let currentSlideIndex = 0;

  const showSlide = (index) => {
    // Wrap around boundaries
    if (index >= slides.length) currentSlideIndex = 0;
    else if (index < 0) currentSlideIndex = slides.length - 1;
    else currentSlideIndex = index;

    // Toggle active slide
    slides.forEach((slide, idx) => {
      slide.classList.toggle('active', idx === currentSlideIndex);
    });

    // Toggle active dot
    dots.forEach((dot, idx) => {
      dot.classList.toggle('active', idx === currentSlideIndex);
    });
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      showSlide(currentSlideIndex - 1);
    });

    nextBtn.addEventListener('click', () => {
      showSlide(currentSlideIndex + 1);
    });
  }

  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      const slideIdx = parseInt(dot.getAttribute('data-slide'), 10);
      showSlide(slideIdx);
    });
  });

  // Optional: Auto-rotation for testimonials every 8 seconds
  let testimonialTimer = setInterval(() => {
    showSlide(currentSlideIndex + 1);
  }, 8000);

  // Pause auto-rotation on mouse entry
  const sliderWrap = document.querySelector('.testimonials-slider-wrap');
  if (sliderWrap) {
    sliderWrap.addEventListener('mouseenter', () => clearInterval(testimonialTimer));
    sliderWrap.addEventListener('mouseleave', () => {
      testimonialTimer = setInterval(() => {
        showSlide(currentSlideIndex + 1);
      }, 8000);
    });
  }

  // --- 9. Interactive Package Button Actions & Dropdown Autoselect ---
  const selectPlanBtns = document.querySelectorAll('.pricing-btn');
  const serviceDropdown = document.getElementById('service');

  selectPlanBtns.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
      // Map pricing index to specific dropdown items
      // Index 0 = Starter Plan (Copy-Paste)
      // Index 1 = Business Pro (Excel & Data Entry)
      // Index 2 = Elite VA (Virtual Assistant Work)
      
      if (serviceDropdown) {
        if (index === 0) {
          serviceDropdown.value = 'copy-paste';
        } else if (index === 1) {
          serviceDropdown.value = 'data-entry';
        } else if (index === 2) {
          serviceDropdown.value = 'other';
        }
      }
    });
  });

  // --- 10. Interactive Contact Form Submission & Feedback ---
  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const service = serviceDropdown.options[serviceDropdown.selectedIndex].text;
      const message = document.getElementById('message').value.trim();

      // Show processing / loading status
      formStatus.className = 'form-status';
      formStatus.style.display = 'block';
      formStatus.innerHTML = '<i class="badge-dot" style="margin-right: 0.5rem;"></i> Processing your message, please wait...';
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalBtnText = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = 'Sending...';

      // Simulate API Email dispatch (1.5 seconds)
      setTimeout(() => {
        // Success response
        formStatus.className = 'form-status success';
        formStatus.innerHTML = `<strong>Thank you, ${name}!</strong> Your request for <strong>${service}</strong> has been received successfully. I will email you back at <strong>${email}</strong> within 1-2 hours to discuss files and timelines.`;
        
        // Reset inputs
        contactForm.reset();
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnText;

        // Auto hide success status after 10 seconds
        setTimeout(() => {
          formStatus.style.display = 'none';
        }, 10000);

      }, 1800000 / 1200); // 1.5 seconds delay
    });
  }

});
