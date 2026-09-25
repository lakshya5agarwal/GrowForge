# GrowForge Advisory - Production B2B GeM & Tender Consultancy Website

GrowForge Advisory (`growforge.in`) is a production-ready, multi-page business website engineered for an Indian enterprise consultancy specializing in the Government e-Marketplace (GeM), public procurement policies (GFR Rule 149), vendor assessment, catalog engineering, and government tender bid management.

## 🚀 Live Local Execution

The entire website is self-contained with clean semantic HTML5, modern CSS custom properties, and vanilla JavaScript. There are no node/npm build steps required.

### Method 1: Direct File Preview
Simply double click or open `index.html` in any modern web browser (Chrome, Edge, Safari, Firefox).

### Method 2: Python Local HTTP Server (Recommended)
From the project directory:
```bash
python3 -m http.server 8080
```
Then navigate to:
```
http://localhost:8080
```

---

## 📁 Directory Architecture

```
/Users/lakshyaagrawal/.gemini/antigravity/scratch/growforge/
│
├── index.html                  # High-converting Homepage with procurement dashboard mockup, stats, 7 services, process & testimonials
├── gem-registration.html       # GeM Registration (Aadhaar/PAN, GSTIN, MSME, step-by-step checklist, timeline, mistake prevention)
├── gem-consultancy.html        # Comprehensive GeM Consultancy (Category analysis, buyer trends, pricing intelligence, policy compliance)
├── account-management.html     # Dedicated GeM Account Management (Profile optimization, monthly health check, order fulfillment support)
├── vendor-assessment.html      # QCI Vendor Assessment & Desktop/Video Assessment preparation, exemption criteria, eligibility
├── catalog-management.html     # Product & Service listing, OEM catalog pairing, golden parameters, category management
├── oem-authorization.html      # OEM Panel Creation, Reseller Authorization, Quadrant 1/2 compliance, Brand approvals
├── tender-participation.html   # Custom bids, BOQ bids, reverse auctions, EMD/PBG exemptions, technical & financial bid preparation
├── training.html               # Practical seller & tender masterclasses, curriculum modules, corporate training packages
├── pricing.html                # Transparent retainers & one-time plans (Starter, Growth, Tender Pro, Enterprise) + feature comparison matrix
├── about.html                  # Advisory story, founding credentials, leadership, ISO 9001 standards, MSME mission
├── contact.html                # Multi-channel contact hub, branch offices (Delhi & Bhopal), interactive inquiry form + validation
├── faq.html                    # Categorized, searchable accordion across 8 GeM procurement categories
├── blogs.html                  # 6+ deep-dive research & guide articles on GFR 149, Make in India (MII), QCI assessment, L1 bidding
├── privacy-policy.html         # Comprehensive Indian IT Act & DPDP Act compliant privacy policy
├── terms.html                  # Terms of service, consultancy scope, compliance liabilities, client obligations
├── refund-policy.html          # Clear professional refund & SLA cancellation terms
│
├── assets/
│   ├── css/
│   │   └── style.css           # Premium B2B design system, responsive grid/flexbox, typography, cards, badges, navbar/footer
│   ├── js/
│   │   └── script.js           # Sticky nav, mobile drawer, dropdowns, accordion, live search/filter, form validation & modal success
│   └── images/                 # Optimized brand SVGs and vector assets
│
└── README.md                   # Complete local forgep, page map, and deployment guide
```

---

## 🎨 Design System & Highlights

- **Palette**: Deep Indian Navy (`#0b1528`), Royal Blue (`#1e40af`), Trust Emerald (`#059669`), and Warm Amber (`#d97706`).
- **Typography**: Clean, highly readable system font stack with Google Fonts Plus Jakarta Sans.
- **Responsive Breakpoints**: 1440px desktop, 1280px, 1024px tablet, 768px portrait, 480px, and 375px mobile.
- **Zero External Dependencies**: All icons are inline semantic SVGs, ensuring 100% offline functionality.
- **Interactive Tools**:
  - Global sticky navigation with dropdowns and mobile slide-out drawer.
  - Interactive GeM Advisory Requirement Estimator.
  - Categorized FAQ accordion with real-time text search and 8 category filters.
  - Client-side validated contact & consultation forms with modal confirmation.
  - Back-to-top smooth scrolling button.

---

## ⚖️ Legal & Regulatory Compliance

Includes formal disclaimers clarifying that GrowForge Advisory Services LLP is an independent private consultancy and is not officially affiliated with or endorsed by the Government e-Marketplace (`gem.gov.in`) or any Ministry of the Government of India.
