// ============================
// PRELOADER
// ============================
window.addEventListener("load", () => {
  const preloader = document.getElementById("preloader");
  setTimeout(() => {
    preloader.classList.add("hidden");
  }, 800);
});

// ============================
// STICKY HEADER
// ============================
const header = document.getElementById("mainHeader");
window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// ============================
// MOBILE HAMBURGER MENU
// ============================
const hamburger = document.getElementById("hamburger");
const navbar = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navbar.classList.toggle("open");
});

// Close menu when a nav link is clicked
document.querySelectorAll(".nav-link, .nav-cta").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navbar.classList.remove("open");
  });
});

// ============================
// SMOOTH ACTIVE NAV HIGHLIGHT
// ============================
const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".nav-link");

const observerOptions = { rootMargin: "-40% 0px -50% 0px" };
const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + entry.target.id) {
          link.classList.add("active");
        }
      });
    }
  });
}, observerOptions);

sections.forEach((section) => sectionObserver.observe(section));

// ============================
// SCROLL ANIMATIONS (AOS-LIKE)
// ============================
const animatedEls = document.querySelectorAll("[data-aos]");

const aoObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.getAttribute("data-delay") || "0");
        setTimeout(() => {
          entry.target.classList.add("aos-animate");
        }, delay);
        aoObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 },
);

animatedEls.forEach((el) => aoObserver.observe(el));

// ============================
// ANIMATED COUNTER
// ============================
function animateCounter(el) {
  const target = parseInt(el.getAttribute("data-target"));
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target;
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current);
    }
  }, 16);
}

const statObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const counters = entry.target.querySelectorAll(".stat-num");
        counters.forEach(animateCounter);
        statObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.4 },
);

const statsSection = document.querySelector(".stats-row");
if (statsSection) statObserver.observe(statsSection);

// ============================
// CAROUSEL
// ============================
const track = document.getElementById("carouselTrack");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const dotsContainer = document.getElementById("carouselDots");

if (track) {
  const slides = track.querySelectorAll(".carousel-slide");
  let current = 0;
  let autoplayTimer;

  // Create dots
  slides.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });

  function updateDots() {
    document.querySelectorAll(".dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === current);
    });
  }

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${current * 100}%)`;
    updateDots();
  }

  function next() {
    goTo(current + 1);
  }
  function prev() {
    goTo(current - 1);
  }

  nextBtn.addEventListener("click", () => {
    next();
    resetAutoplay();
  });
  prevBtn.addEventListener("click", () => {
    prev();
    resetAutoplay();
  });

  // Touch/swipe support
  let touchStartX = 0;
  track.addEventListener(
    "touchstart",
    (e) => {
      touchStartX = e.touches[0].clientX;
    },
    { passive: true },
  );
  track.addEventListener("touchend", (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? next() : prev();
  });

  // Autoplay
  function startAutoplay() {
    autoplayTimer = setInterval(next, 4200);
  }
  function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
  }

  startAutoplay();
}

// ============================
// BACK TO TOP
// ============================
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 400) {
    backToTop.classList.add("visible");
  } else {
    backToTop.classList.remove("visible");
  }
});

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ============================
// CONTACT FORM
// ============================
function handleSubmit() {
  const btn = document.querySelector(".btn-primary.full");
  const original = btn.innerHTML;

  btn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Sending...';
  btn.style.opacity = "0.7";
  btn.style.pointerEvents = "none";

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
    btn.style.background = "#22c55e";
    btn.style.borderColor = "#22c55e";
    btn.style.opacity = "1";

    setTimeout(() => {
      btn.innerHTML = original;
      btn.style.background = "";
      btn.style.borderColor = "";
      btn.style.pointerEvents = "";
    }, 3000);
  }, 1800);
}

// ============================
// NEWSLETTER
// ============================
function subscribeNewsletter() {
  const input = document.getElementById("newsletterEmail");
  const btn = input.nextElementSibling;

  if (!input.value || !input.value.includes("@")) {
    input.style.borderColor = "#ef4444";
    setTimeout(() => {
      input.style.borderColor = "";
    }, 2000);
    return;
  }

  btn.innerHTML = '<i class="fas fa-check"></i>';
  btn.style.background = "#22c55e";
  input.value = "";

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i>';
    btn.style.background = "";
  }, 3000);
}

// ============================
// CURSOR GLOW (SUBTLE)
// ============================
const glow = document.createElement("div");
glow.style.cssText = `
  position: fixed;
  width: 300px;
  height: 300px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(175,149,5,0.04) 0%, transparent 70%);
  pointer-events: none;
  z-index: 0;
  transform: translate(-50%, -50%);
  transition: left 0.15s ease, top 0.15s ease;
`;
document.body.appendChild(glow);

window.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
