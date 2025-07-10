// Header hide on scroll down, show on scroll up
let lastScrollTop = 0;
const header = document.querySelector("header");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;

  if (scrollTop > lastScrollTop) {
    // Scroll down hide header
    header.style.top = "-100px";
  } else {
    // Scroll up show header
    header.style.top = "0";
  }

  lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; // avoid negative value
});

// Add shadow to header only when scrolling
window.addEventListener("scroll", () => {
  const header = document.querySelector("header");

  if (window.scrollY > 10) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Slideshow for ALL .slideshow-container elements
const slideshowContainers = document.querySelectorAll(".slideshow-container");
const imageUrls = [

  "./images/hero-flmp.jpg",
  "./images/lawn-lots.jpg",
  "./images/crematorium.jpg",
  "./images/columbarium.jpg",
  "./images/chaplet.jpg"
];

// Function to create slideshow in a container
function setupSlideshow(container) {
  let currentIndex = 0;

  const img = document.createElement("img");
  img.src = imageUrls[currentIndex];
  img.classList.add("slideshow-img");
  container.classList.add("animate-slide-in");
  container.appendChild(img);

  const leftArrow = document.createElement("span");
  leftArrow.innerHTML = "&#10094;";
  leftArrow.classList.add("arrow", "left-arrow");

  const rightArrow = document.createElement("span");
  rightArrow.innerHTML = "&#10095;";
  rightArrow.classList.add("arrow", "right-arrow");

  const dotsContainer = document.createElement("div");
  dotsContainer.classList.add("dots-container");

  const dots = imageUrls.map((_, index) => {
    const dot = document.createElement("span");
    dot.classList.add("dot");
    if (index === currentIndex) dot.classList.add("active");

    dot.addEventListener("click", () => {
      currentIndex = index;
      updateSlide();
    });

    dotsContainer.appendChild(dot);
    return dot;
  });

  function updateSlide() {
    img.src = imageUrls[currentIndex];
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentIndex);
    });
  }

  leftArrow.onclick = () => {
    currentIndex = (currentIndex - 1 + imageUrls.length) % imageUrls.length;
    updateSlide();
  };

  rightArrow.onclick = () => {
    currentIndex = (currentIndex + 1) % imageUrls.length;
    updateSlide();
  };

  setInterval(() => {
    currentIndex = (currentIndex + 1) % imageUrls.length;
    updateSlide();
  }, 3000);

  container.appendChild(leftArrow);
  container.appendChild(rightArrow);
  container.appendChild(dotsContainer);
}

// Initialize slideshow for each container
slideshowContainers.forEach(container => setupSlideshow(container));


// Toggle Menu
function toggleMenu() {
  const navbar = document.querySelector("nav.navbar");
  navbar.classList.toggle("active");
}

// Auto-close when clicking nav link
  document.querySelectorAll("nav.navbar a").forEach(link => {
  link.addEventListener("click", () => {
  document.querySelector("nav.navbar").classList.remove("active");
  });
});

// Close if clicking outside
document.addEventListener("click", (e) => {
  const navbar = document.querySelector("nav.navbar");
  const toggle = document.querySelector(".menu-toggle");

  if (!navbar.contains(e.target) && !toggle.contains(e.target)) {
    navbar.classList.remove("active");
  }
});

// THEME TOGGLE FUNCTIONALITY
const themeToggleBtn = document.getElementById("themeToggleBtn");
const themeDropdown = document.querySelector(".theme-dropdown");

themeToggleBtn.addEventListener("click", () => {
  themeDropdown.classList.toggle("hidden");

  const arrow = themeToggleBtn.querySelector(".theme-arrow");
  if (themeDropdown.classList.contains("hidden")) {
    arrow.textContent = "▼";
  } else {
    arrow.textContent = "▲";
  }
});

document.addEventListener("click", function (e) {
  const isClickInsideDropdown = themeDropdown.contains(e.target);
  const isClickOnButton = themeToggleBtn.contains(e.target);

  if (!isClickInsideDropdown && !isClickOnButton) {
    themeDropdown.classList.add("hidden");
    themeToggleBtn.querySelector(".theme-arrow").textContent = "▼"; // reset arrow
  }
});

function setTheme(mode) {
  localStorage.setItem("theme", mode);
  applyTheme(mode);

  // Auto-close the dropdown after selection
  themeDropdown.classList.add("hidden");
}

// Close theme dropdown when clicking outside
document.addEventListener("click", function (e) {
  const isClickInsideDropdown = themeDropdown.contains(e.target);
  const isClickOnButton = themeToggleBtn.contains(e.target);

  if (!isClickInsideDropdown && !isClickOnButton) {
    themeDropdown.classList.add("hidden");
  }
});

function applyTheme(mode) {
  const body = document.body;
  const iconSpan = themeToggleBtn.querySelector(".theme-icon");

  if (mode === "light") {
    body.classList.remove("dark");
    iconSpan.textContent = "☀";
  } else if (mode === "dark") {
    body.classList.add("dark");
    iconSpan.textContent = "☾";
  } else {
    const isDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    body.classList.toggle("dark", isDark);
    iconSpan.textContent = "⚙";
  }
}

window.addEventListener("load", () => {
  const saved = localStorage.getItem("theme") || "auto";
  applyTheme(saved);

  // Animation for hero section
  document.querySelector(".hero").classList.add("animate-hero-slide-in");
});

window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  const saved = localStorage.getItem("theme") || "auto";
  if (saved === "auto") applyTheme("auto");
});

// Active link sa navbar
const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll(".nav-link");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 100;
      const sectionHeight = section.clientHeight;
      if (pageYOffset >= sectionTop && pageYOffset < sectionTop + sectionHeight) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("active");
      }
    });
  });

// Animation for About Us  
function handleScrollAnimations() {
  const animatedElements = document.querySelectorAll('.animate-from-left, .animate-from-right');

  animatedElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}

// Check on scroll and initial load
window.addEventListener('scroll', handleScrollAnimations);
window.addEventListener('load', handleScrollAnimations);

function handleBoardAnimation() {
  const boardCards = document.querySelectorAll('.board-card');

  boardCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      setTimeout(() => {
        card.classList.add('show');
      }, index * 100); // staggered effect, 150ms delay bawat card
    }
  });
}

// Tawagin sa scroll at load
window.addEventListener('scroll', handleBoardAnimation);
window.addEventListener('load', handleBoardAnimation);

// Scroll animation for gallery items
function handleGalleryAnimation() {
  const galleryItems = document.querySelectorAll('.gallery-item');

  galleryItems.forEach(item => {
    const rect = item.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      item.classList.add('show');
    }
  });
}

function handleAnnouncementAgentAnimation() {
  const elements = document.querySelectorAll('.agent-card, .top-card');

  elements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}

// Tawagin sa scroll at load
window.addEventListener('scroll', handleAnnouncementAgentAnimation);
window.addEventListener('load', handleAnnouncementAgentAnimation);

window.addEventListener('scroll', handleGalleryAnimation);
window.addEventListener('load', handleGalleryAnimation);

function handleContactAnimation() {
  const leftBox = document.querySelector('.animate-contact-left');
  const rightBox = document.querySelector('.animate-contact-right');

  [leftBox, rightBox].forEach(box => {
    const rect = box.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      box.classList.add('show');
    }
  });
}

window.addEventListener('scroll', handleContactAnimation);
window.addEventListener('load', handleContactAnimation);

function handleFooterAnimation() {
  const leftElements = document.querySelectorAll('.animate-footer-left');
  const rightElements = document.querySelectorAll('.animate-footer-right');

  [...leftElements, ...rightElements].forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}

window.addEventListener('scroll', handleFooterAnimation);
window.addEventListener('load', handleFooterAnimation);

// Toggle description in gallery, auto-close others
document.querySelectorAll('.toggle-desc-btn').forEach(button => {
  button.addEventListener('click', () => {
    const galleryInfo = button.closest('.gallery-info');
    const currentDesc = galleryInfo.querySelector('.gallery-desc');
    const isOpen = !currentDesc.classList.contains('hidden');

    // Close all open descriptions and reset button labels
    document.querySelectorAll('.gallery-desc').forEach(desc => desc.classList.add('hidden'));
    document.querySelectorAll('.toggle-desc-btn').forEach(btn => btn.textContent = 'Show More ▼');

    // Toggle current one
    if (!isOpen) {
      currentDesc.classList.remove('hidden');
      button.textContent = 'Show Less ▲';
    } else {
      button.textContent = 'Show More ▼';
    }
  });
});

// Modal functionality
const modal = document.getElementById("modal");
const modalImage = document.getElementById("modal-image");

function openModal(type) {
  let src = "";
  let title = "";

  switch (type) {
    case "chaplet":
      src = "chaplet-pricelist.jpg";
      title = "Pre-need Chaplet Pricelist";
      break;
    case "columbarium":
      src = "columbarium-pricelist.jpg";
      title = "Columbarium Pricelist";
      break;
    case "lawn":
      src = "lawn-pricelist.jpg";
      title = "Lawn Lots Pricelist";
      break;
    case "garden":
      src = "garden-pricelist.jpg";
      title = "Garden Niches Pricelist";
      break;
  }

  document.getElementById("modal-image").src = src;
  document.querySelector(".modal-title").textContent = title;
  modal.classList.remove("hidden");
}

function closeModal() {
  modal.classList.add("hidden");
  modalImage.src = "";
}

// Close modal when clicking outside the modal-content
modal.addEventListener("click", function (e) {
  const modalContent = document.querySelector(".modal-content");

  // Check if the click is outside the modal content
  if (!modalContent.contains(e.target)) {
    closeModal();
  }
});

// Auto-close "Show More" when clicking outside
document.addEventListener('click', function (e) {
  // Loop through all open descriptions
  document.querySelectorAll('.gallery-desc:not(.hidden)').forEach((desc) => {
    const button = desc.closest('.gallery-info').querySelector('.toggle-desc-btn');

    // If the click is outside the current gallery-info
    if (!desc.closest('.gallery-info').contains(e.target)) {
      desc.classList.add('hidden');
      button.textContent = 'Show More ▼';
    }
  });
});

// ANNOUNCEMENT MODAL LOGIC
const announcementModal = document.getElementById("announcementModal");
const announcementTitle = document.getElementById("announcementModalTitle");
const announcementBody = document.getElementById("announcementModalBody");

document.querySelectorAll(".read-more-btn").forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".announcement-card");
    const title = card.dataset.title;
    const content = card.dataset.content;

    announcementTitle.textContent = title;
    announcementBody.textContent = content;
    announcementModal.classList.remove("hidden");
  });
});

function closeAnnouncementModal() {
  announcementModal.classList.add("hidden");
}

// Close modal when clicking outside the content
announcementModal.addEventListener("click", (e) => {
  const modalContent = announcementModal.querySelector(".modal-content");
  if (!modalContent.contains(e.target)) {
    closeAnnouncementModal();
  }
});





