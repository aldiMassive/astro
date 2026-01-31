/**
 * Motion.dev Animation Library for GameGear
 * Ultra-smooth 60fps animations with spring physics
 */

import { animate, stagger, inView, scroll, spring } from "@motionone/dom";

// ============================================
// SMOOTH EASING & SPRING CONFIGURATIONS
// ============================================

// Ultra-smooth spring configurations (60fps optimized)
const SPRING_SMOOTH = { stiffness: 100, damping: 15, mass: 1 };
const SPRING_BOUNCY = { stiffness: 300, damping: 20, mass: 0.8 };
const SPRING_GENTLE = { stiffness: 80, damping: 20, mass: 1.2 };
const SPRING_SNAPPY = { stiffness: 400, damping: 25, mass: 0.5 };

// Smooth bezier curves for 60fps animations
const EASE_SMOOTH = [0.25, 0.1, 0.25, 1.0] as const;        // Smooth ease
const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;           // Exponential out
const EASE_OUT_BACK = [0.34, 1.56, 0.64, 1] as const;       // Overshoot
const EASE_OUT_QUART = [0.25, 1, 0.5, 1] as const;          // Quartic out
const EASE_IN_OUT_SMOOTH = [0.4, 0, 0.2, 1] as const;       // Material Design

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Check if reduced motion is preferred
 */
export const prefersReducedMotion = (): boolean => {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
};

/**
 * Request high-priority animation frame for smoother animations
 */
const smoothRAF = (callback: () => void): void => {
  requestAnimationFrame(() => {
    requestAnimationFrame(callback);
  });
};

/**
 * Debounce function for scroll events
 */
const debounce = (fn: Function, ms: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: any[]) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn.apply(null, args), ms);
  };
};

// ============================================
// PAGE LOAD ANIMATIONS (Ultra-smooth)
// ============================================

/**
 * Animate hero section on page load with spring physics
 */
export function animateHero(): void {
  if (prefersReducedMotion()) return;

  const hero = document.querySelector(".hero");
  const heroTitle = document.querySelector(".hero-title");
  const heroDesc = document.querySelector(".hero-desc");
  const heroCta = document.querySelector(".hero-cta");

  if (hero) {
    animate(
      hero,
      { opacity: [0, 1], scale: [0.95, 1] },
      { duration: 0.8, easing: EASE_OUT_EXPO }
    );
  }

  if (heroTitle) {
    animate(
      heroTitle,
      { opacity: [0, 1], y: [40, 0] },
      { duration: 1, delay: 0.15, easing: spring(SPRING_SMOOTH) }
    );
  }

  if (heroDesc) {
    animate(
      heroDesc,
      { opacity: [0, 1], y: [30, 0] },
      { duration: 0.9, delay: 0.3, easing: spring(SPRING_GENTLE) }
    );
  }

  if (heroCta) {
    animate(
      heroCta,
      { opacity: [0, 1], y: [25, 0], scale: [0.85, 1] },
      { duration: 0.8, delay: 0.5, easing: spring(SPRING_BOUNCY) }
    );
  }
}

/**
 * Animate section titles with smooth slide
 */
export function animateSectionTitles(): void {
  if (prefersReducedMotion()) return;

  const titles = document.querySelectorAll(".section-title");
  
  titles.forEach((title) => {
    inView(title, () => {
      animate(
        title,
        { opacity: [0, 1], x: [-30, 0] },
        { duration: 0.7, easing: spring(SPRING_SMOOTH) }
      );
    }, { margin: "-80px" });
  });
}

// ============================================
// CATEGORY CARDS ANIMATIONS (Spring physics)
// ============================================

/**
 * Animate category cards with smooth stagger effect
 */
export function animateCategoryCards(): void {
  if (prefersReducedMotion()) return;

  const cards = document.querySelectorAll(".category-card");
  
  if (cards.length > 0) {
    inView(".categories-grid", () => {
      animate(
        cards,
        { opacity: [0, 1], y: [50, 0], scale: [0.92, 1] },
        { 
          duration: 0.7, 
          delay: stagger(0.06, { start: 0.1 }),
          easing: spring(SPRING_SMOOTH)
        }
      );
    }, { margin: "-100px" });
  }

  // Smooth hover animations with spring
  cards.forEach((card) => {
    let isHovering = false;

    card.addEventListener("mouseenter", () => {
      isHovering = true;
      const icon = card.querySelector(".category-icon");
      const arrow = card.querySelector(".arrow");
      
      animate(card, { y: -6, scale: 1.02 }, { duration: 0.4, easing: spring(SPRING_SNAPPY) });
      
      if (icon) {
        animate(icon, { scale: 1.25, rotate: 8 }, { duration: 0.5, easing: spring(SPRING_BOUNCY) });
      }
      if (arrow) {
        animate(arrow, { x: 6, opacity: 1 }, { duration: 0.4, easing: spring(SPRING_SNAPPY) });
      }
    });

    card.addEventListener("mouseleave", () => {
      isHovering = false;
      const icon = card.querySelector(".category-icon");
      const arrow = card.querySelector(".arrow");
      
      animate(card, { y: 0, scale: 1 }, { duration: 0.5, easing: spring(SPRING_GENTLE) });
      
      if (icon) {
        animate(icon, { scale: 1, rotate: 0 }, { duration: 0.5, easing: spring(SPRING_GENTLE) });
      }
      if (arrow) {
        animate(arrow, { x: 0 }, { duration: 0.4, easing: spring(SPRING_GENTLE) });
      }
    });
  });
}

// ============================================
// PRODUCT CARDS ANIMATIONS (60fps optimized)
// ============================================

/**
 * Animate product cards on scroll into view
 */
export function animateProductCards(): void {
  if (prefersReducedMotion()) return;

  const cards = document.querySelectorAll(".product-card");
  
  if (cards.length > 0) {
    inView(".product-grid", () => {
      animate(
        cards,
        { 
          opacity: [0, 1], 
          y: [70, 0],
          scale: [0.88, 1],
          rotate: [-2, 0]
        },
        { 
          duration: 0.8, 
          delay: stagger(0.08, { start: 0.12 }),
          easing: spring(SPRING_SMOOTH)
        }
      );
    }, { margin: "-60px" });
  }

  // Ultra-smooth hover animations
  cards.forEach((card) => {
    const badge = card.querySelector(".brand-badge");
    const buyLink = card.querySelector(".buy-link");
    const arrowIcon = card.querySelector(".arrow-icon");

    card.addEventListener("mouseenter", () => {
      animate(card, { y: -10, scale: 1.03 }, { duration: 0.4, easing: spring(SPRING_SNAPPY) });
      
      if (badge) {
        animate(badge, { scale: 1.08, y: -2 }, { duration: 0.35, easing: spring(SPRING_BOUNCY) });
      }
      if (buyLink) {
        animate(buyLink, { scale: 1.04, x: 2 }, { duration: 0.3, easing: EASE_OUT_EXPO });
      }
      if (arrowIcon) {
        animate(arrowIcon, { x: 5, scale: 1.1 }, { duration: 0.3, easing: spring(SPRING_SNAPPY) });
      }
    });

    card.addEventListener("mouseleave", () => {
      animate(card, { y: 0, scale: 1 }, { duration: 0.5, easing: spring(SPRING_GENTLE) });
      
      if (badge) {
        animate(badge, { scale: 1, y: 0 }, { duration: 0.4, easing: spring(SPRING_GENTLE) });
      }
      if (buyLink) {
        animate(buyLink, { scale: 1, x: 0 }, { duration: 0.3, easing: EASE_SMOOTH });
      }
      if (arrowIcon) {
        animate(arrowIcon, { x: 0, scale: 1 }, { duration: 0.3, easing: spring(SPRING_GENTLE) });
      }
    });
  });
}

// ============================================
// FEATURED SECTION ANIMATIONS (Enhanced)
// ============================================

/**
 * Animate featured products section with smooth reveals
 */
export function animateFeaturedSection(): void {
  if (prefersReducedMotion()) return;

  const featured = document.querySelector(".featured-card");
  const badge = document.querySelector(".featured-badge");
  const title = document.querySelector(".featured-title");
  const desc = document.querySelector(".featured-desc");
  const link = document.querySelector(".featured-link");

  if (featured) {
    inView(featured, () => {
      animate(
        featured,
        { opacity: [0, 1], y: [60, 0], scale: [0.92, 1] },
        { duration: 0.8, easing: spring(SPRING_SMOOTH) }
      );

      if (badge) {
        animate(
          badge,
          { opacity: [0, 1], scale: [0.6, 1], rotate: [-8, 0] },
          { duration: 0.6, delay: 0.2, easing: spring(SPRING_BOUNCY) }
        );
      }

      if (title) {
        animate(
          title,
          { opacity: [0, 1], x: [-25, 0] },
          { duration: 0.6, delay: 0.3, easing: spring(SPRING_SMOOTH) }
        );
      }

      if (desc) {
        animate(
          desc,
          { opacity: [0, 1], x: [-20, 0] },
          { duration: 0.55, delay: 0.4, easing: spring(SPRING_GENTLE) }
        );
      }

      if (link) {
        animate(
          link,
          { opacity: [0, 1], x: [-15, 0] },
          { duration: 0.5, delay: 0.5, easing: spring(SPRING_GENTLE) }
        );
      }
    }, { margin: "-100px" });
  }

  // Smooth hover for featured link
  if (link) {
    link.addEventListener("mouseenter", () => {
      animate(link, { x: 10 }, { duration: 0.35, easing: spring(SPRING_SNAPPY) });
    });
    link.addEventListener("mouseleave", () => {
      animate(link, { x: 0 }, { duration: 0.4, easing: spring(SPRING_GENTLE) });
    });
  }
}

// ============================================
// CATEGORY HEADER ANIMATIONS (Spring physics)
// ============================================

/**
 * Animate category page header with spring physics
 */
export function animateCategoryHeader(): void {
  if (prefersReducedMotion()) return;

  const header = document.querySelector(".category-header");
  const iconWrapper = document.querySelector(".icon-wrapper");
  const title = document.querySelector(".category-title");
  const desc = document.querySelector(".category-desc");

  if (header) {
    animate(
      header,
      { opacity: [0, 1], y: [-20, 0] },
      { duration: 0.7, easing: spring(SPRING_SMOOTH) }
    );
  }

  if (iconWrapper) {
    animate(
      iconWrapper,
      { opacity: [0, 1], scale: [0.4, 1], rotate: [-15, 0] },
      { duration: 0.8, delay: 0.1, easing: spring(SPRING_BOUNCY) }
    );

    // Continuous subtle float animation (ultra smooth)
    const icon = iconWrapper.querySelector(".category-icon");
    if (icon) {
      animate(
        icon,
        { y: [0, -4, 0] },
        { duration: 2.5, repeat: Infinity, easing: EASE_IN_OUT_SMOOTH }
      );
    }
  }

  if (title) {
    animate(
      title,
      { opacity: [0, 1], y: [25, 0] },
      { duration: 0.65, delay: 0.2, easing: spring(SPRING_SMOOTH) }
    );
  }

  if (desc) {
    animate(
      desc,
      { opacity: [0, 1], y: [20, 0] },
      { duration: 0.6, delay: 0.35, easing: spring(SPRING_GENTLE) }
    );
  }
}

// ============================================
// NAVBAR ANIMATIONS (Silky smooth)
// ============================================

/**
 * Animate navbar on load with spring physics
 */
export function animateNavbar(): void {
  if (prefersReducedMotion()) return;

  const navbar = document.querySelector(".navbar");
  const brand = document.querySelector(".navbar-brand");
  const navLinks = document.querySelectorAll(".nav-link");
  const cta = document.querySelector(".nav-cta");

  if (navbar) {
    animate(
      navbar,
      { opacity: [0, 1], y: [-25, 0] },
      { duration: 0.7, easing: spring(SPRING_SMOOTH) }
    );
  }

  if (brand) {
    animate(
      brand,
      { opacity: [0, 1], x: [-25, 0] },
      { duration: 0.6, delay: 0.1, easing: spring(SPRING_SMOOTH) }
    );

    // Brand dot pulse (silky smooth)
    const dot = brand.querySelector(".brand-dot");
    if (dot) {
      animate(
        dot,
        { scale: [1, 1.25, 1], opacity: [1, 0.8, 1] },
        { duration: 2.5, repeat: Infinity, easing: EASE_IN_OUT_SMOOTH }
      );
    }
  }

  if (navLinks.length > 0) {
    animate(
      navLinks,
      { opacity: [0, 1], y: [-12, 0] },
      { duration: 0.5, delay: stagger(0.06, { start: 0.2 }), easing: spring(SPRING_GENTLE) }
    );
  }

  if (cta) {
    animate(
      cta,
      { opacity: [0, 1], scale: [0.85, 1] },
      { duration: 0.55, delay: 0.4, easing: spring(SPRING_BOUNCY) }
    );
  }
}

// ============================================
// FOOTER ANIMATIONS (Smooth reveal)
// ============================================

/**
 * Animate footer on scroll into view
 */
export function animateFooter(): void {
  if (prefersReducedMotion()) return;

  const footer = document.querySelector(".footer");
  const footerBrand = document.querySelector(".footer-brand");
  const linkGroups = document.querySelectorAll(".link-group");

  if (footer) {
    inView(footer, () => {
      animate(
        footer,
        { opacity: [0, 1], y: [30, 0] },
        { duration: 0.7, easing: spring(SPRING_GENTLE) }
      );

      if (footerBrand) {
        animate(
          footerBrand,
          { opacity: [0, 1], x: [-35, 0] },
          { duration: 0.65, delay: 0.1, easing: spring(SPRING_SMOOTH) }
        );
      }

      if (linkGroups.length > 0) {
        animate(
          linkGroups,
          { opacity: [0, 1], y: [25, 0] },
          { duration: 0.55, delay: stagger(0.08, { start: 0.2 }), easing: spring(SPRING_GENTLE) }
        );
      }
    }, { margin: "-80px" });
  }
}

// ============================================
// THEME TOGGLE ANIMATIONS (Enhanced)
// ============================================

/**
 * Animate theme toggle switch with spring physics
 * Note: Thumb position is handled by CSS transitions to avoid conflicts
 */
export function animateThemeToggle(): void {
  if (prefersReducedMotion()) return;

  const toggles = document.querySelectorAll(".theme-switch");

  toggles.forEach((toggle) => {
    toggle.addEventListener("click", () => {
      const track = toggle.querySelector(".switch-track");
      const stars = toggle.querySelectorAll(".star");
      const clouds = toggle.querySelectorAll(".cloud");
      const isDark = document.documentElement.getAttribute("data-theme") === "dark";

      // Animate track with subtle pulse
      if (track) {
        animate(
          track,
          { scale: [1, 0.97, 1.02, 1] },
          { duration: 0.4, easing: spring(SPRING_SNAPPY) }
        );
      }

      // Stars appear animation with stagger (when switching TO dark)
      if (!isDark && stars.length > 0) {
        // Small delay to let the theme change first
        setTimeout(() => {
          animate(
            stars,
            { opacity: [0, 0.5, 1], scale: [0.3, 1.2, 1] },
            { duration: 0.5, delay: stagger(0.03), easing: spring(SPRING_BOUNCY) }
          );
        }, 100);
      }

      // Clouds appear animation with smooth float (when switching TO light)
      if (isDark && clouds.length > 0) {
        setTimeout(() => {
          animate(
            clouds,
            { opacity: [0, 1], y: [-6, 0], scale: [0.85, 1] },
            { duration: 0.45, delay: stagger(0.06), easing: spring(SPRING_GENTLE) }
          );
        }, 100);
      }
    });
  });
}

// ============================================
// SCROLL ANIMATIONS (Parallax 60fps)
// ============================================

/**
 * Smooth parallax effect on scroll
 */
export function initScrollAnimations(): void {
  if (prefersReducedMotion()) return;

  const hero = document.querySelector(".hero");
  
  if (hero) {
    scroll(
      animate(hero, { 
        opacity: [1, 0.7],
        scale: [1, 0.96],
        y: [0, 30]
      }),
      { target: hero, offset: ["start start", "end start"] }
    );
  }

  // Smooth scroll reveal for sections
  const sections = document.querySelectorAll("section");
  sections.forEach((section) => {
    inView(section, () => {
      animate(
        section,
        { opacity: [0.7, 1] },
        { duration: 0.5, easing: EASE_SMOOTH }
      );
    }, { margin: "-150px" });
  });
}

// ============================================
// BUTTON/LINK HOVER EFFECTS (60fps)
// ============================================

/**
 * Add smooth hover effect to buttons with spring physics
 */
export function initButtonEffects(): void {
  if (prefersReducedMotion()) return;

  const buttons = document.querySelectorAll(".hero-cta, .nav-cta, .mobile-cta");

  buttons.forEach((btn) => {
    btn.addEventListener("mouseenter", () => {
      animate(btn, { scale: 1.06, y: -2 }, { duration: 0.35, easing: spring(SPRING_SNAPPY) });
    });

    btn.addEventListener("mouseleave", () => {
      animate(btn, { scale: 1, y: 0 }, { duration: 0.4, easing: spring(SPRING_GENTLE) });
    });

    btn.addEventListener("mousedown", () => {
      animate(btn, { scale: 0.94 }, { duration: 0.15, easing: EASE_OUT_EXPO });
    });

    btn.addEventListener("mouseup", () => {
      animate(btn, { scale: 1.06 }, { duration: 0.2, easing: spring(SPRING_BOUNCY) });
    });
  });

  // Add smooth hover to all links
  const links = document.querySelectorAll("a:not(.nav-link):not(.hero-cta):not(.nav-cta)");
  links.forEach((link) => {
    link.addEventListener("mouseenter", () => {
      animate(link, { scale: 1.02 }, { duration: 0.25, easing: spring(SPRING_SNAPPY) });
    });
    link.addEventListener("mouseleave", () => {
      animate(link, { scale: 1 }, { duration: 0.3, easing: spring(SPRING_GENTLE) });
    });
  });
}

// ============================================
// FLOATING ELEMENTS ANIMATIONS
// ============================================

/**
 * Add smooth floating animations to decorative elements
 */
export function initFloatingElements(): void {
  if (prefersReducedMotion()) return;

  // Float animation for decorative elements
  const floatingElements = document.querySelectorAll(".floating, .float-element");
  
  floatingElements.forEach((el, index) => {
    const delay = index * 0.2;
    animate(
      el,
      { y: [0, -8, 0], rotate: [-1, 1, -1] },
      { duration: 3 + index * 0.5, repeat: Infinity, delay, easing: EASE_IN_OUT_SMOOTH }
    );
  });

  // Pulse animation for glowing elements
  const glowingElements = document.querySelectorAll(".glow, .pulse-element");
  
  glowingElements.forEach((el, index) => {
    animate(
      el,
      { opacity: [1, 0.7, 1], scale: [1, 1.02, 1] },
      { duration: 2.5, repeat: Infinity, delay: index * 0.3, easing: EASE_IN_OUT_SMOOTH }
    );
  });
}

// ============================================
// STAGGER REVEAL ANIMATIONS
// ============================================

/**
 * Reveal elements with smooth stagger
 */
export function initStaggerReveal(): void {
  if (prefersReducedMotion()) return;

  const staggerContainers = document.querySelectorAll("[data-stagger]");
  
  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll(":scope > *");
    
    inView(container, () => {
      animate(
        children,
        { opacity: [0, 1], y: [30, 0] },
        { duration: 0.6, delay: stagger(0.08), easing: spring(SPRING_SMOOTH) }
      );
    }, { margin: "-100px" });
  });
}

// ============================================
// INITIALIZATION
// ============================================

/**
 * Initialize all animations
 */
export function initAllAnimations(): void {
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runAnimations);
  } else {
    runAnimations();
  }
}

function runAnimations(): void {
  // Double RAF for smoother initial render (60fps optimized)
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      // Core page animations
      animateNavbar();
      animateHero();
      animateSectionTitles();
      animateCategoryCards();
      animateProductCards();
      animateFeaturedSection();
      animateCategoryHeader();
      animateFooter();
      
      // Interactive effects
      animateThemeToggle();
      initButtonEffects();
      initScrollAnimations();
      initFloatingElements();
      initStaggerReveal();
    });
  });
}

// Auto-initialize
initAllAnimations();