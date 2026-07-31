// Portfolio Website JavaScript

// Scroll animation
const sections = document.querySelectorAll(".section");

const showSections = () => {
  sections.forEach((section) => {
    const sectionTop = section.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;
    
    if (sectionTop < screenHeight - 100) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
    
  });
};

// Initial style
sections.forEach((section) => {
  section.style.opacity = "0";
  section.style.transform = "translateY(40px)";
  section.style.transition = "0.7s";
});

// Run animation
window.addEventListener("scroll", showSections);

// Show sections already visible
showSections();