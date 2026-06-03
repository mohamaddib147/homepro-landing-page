```markdown
# 🏠 HomePro - Premium Home Services Landing Page

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Bootstrap 5](https://img.shields.io/badge/Bootstrap_5-7952B3?style=for-the-badge&logo=bootstrap&logoColor=white)
![Responsive](https://img.shields.io/badge/Responsive-Mobile_First-success?style=for-the-badge)

> **🔗 [View Live Demo Here](#)** *(Note: Replace `#` with your live GitHub Pages or Vercel link)*

HomePro is a production-grade, fully responsive landing page developed for a home repair and improvement service company. This project is a **pixel-perfect Figma-to-Code translation**, built using Bootstrap 5, modern CSS3 architecture, and vanilla JavaScript. It strictly adheres to modern web development standards, WCAG accessibility guidelines, and mobile-first methodologies.

---

## ✨ Technical Highlights

- **Pixel-Perfect Execution:** Exact replication of Figma design constraints, typography scaling, and spacing variables.
- **Advanced CSS Shapes:** Implemented complex `clip-path` polygons for chamfered section borders and dynamic image masks.
- **3D Layering Effects:** Utilized `position: absolute` and `z-index` layering to create overlapping, pop-out 3D image effects in the "How it Works" section.
- **Custom CSS Architecture:** Centralized CSS Variables (`:root`) for a highly maintainable, easily themeable Design System.
- **Zero-Dependency Vanilla JS:** All custom interactions (smooth scrolling, active states, navbar behaviors) are handled via lightweight Vanilla JavaScript.

---

## 🎨 Design System

### Color Palette
| Color | Hex Code | Usage |
|-------|----------|-------|
| **Primary Dark** | `#161D36` | Hero, Dark Sections, Footer CTA |
| **Primary Accent** | `#00A0FF` | Buttons, Icons, Highlights |
| **Secondary Background** | `#F4F7FB` | Main Body Background |
| **Text Dark** | `#111827` | Headings |
| **Text Muted** | `#6B7280` | Paragraphs & Descriptions |

### Typography
- **Primary Font:** `'Plus Jakarta Sans', sans-serif` (Body & General Text)
- **Secondary Font:** `'Inter', sans-serif` (Hero Headings & Display Text)
- **Fluid Typography:** Utilizes CSS `clamp()` for perfectly scaling responsive headings from 320px to 1400px screens.

---

## 🏗️ Project Architecture

```text
homepro-landing-page/
│
├── index.html                    # Main HTML Document (Semantic Structure)
├── README.md                     # Project Documentation
│
└── assets/
    ├── css/
    │   └── style.css             # Modular, custom CSS (Variables, Components, Utilities)
    ├── js/
    │   └── main.js               # Vanilla JavaScript functionality
    ├── images/                   # Optimized WebP/PNG assets
    └── icons/                    # SVG Icons
```

---

## 🎯 Section Breakdown

1. **Intelligent Navigation:** Sticky Bootstrap navbar with scroll-spy, smooth scrolling, and a pulsing 24-hour service indicator.
2. **Hero Section:** 3-pane responsive layout with exact Figma measurements, gradient buttons, and SVG trust signals.
3. **About Section:** Split 2-column layout with a custom polygon-masked image and a prominent CTA box.
4. **Services Grid:** Fully responsive 8-card grid (shifts from 4-col to 1-col gracefully) with hover elevation effects.
5. **Benefits Area:** Dark UI section featuring a CSS `clip-path` chamfered container and 6 feature components.
6. **How It Works:** A visually striking 3D overlapping image layout paired with a numbered CSS timeline.
7. **Testimonials:** Bootstrap 5 Carousel integrated with Trustpilot branding and custom pagination dots.
8. **Insights / Blog:** 3-card grid featuring image zoom on hover and custom category pill-tags.
9. **FAQ Accordion:** Sticky sidebar paired with a fully customized Bootstrap accordion for FAQs.
10. **Final CTA & Footer:** Angled section break leading into a Newsletter capture, 4-column footer, and social links.

---

## 📱 Responsive Strategy (Mobile-First)

The layout is flawlessly optimized across 8 distinct breakpoints to ensure no horizontal scrolling and perfect legibility:

- **XS** (320px - 575px): Single column, touch-optimized targets, stacked grids.
- **SM / MD** (576px - 991px): 2-column shifts, adjusted padding, tablet-optimized font sizes.
- **LG / XL** (992px - 1399px): Full 3 and 4-column grids, hovering interactions enabled.
- **XXL** (1400px+): Maximum width container bounds for ultrawide monitors.

---

## 🚀 Quick Start / Installation

To run this project locally on your machine:

1. **Clone the repository:**
   ```bash
   git clone https://github.com/mohamaddib147/homepro-landing-page.git
   ```
2. **Navigate to the directory:**
   ```bash
   cd homepro-landing-page
   ```
3. **Launch the project:**
   Open `index.html` in your web browser, or use VS Code's **Live Server** extension for hot-reloading during development.

---

## 📈 Performance & Accessibility Metrics

Built with Google Lighthouse targets in mind:
- ✅ **Performance:** Lazy loading applied to off-screen images. Minimal render-blocking resources.
- ✅ **Accessibility (WCAG 2.1 AA):** ARIA labels on interactive elements, semantic HTML5 landmarks, sufficient color contrast ratios.
- ✅ **Best Practices:** No deprecated APIs, HTTPS ready, clean console.
- ✅ **SEO:** Meta descriptions, logical `H1` -> `H6` hierarchy, descriptive `alt` tags on all images.

---

## 👨‍💻 Author

**Mohamad Dib**
- **GitHub:** [@mohamaddib147](https://github.com/mohamaddib147)
- **LinkedIn:** [Mohamad Dib](https://www.linkedin.com/in/mohamad-dib-b51286271)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE). Feel free to fork, customize, and use it for your own projects!

<div align="center">
  <i>Built with ❤️ for professional web development.</i>
</div>
```