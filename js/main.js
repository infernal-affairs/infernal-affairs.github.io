// Navigation scroll effect
const nav = document.querySelector('.nav');
const navLinks = document.querySelectorAll('.nav-links a[data-section]');
const sections = document.querySelectorAll('section[id]');
const hamburger = document.querySelector('.nav-hamburger');
const navLinksList = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
  // scrolled class
  if (window.scrollY > 20) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }

  // active nav link
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) {
      current = section.getAttribute('id');
    }
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('data-section') === current) {
      link.classList.add('active');
    }
  });
});

// Hamburger toggle
hamburger.addEventListener('click', () => {
  navLinksList.classList.toggle('open');
});

// Close menu on link click (mobile)
navLinksList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinksList.classList.remove('open');
  });
});

// IntersectionObserver for scroll-in animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -60px 0px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Copy email button
const copyBtn = document.getElementById('copyEmailBtn');
const copyHint = document.getElementById('copyHint');
if (copyBtn && copyHint) {
  copyBtn.addEventListener('click', () => {
    navigator.clipboard.writeText('1822478641@qq.com').then(() => {
      copyHint.textContent = '已复制 ✓';
      copyBtn.style.borderColor = 'var(--accent)';
      setTimeout(() => {
        copyHint.textContent = '点击复制邮箱';
        copyBtn.style.borderColor = '';
      }, 2000);
    });
  });
}
