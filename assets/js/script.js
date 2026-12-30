/**
 * GrowForge Advisory - Production JavaScript
 * Handles sticky navigation, mobile menu, accordion, modal feedback,
 * form validation, back-to-top, and interactive tools.
 */

document.addEventListener("DOMContentLoaded", () => {
  initStickyNav();
  initMobileNav();
  initFaqAccordion();
  initFaqFilter();
  initFormValidation();
  initBackToTop();
  initInteractiveCalculator();
  initNewsletterForms();
  initActiveNavLink();
  initScrollReveal();
  initPricingSwitcher();
});

/* 1. Sticky Navigation */
function initStickyNav() {
  const navbar = document.querySelector(".navbar");
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 40) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  };

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();
}

/* 2. Mobile Navigation Drawer */
function initMobileNav() {
  const openBtn = document.querySelector(".mobile-menu-btn");
  const closeBtn = document.querySelector(".mobile-nav-close");
  const drawer = document.querySelector(".mobile-nav-drawer");
  const backdrop = document.querySelector(".mobile-nav-backdrop");

  if (!openBtn || !drawer || !backdrop) return;

  const openDrawer = () => {
    drawer.classList.add("active");
    backdrop.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeDrawer = () => {
    drawer.classList.remove("active");
    backdrop.classList.remove("active");
    document.body.style.overflow = "";
  };

  openBtn.addEventListener("click", openDrawer);
  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  // Close when pressing Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("active")) {
      closeDrawer();
    }
  });

  // Mobile submenu accordion
  const submenuToggles = document.querySelectorAll(".mobile-submenu-toggle");
  submenuToggles.forEach((toggle) => {
    toggle.addEventListener("click", (e) => {
      e.preventDefault();
      const parent = toggle.closest(".mobile-nav-item");
      const submenu = parent ? parent.querySelector(".mobile-submenu") : null;
      if (submenu) {
        submenu.classList.toggle("open");
        const icon = toggle.querySelector(".caret");
        if (icon) {
          icon.style.transform = submenu.classList.contains("open") ? "rotate(180deg)" : "rotate(0deg)";
        }
      }
    });
  });
}

/* 3. FAQ Accordion */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const questionBtn = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (!questionBtn || !answer) return;

    questionBtn.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all other sibling items in the same container
      const parentContainer = item.closest(".faq-accordion");
      if (parentContainer) {
        parentContainer.querySelectorAll(".faq-item.active").forEach((openItem) => {
          if (openItem !== item) {
            openItem.classList.remove("active");
            const openAns = openItem.querySelector(".faq-answer");
            if (openAns) openAns.style.maxHeight = null;
          }
        });
      }

      if (isActive) {
        item.classList.remove("active");
        answer.style.maxHeight = null;
      } else {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });
}

/* 4. FAQ Category Filtering & Search */
function initFaqFilter() {
  const filterButtons = document.querySelectorAll(".faq-filter-btn");
  const searchInput = document.getElementById("faqSearchInput");
  const faqItems = document.querySelectorAll(".faq-item");

  if (!filterButtons.length && !searchInput) return;

  const runFilter = () => {
    const activeCategory = document.querySelector(".faq-filter-btn.active")?.getAttribute("data-category") || "all";
    const searchTerm = (searchInput?.value || "").toLowerCase().trim();

    faqItems.forEach((item) => {
      const itemCategory = item.getAttribute("data-category");
      const questionText = item.querySelector(".faq-question")?.innerText.toLowerCase() || "";
      const answerText = item.querySelector(".faq-answer-inner")?.innerText.toLowerCase() || "";

      const matchesCategory = activeCategory === "all" || itemCategory === activeCategory;
      const matchesSearch = !searchTerm || questionText.includes(searchTerm) || answerText.includes(searchTerm);

      if (matchesCategory && matchesSearch) {
        item.style.display = "";
      } else {
        item.style.display = "none";
      }
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      runFilter();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", runFilter);
  }
}

/* 5. Form Validation & Feedback Modal */
function initFormValidation() {
  const forms = document.querySelectorAll("form[data-validate=\"true\"]");

  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      let isValid = true;

      // Required text inputs
      const requiredInputs = form.querySelectorAll("[required]");
      requiredInputs.forEach((input) => {
        const val = input.value.trim();
        const feedback = input.parentElement.querySelector(".form-feedback");

        if (!val) {
          input.classList.add("is-invalid");
          if (feedback) feedback.textContent = "This field is required.";
          isValid = false;
        } else {
          // Specific input validations
          if (input.type === "email") {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(val)) {
              input.classList.add("is-invalid");
              if (feedback) feedback.textContent = "Please enter a valid email address.";
              isValid = false;
            } else {
              input.classList.remove("is-invalid");
            }
          } else if (input.type === "tel" || input.name === "phone") {
            const cleanPhone = val.replace(/[^0-9]/g, "");
            if (cleanPhone.length < 10) {
              input.classList.add("is-invalid");
              if (feedback) feedback.textContent = "Please enter a valid 10-digit mobile number.";
              isValid = false;
            } else {
              input.classList.remove("is-invalid");
            }
          } else {
            input.classList.remove("is-invalid");
          }
        }
      });

      if (isValid) {
        // Collect sender name if present
        const nameInput = form.querySelector('input[name="name"], input[name="fullName"]');
        const clientName = nameInput ? nameInput.value.trim() : "Valued Client";

        // Show Success Modal
        if (form.id !== "contactInquiryForm") { showSuccessModal(clientName); form.reset(); return; } const data = { fullName: form.querySelector('[name="fullName"]')?.value.trim() || clientName, company: form.querySelector('[name="company"]')?.value.trim() || "", phone: form.querySelector('[name="phone"]')?.value.trim() || "", email: form.querySelector('[name="email"]')?.value.trim() || "", service: form.querySelector('[name="service"]')?.value || "", message: form.querySelector('[name="message"]')?.value.trim() || "", website: form.querySelector('[name="website"]')?.value || "" }; fetch("https://script.google.com/macros/s/AKfycbyDTbFYzwgG2RKkZaH8Sgu_bfD1BcAH-R1ePoFQdfBTAijhNhh4HPlzI9lA9WGfbYtC8Q/exec", { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) }).then(() => { showSuccessModal(clientName); form.reset(); }).catch(() => { alert("Sorry, your enquiry could not be sent. Please WhatsApp us instead."); });
      }
    });

    // Realtime removal of invalid class on typing
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("input", () => {
        if (field.classList.contains("is-invalid")) {
          field.classList.remove("is-invalid");
        }
      });
    });
  });
}

/* Modal Helper */
function showSuccessModal(clientName) {
  let modal = document.getElementById("formSuccessModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "formSuccessModal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal-dialog">
        <div class="modal-icon-success">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
        </div>
        <h3 id="modalGreeting">Consultation Request Received!</h3>
        <p>Thank you, <strong id="modalClientName"></strong>. Your inquiry has been registered in our portal. A Senior GeM &amp; Tender Advisory Specialist will review your credentials and contact you within <strong>2 business hours</strong>.</p>
        <button type="button" class="btn btn-primary" id="modalCloseBtn">Done / Return</button>
      </div>
    `;
    document.body.appendChild(modal);

    const closeBtn = modal.querySelector("#modalCloseBtn");
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
    });
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
      }
    });
  }

  const nameSpan = modal.querySelector("#modalClientName");
  if (nameSpan) nameSpan.textContent = clientName || "Valued Enterprise";

  modal.classList.add("active");
}

/* 6. Back-to-Top Button */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.add("visible");
    } else {
      btn.classList.remove("visible");
    }
  }, { passive: true });

  btn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
}

/* 7. Interactive GeM Advisory Package Estimator */
function initInteractiveCalculator() {
  const calcForm = document.getElementById("gemEstimatorForm");
  if (!calcForm) return;

  const turnoverSelect = document.getElementById("calcTurnover");
  const businessTypeSelect = document.getElementById("calcType");
  const tenderVolumeSelect = document.getElementById("calcTenderVolume");

  const planNameElem = document.getElementById("calcResultPlan");
  const planDescElem = document.getElementById("calcResultDesc");
  const planFeeElem = document.getElementById("calcResultFee");

  const updateRecommendation = () => {
    const turnover = turnoverSelect ? turnoverSelect.value : "starter";
    const bType = businessTypeSelect ? businessTypeSelect.value : "trader";
    const tenderVol = tenderVolumeSelect ? tenderVolumeSelect.value : "low";

    let plan = "Starter GeM Onboarding";
    let desc = "Ideal for MSMEs stepping into public procurement. Includes verified profile forgep, primary bank & DSC integration, and initial 25 catalog listings.";
    let fee = "₹7,499 (One-Time)";

    if (bType === "oem") {
      plan = "OEM Brand & Assessment Suite";
      desc = "Recommended for manufacturers requiring OEM panel creation, QCI desktop assessment prep, reseller code management, and golden parameter catalogs.";
      fee = "₹24,999 (End-to-End)";
    } else if (tenderVol === "high" || turnover === "high") {
      plan = "Tender Pro Enterprise Retainer";
      desc = "Comprehensive bid management: daily Ministry tender tracking, technical BOQ evaluation, EMD exemptions, reverse auction support, and dedicated desk.";
      fee = "₹18,500 / Month";
    } else if (turnover === "mid" || tenderVol === "mid") {
      plan = "Growth Account Management Retainer";
      desc = "Monthly account health, caution money monitoring, catalog updates, invoice/CRAC reconciliation, and up to 4 monthly custom bid participations.";
      fee = "₹9,999 / Month";
    }

    if (planNameElem) planNameElem.textContent = plan;
    if (planDescElem) planDescElem.textContent = desc;
    if (planFeeElem) planFeeElem.textContent = fee;
  };

  [turnoverSelect, businessTypeSelect, tenderVolumeSelect].forEach((el) => {
    if (el) el.addEventListener("change", updateRecommendation);
  });

  updateRecommendation();
}

/* 8. Newsletter Subscription Forms */
function initNewsletterForms() {
  const forms = document.querySelectorAll(".footer-form");
  forms.forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input[type=\"email\"]");
      if (input && input.value.trim()) {
        showSuccessModal("Subscriber");
        form.reset();
      }
    });
  });
}

/* 9. Active Nav Link Highlighting */
function initActiveNavLink() {
  const currentPath = window.location.pathname.split("/").pop() || "index.html";
  const navLinks = document.querySelectorAll(".nav-link, .dropdown-link, .mobile-nav-link, .mobile-sublink");

  navLinks.forEach((link) => {
    const href = link.getAttribute("href");
    if (href === currentPath) {
      link.classList.add("active");

      // If inside a dropdown, highlight parent
      const parentDropdown = link.closest(".nav-item");
      if (parentDropdown) {
        const parentLink = parentDropdown.querySelector(".nav-link");
        if (parentLink) parentLink.classList.add("active");
      }
    }
  });
}


/* 10. Scroll Reveal Animation */
function initScrollReveal() {
  const elementsToReveal = document.querySelectorAll(".service-card, .process-step, .testimonial-card, .pricing-card, .doc-card, .why-feature-item");
  elementsToReveal.forEach((el) => {
    el.classList.add("reveal");
  });

  if (!("IntersectionObserver" in window)) {
    elementsToReveal.forEach((el) => el.classList.add("revealed"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("revealed");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  elementsToReveal.forEach((el) => observer.observe(el));
}

/* 11. Pricing Billing Cycle Switcher */
function initPricingSwitcher() {
  const switchBtn = document.getElementById("pricingCycleSwitch");
  if (!switchBtn) return;

  const monthlyLabel = document.getElementById("pricingLabelMonthly");
  const annualLabel = document.getElementById("pricingLabelAnnual");

  const starterPrice = document.getElementById("priceStarter");
  const proPrice = document.getElementById("pricePro");
  const growthPrice = document.getElementById("priceGrowth");

  const starterPeriod = document.getElementById("periodStarter");
  const proPeriod = document.getElementById("periodPro");
  const growthPeriod = document.getElementById("periodGrowth");

  let isAnnual = false;

  const updatePricing = () => {
    if (isAnnual) {
      switchBtn.classList.add("active");
      annualLabel?.classList.add("active");
      monthlyLabel?.classList.remove("active");

      if (starterPrice) starterPrice.textContent = "₹6,499";
      if (starterPeriod) starterPeriod.textContent = "+ GST • Annual One-Time (Save ₹1,000)";

      if (proPrice) proPrice.textContent = "₹11,999";
      if (proPeriod) proPeriod.textContent = "+ GST • Billed Annually (Save 20%)";

      if (growthPrice) growthPrice.textContent = "₹15,999";
      if (growthPeriod) growthPeriod.textContent = "+ GST / month • Annual Retainer (Save 20%)";
    } else {
      switchBtn.classList.remove("active");
      monthlyLabel?.classList.add("active");
      annualLabel?.classList.remove("active");

      if (starterPrice) starterPrice.textContent = "₹7,499";
      if (starterPeriod) starterPeriod.textContent = "+ GST • One-Time Engagement";

      if (proPrice) proPrice.textContent = "₹14,999";
      if (proPeriod) proPeriod.textContent = "+ GST • Quarterly Retainer";

      if (growthPrice) growthPrice.textContent = "₹19,999";
      if (growthPeriod) growthPeriod.textContent = "+ GST • Per Month (Min. 3 Months)";
    }
  };

  switchBtn.addEventListener("click", () => {
    isAnnual = !isAnnual;
    updatePricing();
  });

  if (monthlyLabel) monthlyLabel.addEventListener("click", () => { isAnnual = false; updatePricing(); });
  if (annualLabel) annualLabel.addEventListener("click", () => { isAnnual = true; updatePricing(); });
}
