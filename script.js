// Set current year in footer
document.getElementById('year').textContent = new Date().getFullYear();

// Theme toggle functionality
const themeToggle = document.getElementById('themeToggle');
const htmlElement = document.documentElement;

// Check for saved theme preference or default to light mode
const currentTheme = localStorage.getItem('theme') || 'light';
if (currentTheme === 'dark') {
  document.body.classList.add('dark-mode');
  themeToggle.textContent = '☀️';
} else {
  document.body.classList.remove('dark-mode');
  themeToggle.textContent = '🌙';
}

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  
  const isDarkMode = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
  themeToggle.textContent = isDarkMode ? '☀️' : '🌙';
});

// Smooth scroll for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  });
});

// Intersection Observer for reveal animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(element => {
  observer.observe(element);
});

// Add hover effects to project cards
document.querySelectorAll('.card.project').forEach(card => {
  card.addEventListener('mouseover', () => {
    card.style.transform = 'translateY(-5px) scale(1.02)';
  });
  
  card.addEventListener('mouseout', () => {
    card.style.transform = 'translateY(-5px)';
  });
});

// Experience card click functionality
document.querySelectorAll('.experience-card').forEach(card => {
  const dutiesSection = card.querySelector('.duties-section');
  const expandIcon = card.querySelector('.expand-icon');
  
  card.addEventListener('click', () => {
    const isOpen = dutiesSection.classList.toggle('open');
    expandIcon.style.transform = isOpen ? 'rotate(180deg)' : 'rotate(0deg)';
  });
  
  card.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      card.click();
    }
  });
});

// Project filtering and search
const projectCards = document.querySelectorAll('.project-grid .project');
const projectSearch = document.getElementById('projectSearch');
const tagButtons = document.querySelectorAll('.tag-button');
let activeTag = 'all';

const updateProjectVisibility = () => {
  const searchTerm = projectSearch.value.toLowerCase();

  projectCards.forEach(card => {
    const title = card.querySelector('h3').textContent.toLowerCase();
    const description = card.querySelector('p').textContent.toLowerCase();
    const tags = card.dataset.tags.toLowerCase();
    const matchesSearch = title.includes(searchTerm) || description.includes(searchTerm) || tags.includes(searchTerm);
    const matchesTag = activeTag === 'all' || tags.includes(activeTag);

    if (matchesSearch && matchesTag) {
      card.classList.remove('hide');
    } else {
      card.classList.add('hide');
    }
  });
};

projectSearch.addEventListener('input', updateProjectVisibility);

tagButtons.forEach(button => {
  button.addEventListener('click', () => {
    tagButtons.forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    activeTag = button.dataset.tag;
    updateProjectVisibility();
  });
});

// Contact form submission (mock)
const contactForm = document.getElementById('contactForm');
const contactSuccess = document.getElementById('contactSuccess');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('contactName').value.trim();
  const email = document.getElementById('contactEmail').value.trim();
  const subject = document.getElementById('contactSubject').value.trim();
  const message = document.getElementById('contactMessage').value.trim();

  if (!name || !email || !subject || !message) {
    contactSuccess.textContent = 'Please complete all fields before sending.';
    contactSuccess.style.color = '#ef4444';
    return;
  }

  contactSuccess.textContent = 'Thanks, your message was sent successfully!';
  contactSuccess.style.color = '#10b981';
  contactForm.reset();
});

// Generic dropdown handling (Portfolio, Resume)
document.querySelectorAll('.dropdown').forEach(dropdown => {
  const toggle = dropdown.querySelector('.dropdown-toggle');
  const menu = dropdown.querySelector('.dropdown-menu');
  if (!toggle) return;

  toggle.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = dropdown.classList.toggle('open');
    toggle.setAttribute('aria-expanded', isOpen);

    // close other dropdowns
    document.querySelectorAll('.dropdown').forEach(other => {
      if (other !== dropdown) {
        other.classList.remove('open');
        const t = other.querySelector('.dropdown-toggle');
        if (t) t.setAttribute('aria-expanded', 'false');
      }
    });
  });

  if (menu) {
    menu.querySelectorAll('a').forEach(item => {
      item.addEventListener('click', () => {
        dropdown.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }
});

document.addEventListener('click', (event) => {
  document.querySelectorAll('.dropdown').forEach(dropdown => {
    if (!dropdown.contains(event.target)) {
      dropdown.classList.remove('open');
      const t = dropdown.querySelector('.dropdown-toggle');
      if (t) t.setAttribute('aria-expanded', 'false');
    }
  });
});

// Back to top button
const backToTop = document.createElement('button');
backToTop.id = 'backToTop';
backToTop.setAttribute('aria-label', 'Back to top');
backToTop.textContent = '↑';
document.body.appendChild(backToTop);

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    backToTop.classList.add('visible');
  } else {
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Skill bar animation
const skillFills = document.querySelectorAll('.skill-bar-fill');
const skillsSection = document.getElementById('skills');

const skillObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      skillFills.forEach(fill => {
        fill.style.width = fill.dataset.width;
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

if (skillsSection) {
  skillObserver.observe(skillsSection);
}

// Typing animation — type each role sequentially and keep them visible
const typedText = document.getElementById('typed-text');
const phrases = ['IT Support Specialist', 'MERL Professional', 'Data Analyst', 'Cybersecurity Enthusiast'];
const separator = ' • ';
let phraseIdx = 0;
let charIdx = 0;
let accumulated = '';

const typeNextPhrase = () => {
  if (!typedText) return;
  if (phraseIdx >= phrases.length) return; // all done

  const current = phrases[phraseIdx];
  if (charIdx < current.length) {
    typedText.textContent = accumulated + current.slice(0, charIdx + 1);
    charIdx++;
    setTimeout(typeNextPhrase, 80);
  } else {
    // finished this phrase
    accumulated = accumulated + current;
    phraseIdx++;
    charIdx = 0;
    if (phraseIdx < phrases.length) {
      accumulated += separator;
      setTimeout(typeNextPhrase, 700);
    }
  }
};

typeNextPhrase();
