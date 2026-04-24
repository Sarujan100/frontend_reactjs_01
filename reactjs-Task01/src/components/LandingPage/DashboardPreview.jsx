import React, { useState, useEffect } from "react";

// ─── Figma Design constants (desktop "source of truth") ───────────────────
const PANEL_W = 592;   // each panel width px
const PANEL_H = 490;   // each panel height px
const PANEL_GAP = 32;    // gap between the two panels when side-by-side
const DUAL_W = PANEL_W * 2 + PANEL_GAP; // 1216px total
const XL_BREAK = 1024;  // viewport width where side-by-side layout kicks in (lg breakpoint)

// ─── Padding the LandingPage parent applies at each breakpoint ─────────────
// LandingPage: px-4 (mobile) → px-8 (md/lg) → px-20 (xl+)
const getSidePad = (vw) => {
  if (vw >= 1280) return 160; // 80px each side (xl+)
  if (vw >= XL_BREAK) return 64;  // 32px each side (lg / new desktop breakpoint)
  if (vw >= 768) return 64;  // 32px each side (md)
  return 32;                        // 16px each side (mobile)
};







// ─── PhonePanel ───────────────────────────────────────────────────────────
// Renders at FULL 592×490 — parent applies transform: scale() to zoom it.
const PhonePanel = () => (
  <div
    style={{
      width: PANEL_W,
      height: PANEL_H,
      flexShrink: 0,
      position: "relative",
      borderRadius: 13,
      overflow: "hidden",
      background: "#FAF9FF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >


    {/* Phone image — covers entire panel */}
    <img
      src="/assets/Image ( 592_490 ) 1.png"
      alt="App phone mockup"
      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 13 }}
    />
  </div>
);

// ─── SpendingPanel ────────────────────────────────────────────────────────
// Renders at FULL 592×490 — parent applies transform: scale() to zoom it.
const SpendingPanel = () => (
  <div
    style={{
      width: PANEL_W,
      height: PANEL_H,
      flexShrink: 0,
      position: "relative",
      borderRadius: 13,
      overflow: "hidden",
      background: "#FAF9FF",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    {/* ✦ Star sparkle — top-left */}
    <img
      src="/assets/Group 12.svg"
      alt="Star sparkle"
      style={{ position: "absolute", top: 125, left: 60, width: 60, height: 60 }}
    />

    {/* ── Spending Card widget (Figma exact values) ──────────────────── */}
    <div
      style={{
        display: "inline-flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 6.492,
        padding: 25.968,
        borderRadius: 12.984,
        border: "1px solid #C598FF",
        background: "#FFFFFF",
      }}
    >
      {/* ── Header row: [Title + card label] ←gap→ [Expand icon] ──── */}
      <div style={{ display: "flex", alignItems: "flex-start", gap: 219.919 }}>

        {/* Left block */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 4.869 }}>
          {/* Title */}
          <p style={{
            margin: 0,
            fontFamily: "Manrope, sans-serif",
            fontSize: 19.476,
            fontWeight: 600,
            lineHeight: "25.968px",
            color: "#121417",
          }}>
            Spending
          </p>

          {/* Card icon + number */}
          <div style={{ display: "flex", alignItems: "center", gap: 4.869 }}>
            <img src="/assets/Frame-2.svg" alt="Visa card"
              style={{ width: 19.476, height: 19.476 }} />
            <span style={{
              fontFamily: "Inter, sans-serif",
              fontSize: 12.984,
              fontWeight: 500,
              lineHeight: "16.23px",
              color: "#9CA3AF",
            }}>
              9349 visa card
            </span>
          </div>
        </div>

        {/* Expand icon — pushed right by the gap */}
        <img src="/assets/Frame 2.svg" alt="Expand"
          style={{ width: 19.476, height: 19.476, flexShrink: 0 }} />
      </div>

      {/* ── Amount section ──────────────────────────────────────────── */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 9.738 }}>

        {/* 127.14 USD */}
        <div style={{ display: "flex", alignItems: "center", gap: 8.927 }}>
          <span style={{
            fontFamily: "Manrope, sans-serif",
            fontSize: 32.46,
            fontWeight: 500,
            lineHeight: "38.952px",
            color: "#121417",
          }}>
            127.14
          </span>
          <span style={{
            fontFamily: "Inter, sans-serif",
            fontSize: 12.984,
            fontWeight: 500,
            lineHeight: "16.23px",
            color: "#121417",
          }}>
            USD
          </span>
        </div>

        {/* vs last week  |  Last Purchased */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: 9,
            fontWeight: 500, color: "#9CA3AF", whiteSpace: "nowrap",
          }}>
            vs last week
          </span>
          <span style={{
            fontFamily: "Inter, sans-serif", fontSize: 9,
            fontWeight: 500, color: "#9CA3AF", whiteSpace: "nowrap",
          }}>
            Last Purchased ( Feb 24 19:59 UTC-5 )
          </span>
        </div>
      </div>

      {/* ── Progress section ─────────────────────────────────────────── */}
      <div style={{
        display: "flex", flexDirection: "column",
        justifyContent: "center", alignItems: "flex-start",
        gap: 5.681,
      }}>
        {/* USD labels */}
        <div style={{
          display: "inline-flex", alignItems: "flex-start",
          gap: 6.492, padding: 6.492,
          fontFamily: "Inter, sans-serif", fontSize: 12.984,
          fontWeight: 500, lineHeight: "16.23px", color: "#9CA3AF",
        }}>
          <span>400 USD</span>
          <span>1000 USD</span>
          <span>5000 USD</span>
        </div>

        {/* Progress bar — three segments */}
        <div style={{ display: "flex", alignItems: "flex-start", gap: 3.246 }}>
          {/* Filled (purple) segment */}
          <div style={{
            width: 102.25, height: 12.173,
            background: "#582066",
            borderRadius: "12.984px 0 0 12.984px",
            flexShrink: 0,
          }} />
          {/* SVG middle segment */}
          <img
            src="/assets/Group 10.svg"
            alt="Spending progress"
            style={{ height: 12.173, width: "auto" }}
          />
          {/* Empty (light) segment */}
          <div style={{
            width: 102.25, height: 12.173,
            background: "#EFE4F2",
            borderRadius: "0 12.984px 12.984px 0",
            flexShrink: 0,
          }} />
        </div>
      </div>

    </div>
    {/* end spending card */}

  </div>
);

// ─── DashboardPreview ─────────────────────────────────────────────────────
const DashboardPreview = () => {
  const [vw, setVw] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth : 1440
  );

  useEffect(() => {
    const onResize = () => setVw(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const available = vw - getSidePad(vw);
  const isDesktop = vw >= XL_BREAK; // side-by-side starts at 1024px (lg)

  // Scale: never upscale (max 1), always proportional zoom-out below design size
  const dualScale = Math.min(1, available / DUAL_W);   // both panels together
  const singleScale = Math.min(1, available / PANEL_W);  // one panel at a time

  return (

    <div className="mt-10 xl:mt-14 flex flex-col items-center gap-[20px] md:gap-12 lg:gap-24">
      {/* Section header */}
      <div className="text-center">
        <h2 className="mx-auto max-w-[300px] text-[28px] font-manrope leading-tight tracking-tight text-ink-900
          md:max-w-[500px] md:text-[38px]
          xl:max-w-[600px] xl:text-[44px]">
          Elevating Card Programs with Cutting-Edge Technology
        </h2>
        <p className="mx-auto mt-4 max-w-[280px] text-[12px] font-inter leading-relaxed text-Neutral-400
          md:max-w-[440px] md:text-[14px]">
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
        </p>
        <a href="#" className="mt-5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-Pri-Purple-400 hover:text-[#491680] transition-colors">
          Compare all Pro features <img src="/assets/arrow-right.svg" alt="Arrow Right" className="w-3.5 h-3.5" />
        </a>
      </div>


      {isDesktop ? (

        /* ── Desktop (lg+): panels SIDE BY SIDE ──────────────────────── */
        /* Outer div reserves the exact post-scale space for layout flow  */
        <div style={{
          width: DUAL_W * dualScale,
          height: PANEL_H * dualScale,
          overflow: "hidden",
        }}>
          {/* Inner div always at FULL design size, then scaled down */}
          <div style={{
            width: DUAL_W,
            height: PANEL_H,
            display: "flex",
            gap: PANEL_GAP,
            transform: `scale(${dualScale})`,
            transformOrigin: "top left",
          }}>
            <PhonePanel />
            <SpendingPanel />
          </div>
        </div>

      ) : (

        /* ── Mobile / Tablet: panels STACKED VERTICALLY ──────────────── */
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 24 }}>
          {/* Panel 1 */}
          <div style={{
            width: PANEL_W * singleScale,
            height: PANEL_H * singleScale,
            overflow: "hidden",
          }}>
            <div style={{
              width: PANEL_W,
              height: PANEL_H,
              transform: `scale(${singleScale})`,
              transformOrigin: "top left",
            }}>
              <PhonePanel />
            </div>
          </div>

          {/* Panel 2 */}
          <div style={{
            width: PANEL_W * singleScale,
            height: PANEL_H * singleScale,
            overflow: "hidden",
          }}>
            <div style={{
              width: PANEL_W,
              height: PANEL_H,
              transform: `scale(${singleScale})`,
              transformOrigin: "top left",
            }}>
              <SpendingPanel />
            </div>
          </div>
        </div>

      )}
    </div>
  );
};

export default DashboardPreview;
