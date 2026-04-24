/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./components/**/*.{js,jsx,ts,tsx}",
    "./pages/**/*.{js,jsx,ts,tsx}",
    "./public/**/*.html",
  ],

  theme: {
    // ─── Breakpoints ─────────────────────────────────────────────────────────
    screens: {
      xs:     "475px",
      sm:     "640px",
      tablet: "744px",  // Figma tablet frame
      md:     "768px",
      lg:     "1024px", // DashboardPreview side-by-side breakpoint
      xl:     "1280px",
      "2xl":  "1536px",
    },

    extend: {
      // ─── Color Tokens ──────────────────────────────────────────────────────
      colors: {
        // ── Neutral system ──────────────────────────────────────────────────
        // AnnouncementBar, Header mobile nav
        "Neutral-50":   "#1467e4",   // announcement bar / stat label text
        "Neutral-200":  "#363C46",   // testimonial quote text
        "Neutral-400":  "#9CA3AF",   // muted / secondary text throughout
        "Neutral-1000": "#E6E7E9",   // announcement bar border / header bottom
        "Neutral-1200": "#F1F1F2",   // mobile nav link dividers
        "Neutral-1300": "#F1F1F2",   // announcement tag background

        // ── Ink (text) scale ─────────────────────────────────────────────────
        // Header, Footer, CallToAction, FeaturesGrid
        "ink-900": "#111827",
        "ink-800": "#1F2937",
        "ink-700": "#374151",
        "ink-600": "#4B5563",
        "ink-500": "#6B7280",
        "ink-400": "#9CA3AF",

        // ── Brand / Primary purple ───────────────────────────────────────────
        // Hero CTA, CallToAction buttons, FeaturesGrid link,
        // DashboardPreview link, Header mobile login, progress bar
        "brand-primary": "#582097",  // main CTA bg       → bg-brand-primary
        "brand-hover":   "#491680",  // CTA hover          → hover:bg-brand-hover
        "brand-600":     "#5B2C82",  // legacy alias
        "brand-500":     "#6D35A8",  // lighter purple
        "brand-100":     "#F2EAFE",  // feature icon bg, progress bar track
        "brand-dark":    "#582066",  // DashboardPreview progress filled segment

        // ── Primary purple component alias ───────────────────────────────────
        // Lets text-Pri-Purple-400 / bg-Pri-Purple-400 work across components
        "Pri-Purple": {
          400: "#582097",            // Hero label, stat values, feature link
        },

        // ── Surface / Background ─────────────────────────────────────────────
        // DashboardPreview panels, Header hover states
        "surface-50":  "#FAFAFA",
        "surface-100": "#F3F4F6",    // nav hover bg, card backgrounds
        "surface-200": "#F9FAFB",    // mockup panel bg
        "panel-bg":    "#FAF9FF",    // DashboardPreview PhonePanel & SpendingPanel

        // ── Border ───────────────────────────────────────────────────────────
        // Footer, Header, CallToAction secondary button, AnnouncementBar
        "line-100": "#E5E7EB",       // footer border, login pill border
        "line-200": "#E6E7E9",       // header bottom border, announcement border

        // ── Dashboard widget specific ─────────────────────────────────────── 
        // DashboardPreview SpendingPanel
        "widget-border":  "#C598FF",  // spending card border
        "widget-text":    "#121417",  // spending card primary text
        "progress-empty": "#EFE4F2",  // progress bar empty segment

        // ── Misc ─────────────────────────────────────────────────────────────
        "page-bg":    "#F5F6FA",
        "bg-light":   "#F4F4F4",
        "yellow-1":   "#FFD02F",      // star ratings / miro logo accent
        "green-wise": "#9FE870",      // WISE brand green
        "green-1":    "#00B69B",
      },

      // ─── Font Family ───────────────────────────────────────────────────────
      //   font-sans    → default for all Tailwind text utilities
      //   font-inter   → body copy, meta text, table text
      //   font-manrope → headings, stats, testimonial quotes
      fontFamily: {
        sans:    ["Inter", "sans-serif"],
        inter:   ["Inter", "sans-serif"],
        roboto:  ["Roboto", "sans-serif"],
        manrope: ["Manrope", "sans-serif"],
      },

      // ─── Font Size ─────────────────────────────────────────────────────────
      // All values in px; lineHeight is absolute px (size × ~1.5, rounded).
      // Sources: Hero, Footer, FeaturesGrid, Statistics, Testimonial,
      //          Header, AnnouncementBar, CallToAction, DashboardPreview
      fontSize: {
        // ── Base scale ──
        "9px":  ["9px",  { lineHeight: "13px" }],  // DashboardPreview meta text
        "10px": ["10px", { lineHeight: "15px" }],  // Footer copyright, Statistics desc
        "11px": ["11px", { lineHeight: "17px" }],  // AnnouncementBar tag, Footer body, Testimonial role
        xs:     ["12px", { lineHeight: "18px" }],  // Tailwind alias; Brands logo (md), Footer headers (md)
        "12px": ["12px", { lineHeight: "18px" }],  // Header login mobile, AnnouncementBar body text
        "13px": ["13px", { lineHeight: "20px" }],  // Header desktop nav links, Testimonial attribution
        sm:     ["14px", { lineHeight: "22px" }],  // Tailwind alias; FeaturesGrid card desc, Brands logo (lg)
        "14px": ["14px", { lineHeight: "21px" }],  // Hero fine print, FeaturesGrid desc, CallToAction mobile login btn
        "15px": ["15px", { lineHeight: "23px" }],  // Header mobile nav links
        base:   ["16px", { lineHeight: "24px" }],  // CTA buttons, FeaturesGrid feature titles (mobile)
        lg:     ["18px", { lineHeight: "28px" }],  // Hero description paragraph
        xl:     ["20px", { lineHeight: "30px" }],  // Testimonial quote (mobile)
        "2xl":  ["24px", { lineHeight: "32px" }],
        "3xl":  ["30px", { lineHeight: "40px" }],

        // ── Heading scale (section headings) ──
        // Used by: FeaturesGrid, DashboardPreview, CallToAction, Testimonial
        "heading-mobile":  ["28px", { lineHeight: "32px" }],  // base (mobile)
        "heading-tablet":  ["38px", { lineHeight: "44px" }],  // md breakpoint
        "heading-desktop": ["44px", { lineHeight: "52px" }],  // xl breakpoint (FeaturesGrid)
        "heading-cta-xl":  ["48px", { lineHeight: "56px" }],  // CallToAction xl

        // ── Hero headings ──
        "hero-mobile":  ["40px", { lineHeight: "48px" }],  // Hero h1 mobile
        "hero-desktop": ["62px", { lineHeight: "70px" }],  // Hero h1 sm+

        // ── Statistics values ──
        "stat-value":    ["40px", { lineHeight: "48px" }],  // Statistics (mobile)
        "stat-value-md": ["42px", { lineHeight: "56px" }],  // Statistics (md)

        // ── Testimonial quote sizes ──
        "quote-tablet":  ["28px", { lineHeight: "40px" }],  // Testimonial md
        "quote-desktop": ["32px", { lineHeight: "44px" }],  // Testimonial xl

        "4xl": ["36px", { lineHeight: "45px" }],
        "5xl": ["48px", { lineHeight: "60px" }],
        "6xl": ["60px", { lineHeight: "72px" }],
      },

      // ─── Max Width ─────────────────────────────────────────────────────────
      // Sources: every component
      maxWidth: {
        // ── Layout frames ──
        "frame-desktop":   "1728px",  // full-page container (CallToAction outer)
        "frame-tablet":    "744px",   // Footer, Figma tablet frame
        "frame-mobile":    "440px",
        "content-desktop": "980px",
        "content-wide":    "1100px",
        "content-xl":      "1216px",  // DashboardPreview dual-panel total width
        "panel":           "900px",   // FeaturesGrid, Statistics, Brands grid

        // ── Hero text widths ──
        "hero-h-mobile": "340px",  // Hero h1 mobile
        "hero-h-sm":     "600px",  // Hero h1 sm+
        "hero-p-mobile": "343px",  // Hero paragraph mobile
        "hero-p-sm":     "576px",  // Hero paragraph sm
        "hero-p-lg":     "648px",  // Hero paragraph lg
        "hero-cta-mobile":"343px", // Hero CTA group mobile
        "hero-cta-sm":   "640px",  // Hero CTA group sm
        "hero-cta-lg":   "832px",  // Hero CTA group lg

        // ── Section heading widths ──
        "section-h-mobile":  "300px",  // FeaturesGrid / DashboardPreview h2 mobile
        "section-h-tablet":  "500px",  // md
        "section-h-desktop": "600px",  // xl
        "section-p-mobile":  "280px",  // section subtext mobile
        "section-p-tablet":  "440px",  // section subtext md

        // ── CallToAction heading widths ──
        "cta-h-mobile":  "280px",
        "cta-h-tablet":  "480px",
        "cta-h-desktop": "580px",

        // ── Testimonial widths ──
        "testimonial":          "720px",  // testimonial outer wrapper
        "testimonial-q-mobile": "300px",  // quote text mobile
        "testimonial-q-tablet": "600px",  // quote text md+

        // ── Misc ──
        "footer-body": "440px",           // Footer tagline text
        "stat-desc":   "150px",           // Statistics per-stat description (mobile)
        "stat-desc-md":"170px",           // Statistics per-stat description (md)
        "feature-desc":"220px",           // FeaturesGrid card description
      },

      // ─── Spacing ───────────────────────────────────────────────────────────
      // Named page-level and section-level spacing tokens
      spacing: {
        // ── Page horizontal padding ──
        "page-x-desktop": "80px",   // LandingPage / Brands section (lg)
        "page-x-tablet":  "32px",   // LandingPage / Brands section (md)
        "page-x-mobile":  "16px",   // LandingPage / Brands section (base)

        // ── Brands section vertical padding ──
        "brands-y-desktop": "40px",
        "brands-y-tablet":  "20px",
        "brands-y-mobile":  "64px",

        // ── Dashboard panel reference dimensions ──
        // (Applied via inline style; listed here as design tokens)
        "panel-w":   "592px",  // each panel width
        "panel-h":   "490px",  // each panel height
        "panel-gap": "32px",   // gap between side-by-side panels

        // ── Brands grid widths ──
        "brands-grid-desktop": "1280px",
        "brands-grid-tablet":  "640px",
        "brands-grid-mobile":  "343px",

        // ── Brands logo heights ──
        "logo-mobile":  "16px",  // Brands img mobile
        "logo-tablet":  "24px",  // Brands img md
        "logo-desktop": "32px",  // Brands img lg

        // ── Header logo height ──
        "header-logo": "14px",  // Header & Footer logo img height

        // ── Testimonial avatar size ──
        "avatar-mobile":  "44px",
        "avatar-desktop": "48px",
      },

      // ─── Border Radius ─────────────────────────────────────────────────────
      borderRadius: {
        "pill":   "9999px",    // Header login button (pill shape)
        "btn":    "8px",       // Hero CTA, CallToAction, mobile login buttons
        "card":   "20px",      // generic card radius
        "tag":    "4px",       // small tags / badges
        "panel":  "13px",      // DashboardPreview panels (PhonePanel, SpendingPanel)
        "widget": "12.984px",  // SpendingPanel widget card border-radius
        "bar":    "12.984px",  // Progress bar segment ends
      },

      // ─── Box Shadow ────────────────────────────────────────────────────────
      boxShadow: {
        "panel":      "0 8px 24px rgba(17, 24, 39, 0.08)",
        "card":       "0px 10px 30px rgba(0, 0, 0, 0.08)",
        "pill-hover": "0 2px 8px rgba(0, 0, 0, 0.12)",           // Header login pill hover
        "btn-subtle": "0 1px 2px rgba(0, 0, 0, 0.05)",           // CallToAction secondary button
        "btn-focus":  "0 0 0 2px rgba(88, 32, 151, 0.5)",        // Hero CTA focus ring
      },

      // ─── Min Height ────────────────────────────────────────────────────────
      // Hero section
      minHeight: {
        "hero-mobile":  "476px",   // Hero section base
        "hero-sm":      "560px",   // Hero section sm+
        "hero-desktop": "532px",   // Hero section lg+
      },

      // ─── Background Size ───────────────────────────────────────────────────
      // Hero decorative grid overlay
      backgroundSize: {
        "hero-grid": "19.92px 17.03px",   // exactly 39 vertical + 28 horizontal lines
      },
    },
  },

  plugins: [
    require("@tailwindcss/line-clamp"),

    // ─── Auto-apply Inter to every font-size utility below 18px ─────────────
    // How it works:
    //   1. Reads all fontSize tokens from the theme
    //   2. Converts each value to px (handles rem → px automatically)
    //   3. If size < 18px → generates .text-{key} { font-family: Inter }
    //   4. Works with responsive variants too (e.g. md:text-sm still uses Inter)
    function ({ addUtilities, theme }) {
      const fontSizes = theme("fontSize");
      const interUtilities = {};

      Object.entries(fontSizes).forEach(([key, value]) => {
        const rawSize = Array.isArray(value) ? value[0] : value;
        const pxValue = rawSize.endsWith("rem")
          ? parseFloat(rawSize) * 16
          : parseFloat(rawSize);

        if (!isNaN(pxValue) && pxValue < 18) {
          interUtilities[`.text-${key}`] = {
            fontFamily: "Inter, sans-serif",
          };
        }
      });

      addUtilities(interUtilities);
    },
  ],
};
