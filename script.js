// Loading Screen
window.addEventListener('DOMContentLoaded', function(){
  setTimeout(() => {
    document.getElementById('loader').style.opacity = '0';
    setTimeout(() => document.getElementById('loader').style.display = 'none', 800);
  }, 1700);
});

// Fade-In Sections on Scroll (with light parallax)
const fadeEls = document.querySelectorAll('.fade-in-section');
const fadeInOpts = { threshold: 0.15 };
const fadeInOnScroll = (entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
      // For parallax effect
      gsap.to(entry.target, { y: 0, opacity: 1, duration: 1.1, ease: "power2.out" });
    }
  });
};
const fadeInObserver = new IntersectionObserver(fadeInOnScroll, fadeInOpts);
fadeEls.forEach(section => {
  fadeInObserver.observe(section);
  gsap.set(section, { y: 60, opacity: 0 });
});

// Animate Skill Bars
function animateSkillBars() {
  document.querySelectorAll('.bar-fill').forEach(bar => {
    bar.style.width = '0';
    setTimeout(() => {
      bar.style.transition = 'width 1.7s cubic-bezier(.6,.35,.7,1)';
      bar.style.width = bar.dataset.width || '0';
    }, 350);
  });
}
let skillsViewed = false;
window.addEventListener('scroll', () => {
  const skillSection = document.getElementById('skills');
  if (skillSection && !skillsViewed) {
    const rect = skillSection.getBoundingClientRect();
    if (rect.top < window.innerHeight - 90) {
      animateSkillBars();
      skillsViewed = true;
    }
  }
});

// "Hire Me" Button Animation with GSAP
document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('hireme-btn');
  if (btn) {
    btn.addEventListener('mouseover', () => {
      gsap.to(btn, { scale: 1.05, backgroundColor: '#fff9e8', color: '#d8b86a', duration: .16 });
    });
    btn.addEventListener('mouseout', () => {
      gsap.to(btn, { scale: 1, backgroundColor: '#d8b86a', color: '#101012', duration: .22 });
    });
    btn.addEventListener('click', () => {
      gsap.to(btn, { scale: 1.12, backgroundColor: '#fff9e8', color: '#d8b86a', duration: .22, yoyo: true, repeat: 1 });
      setTimeout(() => window.location.href = "mailto:fadhil.e.luxury@gmail.com", 450);
    });
  }
});