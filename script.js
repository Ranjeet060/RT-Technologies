/*
  BRTQ - Interactions and animations
  Includes theme toggle, typing effect, counters, FAQ accordion, and scroll controls.
*/

document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('.toggle-theme');
  const htmlElement = document.documentElement;
  const menuToggle = document.querySelector('.menu-toggle');
  const headerMenu = document.querySelector('.header-menu');
  const scrollBtn = document.querySelector('.scroll-top');
  const typedText = document.querySelector('.typing-text');
  const counters = document.querySelectorAll('.count');
  const faqItems = document.querySelectorAll('.faq-item');
  const authModal = document.getElementById('auth-modal');
  const authTabs = document.querySelectorAll('.auth-tab');
  const authForms = document.querySelectorAll('.auth-form');
  const loginButton = document.querySelector('.login-btn');
  const registerButton = document.querySelector('.register-btn');
  const authClose = document.querySelector('.auth-close');
  const toast = document.getElementById('toast');

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(showToast.timeoutId);
    showToast.timeoutId = setTimeout(() => {
      toast.classList.remove('show');
    }, 2800);
  }

  // Theme toggle with system preference fallback
  const currentTheme = localStorage.getItem('theme');
  if (currentTheme === 'light') {
    htmlElement.classList.add('light-theme');
  }

  toggleButton.addEventListener('click', () => {
    htmlElement.classList.toggle('light-theme');
    const isLight = htmlElement.classList.contains('light-theme');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    toggleButton.innerHTML = isLight ? '<i class="fas fa-moon"></i>' : '<i class="fas fa-sun"></i>';
  });

  // Language switching functionality
  const languageSelect = document.getElementById('language-select');
  const currentLanguage = localStorage.getItem('language') || 'en';

  // Set initial language
  if (languageSelect) {
    languageSelect.value = currentLanguage;
    changeLanguage(currentLanguage);

    languageSelect.addEventListener('change', (e) => {
      const selectedLanguage = e.target.value;
      localStorage.setItem('language', selectedLanguage);
      changeLanguage(selectedLanguage);
    });
  }

  // Function to change language
  function changeLanguage(lang) {
    const elementsWithTranslations = document.querySelectorAll('[data-en]');
    elementsWithTranslations.forEach((element) => {
      const translationKey = `data-${lang}`;
      if (element.hasAttribute(translationKey)) {
        element.textContent = element.getAttribute(translationKey);
      }
    });

    // Update typing strings for the hero section
    const typingStrings = getTypingStrings(lang);
  }

  // Typing strings for different languages
  function getTypingStrings(lang) {
    const strings = {
      en: ['Empowering Future Through Education & Technology', 'Building Learning Experiences for Tomorrow', 'Innovating IT Services with Education-Led Solutions'],
      es: ['Empoderando el Futuro a través de Educación y Tecnología', 'Construyendo Experiencias de Aprendizaje para Mañana', 'Innovando Servicios de TI con Soluciones Educativas'],
      fr: ['Autonomiser l\'Avenir par l\'Éducation et la Technologie', 'Construire des Expériences d\'Apprentissage pour Demain', 'Innover les Services Informatiques avec des Solutions Educatives'],
      de: ['Die Zukunft durch Bildung und Technologie stärken', 'Lernmöglichkeiten für Morgen schaffen', 'IT-Dienste mit bildungsgeführten Lösungen innovieren'],
      hi: ['शिक्षा और प्रौद्योगिकी के माध्यम से भविष्य को सशक्त बनाना', 'कल के लिए सीखने के अनुभव बनाना', 'शिक्षा-नेतृत्व वाले समाधानों के साथ IT सेवाओं में नवाचार']
    };
    return strings[lang] || strings['en'];
  }

  // Mobile menu toggle
  menuToggle.addEventListener('click', () => {
    headerMenu.classList.toggle('open');
  });

  // Smooth typing animation for hero tagline
  const typingStrings = getTypingStrings(currentLanguage);
  let currentIndex = 0;
  let charIndex = 0;
  let typingForward = true;

  function typeLoop() {
    if (!typedText) return;
    const currentString = typingStrings[currentIndex];
    if (typingForward) {
      typedText.textContent = currentString.slice(0, charIndex + 1);
      charIndex += 1;
      if (charIndex === currentString.length) {
        typingForward = false;
        setTimeout(typeLoop, 1500);
        return;
      }
    } else {
      typedText.textContent = currentString.slice(0, charIndex - 1);
      charIndex -= 1;
      if (charIndex === 0) {
        typingForward = true;
        currentIndex = (currentIndex + 1) % typingStrings.length;
      }
    }
    setTimeout(typeLoop, typingForward ? 80 : 40);
  }

  if (typedText) {
    typeLoop();
  }

  // Animated counter
  const isElementInView = (element) => {
    const rect = element.getBoundingClientRect();
    return rect.top < window.innerHeight && rect.bottom >= 0;
  };

  const animateCounters = () => {
    counters.forEach((counter) => {
      const target = +counter.dataset.target;
      const value = +counter.textContent;
      if (value < target && isElementInView(counter)) {
        const increment = Math.ceil(target / 120);
        counter.textContent = Math.min(value + increment, target);
      }
    });
  };

  window.addEventListener('scroll', animateCounters);
  animateCounters();

  // FAQ accordion behavior
  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button.addEventListener('click', () => {
      item.classList.toggle('open');
    });
  });

  // Auth modal controls
  function openAuthModal(tab = 'login') {
    if (!authModal) return;
    authModal.classList.add('open');
    authModal.setAttribute('aria-hidden', 'false');

    authTabs.forEach((button) => {
      const isActive = button.dataset.tab === tab;
      button.classList.toggle('active', isActive);
    });

    authForms.forEach((form) => {
      form.classList.toggle('active', form.id === `${tab}-form`);
    });
  }

  function closeAuthModal() {
    if (!authModal) return;
    authModal.classList.remove('open');
    authModal.setAttribute('aria-hidden', 'true');
  }

  function isStrongPassword(password) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/.test(password);
  }

  loginButton?.addEventListener('click', () => openAuthModal('login'));
  registerButton?.addEventListener('click', () => openAuthModal('register'));
  authClose?.addEventListener('click', closeAuthModal);

  authModal?.addEventListener('click', (event) => {
    if (event.target === authModal) closeAuthModal();
  });

  authTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      openAuthModal(tab.dataset.tab);
    });
  });

  document.getElementById('login-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value.trim();

    if (!email || !password) {
      showToast('Please enter your email and password.');
      return;
    }

    const registrations = JSON.parse(localStorage.getItem('brtqCandidates') || '[]');
    const candidate = registrations.find((entry) => entry.email.toLowerCase() === email.toLowerCase() && entry.password === password);

    if (!candidate) {
      showToast('Candidate not found. Please register first.');
      return;
    }

    localStorage.setItem('brtqUser', JSON.stringify({ email: candidate.email, role: candidate.role, name: candidate.name }));
    window.location.href = 'student.html';
  });

  document.getElementById('register-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const password = form.password.value.trim();
    const role = form.role.value;

    if (!name || !email || !password) {
      showToast('Please complete all registration fields.');
      return;
    }

    if (!isStrongPassword(password)) {
      showToast('Password must be 8+ chars with uppercase, lowercase, number and symbol.');
      return;
    }

    const registrations = JSON.parse(localStorage.getItem('brtqCandidates') || '[]');
    const existingIndex = registrations.findIndex((entry) => entry.email.toLowerCase() === email.toLowerCase());

    if (existingIndex >= 0) {
      registrations[existingIndex] = { name, email, password, role };
    } else {
      registrations.push({ name, email, password, role });
    }

    localStorage.setItem('brtqCandidates', JSON.stringify(registrations));
    localStorage.setItem('brtqUser', JSON.stringify({ email, role, name }));
    window.location.href = 'student.html';
  });

  document.getElementById('admin-form')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const form = event.target;
    const email = form.email.value.trim();
    const password = form.password.value.trim();
    const admin = JSON.parse(localStorage.getItem('brtqAdmin') || JSON.stringify({
      email: 'admin@brtq.com',
      password: 'BRTQ@Admin2026'
    }));

    if (email.toLowerCase() === admin.email.toLowerCase() && password === admin.password) {
      localStorage.setItem('brtqUser', JSON.stringify({ email: admin.email, role: 'admin', name: 'Admin Staff' }));
      window.location.href = 'admin.html';
      return;
    }

    showToast('Invalid admin credentials.');
  });

  // Scroll to top button
  window.addEventListener('scroll', () => {
    if (window.scrollY > 500) {
      scrollBtn.classList.add('show');
    } else {
      scrollBtn.classList.remove('show');
    }
  });

  scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // Fade in items on scroll
  const faders = document.querySelectorAll('.fade-in');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.15 });
  faders.forEach((fader) => observer.observe(fader));

  // Set theme icon state
  if (htmlElement.classList.contains('light-theme')) {
    toggleButton.innerHTML = '<i class="fas fa-moon"></i>';
  } else {
    toggleButton.innerHTML = '<i class="fas fa-sun"></i>';
  }

  // Chatbot functionality
  const chatbotToggle = document.getElementById('chatbot-toggle');
  const chatbotWindow = document.getElementById('chatbot-window');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatbotMessages = document.getElementById('chatbot-messages');
  const chatbotInput = document.getElementById('chatbot-input');
  const chatbotSend = document.getElementById('chatbot-send');
  const quickReplies = document.querySelectorAll('.quick-reply');
  const chatbotContainer = document.querySelector('.chatbot-container');

  // Chatbot responses database
  const responses = {
    greeting: [
      "Hello! Welcome to BRTQ. How can I assist you today?",
      "Hi there! I'm here to help you learn more about our services.",
      "Welcome! What would you like to know about BRTQ?"
    ],
    services: [
      "We offer comprehensive IT services including:\n• Web Development (React, Node.js, Python)\n• Mobile App Development\n• AI & Machine Learning Solutions\n• Cloud Services & DevOps\n• Enterprise Software Development\n\nWhich service interests you most?",
      "Our IT services cover:\n- Custom web applications\n- Mobile apps for iOS/Android\n- AI-powered solutions\n- Cloud infrastructure\n- Digital transformation\n\nWould you like details on any specific service?"
    ],
    courses: [
      "We provide industry-leading training programs:\n• Full-Stack Web Development\n• Data Science & Machine Learning\n• Mobile App Development\n• Cloud Computing (AWS/Azure)\n• DevOps & CI/CD\n• Cybersecurity\n\nAll courses include hands-on projects and certification.",
      "Our training courses include:\n- Web Development Bootcamp\n- Python for Data Science\n- React & Node.js\n- Mobile Development\n- Cloud Architecture\n- AI/ML Fundamentals\n\nCourses are available online and in-person."
    ],
    pricing: [
      "Our pricing depends on project scope and complexity. We offer:\n• Fixed-price projects for well-defined requirements\n• Time & materials for ongoing development\n• Training packages starting from $299\n• Enterprise solutions with custom pricing\n\nWould you like a free consultation to discuss your needs?",
      "We provide flexible pricing options:\n- Web Development: $5,000 - $50,000+\n- Mobile Apps: $10,000 - $75,000+\n- AI Solutions: $15,000 - $100,000+\n- Training: $299 - $2,999 per course\n\nContact us for a personalized quote!"
    ],
    contact: [
      "You can reach us through:\n• Email: info@brtq.com\n• Phone: +1 (555) 123-4567\n• Live Chat: You're talking to me right now!\n• Office: 123 Tech Street, Innovation City\n\nWould you like me to help you schedule a consultation?",
      "Get in touch with our team:\n📧 Email: contact@brtq.com\n📞 Phone: (555) 123-BRTQ\n💬 Live Chat: Available 24/7\n🏢 Visit: 123 Innovation Drive, Tech City\n\nWe're here to help!"
    ],
    about: [
      "BRTQ is a leading provider of education and IT services, empowering businesses and individuals with cutting-edge technology solutions. We specialize in web development, mobile apps, AI solutions, and comprehensive training programs.",
      "Founded with a vision to bridge the gap between education and technology, BRTQ delivers enterprise-grade solutions and world-class training to help businesses thrive in the digital age."
    ],
    default: [
      "I'm here to help you learn about BRTQ! You can ask me about our services, training courses, pricing, or how to get in touch. Try clicking one of the quick reply buttons above.",
      "I can assist you with information about:\n• Our IT services and solutions\n• Training courses and certifications\n• Pricing and packages\n• Contact information\n• Company information\n\nWhat would you like to know?",
      "Feel free to ask me about anything related to BRTQ. I'm knowledgeable about our services, courses, pricing, and how we can help your business grow!"
    ]
  };

  // Function to add message to chat
  function addMessage(content, type = 'bot') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}-message`;

    const avatarDiv = document.createElement('div');
    avatarDiv.className = 'message-avatar';

    const avatarIcon = document.createElement('i');
    avatarIcon.className = type === 'bot' ? 'fas fa-robot' : 'fas fa-user';
    avatarDiv.appendChild(avatarIcon);

    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';

    const messageP = document.createElement('p');
    messageP.innerHTML = content.replace(/\n/g, '<br>');
    contentDiv.appendChild(messageP);

    const timeSpan = document.createElement('span');
    timeSpan.className = 'message-time';
    timeSpan.textContent = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    contentDiv.appendChild(timeSpan);

    messageDiv.appendChild(avatarDiv);
    messageDiv.appendChild(contentDiv);

    chatbotMessages.appendChild(messageDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }

  // Function to get bot response
  function getBotResponse(userMessage) {
    const message = userMessage.toLowerCase();

    if (message.includes('hello') || message.includes('hi') || message.includes('hey')) {
      return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
    } else if (message.includes('service') || message.includes('web') || message.includes('app') || message.includes('development')) {
      return responses.services[Math.floor(Math.random() * responses.services.length)];
    } else if (message.includes('course') || message.includes('training') || message.includes('learn') || message.includes('education')) {
      return responses.courses[Math.floor(Math.random() * responses.courses.length)];
    } else if (message.includes('price') || message.includes('cost') || message.includes('fee') || message.includes('budget')) {
      return responses.pricing[Math.floor(Math.random() * responses.pricing.length)];
    } else if (message.includes('contact') || message.includes('phone') || message.includes('email') || message.includes('reach')) {
      return responses.contact[Math.floor(Math.random() * responses.contact.length)];
    } else if (message.includes('about') || message.includes('company') || message.includes('who')) {
      return responses.about[Math.floor(Math.random() * responses.about.length)];
    } else {
      return responses.default[Math.floor(Math.random() * responses.default.length)];
    }
  }

  // Function to handle user input
  function handleUserInput(message) {
    if (!message.trim()) return;

    addMessage(message, 'user');

    // Simulate typing delay
    setTimeout(() => {
      const response = getBotResponse(message);
      addMessage(response, 'bot');
    }, 500 + Math.random() * 1000);
  }

  // Chatbot toggle
  chatbotToggle.addEventListener('click', () => {
    const isOpen = chatbotWindow.classList.contains('open');

    if (isOpen) {
      // Close the chat
      chatbotWindow.classList.remove('open');
      chatbotToggle.style.transform = 'scale(1)';
      setTimeout(() => {
        chatbotToggle.style.display = 'flex';
      }, 400); // Wait for animation to complete
    } else {
      // Open the chat
      chatbotToggle.style.display = 'none';
      chatbotToggle.style.transform = 'scale(0)';
      setTimeout(() => {
        chatbotWindow.classList.add('open');
        // Focus on input for better UX
        setTimeout(() => {
          chatbotInput.focus();
        }, 500);
      }, 50); // Small delay for smooth animation
    }
  });

  // Chatbot close
  chatbotClose.addEventListener('click', () => {
    chatbotWindow.classList.remove('open');
    setTimeout(() => {
      chatbotToggle.style.display = 'flex';
    }, 300);
  });

  // Close chatbot when clicking outside
  document.addEventListener('click', (e) => {
    if (!chatbotContainer.contains(e.target) && chatbotWindow.classList.contains('open')) {
      chatbotWindow.classList.remove('open');
      setTimeout(() => {
        chatbotToggle.style.display = 'flex';
      }, 300);
    }
  });

  // Send message on button click
  chatbotSend.addEventListener('click', () => {
    const message = chatbotInput.value;
    chatbotInput.value = '';
    handleUserInput(message);
  });

  // Send message on Enter key
  chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      const message = chatbotInput.value;
      chatbotInput.value = '';
      handleUserInput(message);
    }
  });

  // Quick reply buttons
  quickReplies.forEach(button => {
    button.addEventListener('click', () => {
      const replyType = button.dataset.reply;
      let message = '';

      switch(replyType) {
        case 'services':
          message = 'Tell me about your services';
          break;
        case 'courses':
          message = 'What training courses do you offer?';
          break;
        case 'contact':
          message = 'How can I contact you?';
          break;
        case 'pricing':
          message = 'What are your prices?';
          break;
      }

      handleUserInput(message);
    });
  });

  // Show welcome message after a delay
  setTimeout(() => {
    if (!chatbotWindow.classList.contains('open')) {
      // Show notification badge
      document.getElementById('chatbot-badge').style.display = 'flex';
    }
  }, 3000);
});
