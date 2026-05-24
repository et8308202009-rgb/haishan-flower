import { Hono } from 'hono'
import { serveStatic } from 'hono/cloudflare-workers'

const app = new Hono()

app.use('/static/*', serveStatic({ root: './' }))

app.get('/', (c) => {
  return c.html(`<!DOCTYPE html>
<html lang="zh-TW">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>海山花店 | 新竹頂級生命花藝・莊嚴奠儀布置・高階告別式花籃</title>
  <meta name="description" content="新竹海山花店，專營高階告別式高腳花籃、殯儀館會場花藝佈置、尊榮罐頭塔布置。24HR專人急件，精準送達新竹市立殯儀館及各大禮廳。(03) 522-7419">
  <meta name="keywords" content="新竹花店,告別式花籃,殯儀館花藝,罐頭塔,奠儀布置,生命花藝,高腳花籃">
  <meta property="og:title" content="海山花店 | 新竹頂級生命花藝・莊嚴奠儀布置">
  <meta property="og:description" content="以最莊嚴的儀式，致敬最圓滿的生命。新竹在地24HR專人急件服務。">
  <meta property="og:type" content="website">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Noto+Serif+TC:wght@300;400;500;600;700;900&family=Noto+Sans+TC:wght@300;400;500;700&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.4.0/css/all.min.css">
  <script src="https://cdn.tailwindcss.com"></script>
  <style>
    :root {
      --gold: #D4AF37;
      --gold-light: #E8C84A;
      --gold-pale: #F0D870;
      --platinum: #F5F5F7;
      --black-deep: #0D0D0D;
      --black-rich: #111111;
      --black-card: #161616;
      --black-elevated: #1C1C1E;
      --black-border: #2A2A2A;
      --text-muted: #888888;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; }
    
    html { scroll-behavior: smooth; }

    body {
      font-family: 'Noto Sans TC', sans-serif;
      background-color: var(--black-deep);
      color: var(--platinum);
      overflow-x: hidden;
    }

    .font-serif { font-family: 'Noto Serif TC', serif; }

    /* Scrollbar */
    ::-webkit-scrollbar { width: 4px; }
    ::-webkit-scrollbar-track { background: var(--black-deep); }
    ::-webkit-scrollbar-thumb { background: var(--gold); border-radius: 2px; }

    /* Gold gradient text */
    .text-gold-gradient {
      background: linear-gradient(135deg, #D4AF37 0%, #F0D870 40%, #D4AF37 70%, #A88A20 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }

    /* Gold divider line */
    .gold-line {
      width: 80px;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      margin: 0 auto;
    }

    /* Section separator */
    .section-separator {
      width: 100%;
      height: 1px;
      background: linear-gradient(90deg, transparent, #2A2A2A 20%, #D4AF37 50%, #2A2A2A 80%, transparent);
    }

    /* ===== NAVBAR ===== */
    #navbar {
      position: fixed;
      top: 0;
      left: 0;
      right: 0;
      z-index: 9999;
      transition: all 0.4s ease;
      padding: 1.25rem 0;
    }

    #navbar.scrolled {
      background: rgba(10, 10, 10, 0.96);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      padding: 0.75rem 0;
      border-bottom: 1px solid rgba(212, 175, 55, 0.2);
      box-shadow: 0 4px 30px rgba(0,0,0,0.5);
    }

    .nav-link {
      position: relative;
      color: rgba(245, 245, 247, 0.75);
      text-decoration: none;
      font-size: 0.875rem;
      letter-spacing: 0.1em;
      transition: color 0.3s;
    }

    .nav-link::after {
      content: '';
      position: absolute;
      bottom: -4px;
      left: 0;
      right: 0;
      height: 1px;
      background: var(--gold);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    .nav-link:hover { color: var(--gold); }
    .nav-link:hover::after { transform: scaleX(1); }

    /* ===== HERO ===== */
    #hero {
      position: relative;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
    }

    .hero-bg {
      position: absolute;
      inset: 0;
      background: 
        radial-gradient(ellipse at 30% 50%, rgba(212,175,55,0.06) 0%, transparent 60%),
        radial-gradient(ellipse at 70% 30%, rgba(255,255,255,0.03) 0%, transparent 50%),
        linear-gradient(135deg, #0D0D0D 0%, #161616 50%, #0D0D0D 100%);
    }

    /* Decorative floating petals */
    .hero-ornament {
      position: absolute;
      width: 1px;
      background: linear-gradient(to bottom, transparent, var(--gold), transparent);
      opacity: 0.3;
      animation: shimmer 4s ease-in-out infinite;
    }

    @keyframes shimmer {
      0%, 100% { opacity: 0.15; transform: scaleY(0.8); }
      50% { opacity: 0.5; transform: scaleY(1.2); }
    }

    .hero-glow {
      position: absolute;
      border-radius: 50%;
      filter: blur(80px);
      animation: pulse-glow 6s ease-in-out infinite;
    }

    @keyframes pulse-glow {
      0%, 100% { transform: scale(1); opacity: 0.08; }
      50% { transform: scale(1.15); opacity: 0.14; }
    }

    .hero-title {
      font-family: 'Noto Serif TC', serif;
      font-size: clamp(2rem, 5vw, 3.75rem);
      font-weight: 700;
      line-height: 1.4;
      letter-spacing: 0.12em;
      text-shadow: 0 0 60px rgba(212,175,55,0.3), 0 4px 20px rgba(0,0,0,0.8);
    }

    .hero-subtitle {
      font-size: clamp(0.875rem, 2vw, 1.125rem);
      line-height: 1.9;
      letter-spacing: 0.08em;
      color: rgba(245,245,247,0.72);
      text-shadow: 0 2px 8px rgba(0,0,0,0.6);
    }

    /* CTA Buttons */
    .btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.9rem 2rem;
      background: linear-gradient(135deg, #D4AF37 0%, #B8960C 100%);
      color: #0D0D0D;
      font-family: 'Noto Serif TC', serif;
      font-weight: 700;
      font-size: 0.95rem;
      letter-spacing: 0.12em;
      border: none;
      cursor: pointer;
      text-decoration: none;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
      transition: all 0.3s ease;
      box-shadow: 0 4px 20px rgba(212,175,55,0.35);
    }

    .btn-primary:hover {
      background: linear-gradient(135deg, #E8C84A 0%, #D4AF37 100%);
      box-shadow: 0 6px 30px rgba(212,175,55,0.55);
      transform: translateY(-2px);
    }

    .btn-outline {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.85rem 1.8rem;
      border: 1px solid rgba(212,175,55,0.5);
      color: var(--gold);
      font-size: 0.9rem;
      letter-spacing: 0.1em;
      text-decoration: none;
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
      transition: all 0.3s ease;
    }

    .btn-outline:hover {
      background: rgba(212,175,55,0.1);
      border-color: var(--gold);
      box-shadow: 0 0 20px rgba(212,175,55,0.2);
    }

    /* Scroll indicator */
    .scroll-indicator {
      position: absolute;
      bottom: 2.5rem;
      left: 50%;
      transform: translateX(-50%);
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 0.5rem;
      animation: float-down 2.5s ease-in-out infinite;
      cursor: pointer;
    }

    @keyframes float-down {
      0%, 100% { transform: translateX(-50%) translateY(0); opacity: 0.6; }
      50% { transform: translateX(-50%) translateY(8px); opacity: 1; }
    }

    /* ===== SECTION TITLES ===== */
    .section-tag {
      display: inline-block;
      font-size: 0.7rem;
      font-weight: 500;
      letter-spacing: 0.3em;
      color: var(--gold);
      text-transform: uppercase;
      border: 1px solid rgba(212,175,55,0.3);
      padding: 0.25rem 0.875rem;
      margin-bottom: 1.2rem;
    }

    .section-title {
      font-family: 'Noto Serif TC', serif;
      font-size: clamp(1.75rem, 4vw, 2.75rem);
      font-weight: 700;
      letter-spacing: 0.1em;
      line-height: 1.3;
    }

    /* ===== PRODUCTS SECTION ===== */
    #products {
      background: linear-gradient(to bottom, #0D0D0D 0%, #111111 50%, #0D0D0D 100%);
      position: relative;
      overflow: hidden;
    }

    #products::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(212,175,55,0.4), transparent);
    }

    .tab-btn {
      position: relative;
      padding: 0.875rem 1.5rem;
      font-family: 'Noto Serif TC', serif;
      font-size: 0.9rem;
      letter-spacing: 0.1em;
      color: rgba(245,245,247,0.5);
      background: transparent;
      border: none;
      cursor: pointer;
      transition: all 0.35s ease;
      white-space: nowrap;
    }

    .tab-btn::after {
      content: '';
      position: absolute;
      bottom: 0;
      left: 0;
      right: 0;
      height: 2px;
      background: var(--gold);
      transform: scaleX(0);
      transition: transform 0.35s ease;
    }

    .tab-btn.active {
      color: var(--gold);
    }

    .tab-btn.active::after { transform: scaleX(1); }
    .tab-btn:hover { color: rgba(212,175,55,0.8); }

    .tab-content { display: none; animation: fadeInUp 0.5s ease; }
    .tab-content.active { display: block; }

    @keyframes fadeInUp {
      from { opacity: 0; transform: translateY(20px); }
      to { opacity: 1; transform: translateY(0); }
    }

    .product-card {
      background: var(--black-card);
      border: 1px solid var(--black-border);
      position: relative;
      overflow: hidden;
      transition: all 0.4s ease;
      cursor: pointer;
    }

    .product-card::before {
      content: '';
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(212,175,55,0.04) 0%, transparent 100%);
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .product-card:hover {
      border-color: rgba(212,175,55,0.4);
      transform: translateY(-6px);
      box-shadow: 0 20px 60px rgba(0,0,0,0.5), 0 0 30px rgba(212,175,55,0.1);
    }

    .product-card:hover::before { opacity: 1; }

    .product-img-container {
      position: relative;
      overflow: hidden;
    }

    .product-img-overlay {
      position: absolute;
      inset: 0;
      background: linear-gradient(to top, rgba(13,13,13,0.9) 0%, rgba(13,13,13,0.2) 50%, transparent 100%);
    }

    /* Product badge */
    .product-badge {
      position: absolute;
      top: 1rem;
      right: 1rem;
      background: rgba(212,175,55,0.15);
      border: 1px solid rgba(212,175,55,0.4);
      color: var(--gold);
      font-size: 0.65rem;
      letter-spacing: 0.2em;
      padding: 0.25rem 0.6rem;
      text-transform: uppercase;
    }

    /* ===== ADVANTAGES ===== */
    #advantages {
      background: 
        radial-gradient(ellipse at 0% 50%, rgba(212,175,55,0.04) 0%, transparent 50%),
        radial-gradient(ellipse at 100% 50%, rgba(212,175,55,0.04) 0%, transparent 50%),
        #111111;
      position: relative;
    }

    .advantage-card {
      background: linear-gradient(135deg, rgba(22,22,22,0.8) 0%, rgba(18,18,18,0.9) 100%);
      border: 1px solid rgba(212,175,55,0.12);
      padding: 2.5rem 2rem;
      position: relative;
      overflow: hidden;
      transition: all 0.4s ease;
    }

    .advantage-card::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 2px;
      background: linear-gradient(90deg, transparent, var(--gold), transparent);
      transform: scaleX(0);
      transition: transform 0.4s ease;
    }

    .advantage-card:hover {
      border-color: rgba(212,175,55,0.3);
      box-shadow: 0 10px 40px rgba(0,0,0,0.4), 0 0 20px rgba(212,175,55,0.08);
      transform: translateY(-4px);
    }

    .advantage-card:hover::before { transform: scaleX(1); }

    .advantage-icon-wrap {
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(212,175,55,0.08);
      border: 1px solid rgba(212,175,55,0.2);
      margin-bottom: 1.5rem;
      position: relative;
      clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
    }

    .advantage-number {
      position: absolute;
      top: 1rem;
      right: 1.5rem;
      font-family: 'Noto Serif TC', serif;
      font-size: 3.5rem;
      font-weight: 900;
      color: rgba(212,175,55,0.06);
      line-height: 1;
      pointer-events: none;
    }

    /* ===== PROCESS ===== */
    #process {
      background: linear-gradient(to bottom, #0D0D0D, #111111, #0D0D0D);
      position: relative;
    }

    .process-step {
      position: relative;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
      flex: 1;
    }

    .process-number {
      width: 64px;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: linear-gradient(135deg, #1A1A1A, #222222);
      border: 2px solid rgba(212,175,55,0.35);
      font-family: 'Noto Serif TC', serif;
      font-size: 1.5rem;
      font-weight: 700;
      color: var(--gold);
      position: relative;
      z-index: 1;
      clip-path: polygon(10px 0%, 100% 0%, calc(100% - 10px) 100%, 0% 100%);
      box-shadow: 0 0 20px rgba(212,175,55,0.15);
      transition: all 0.3s ease;
      flex-shrink: 0;
    }

    .process-step:hover .process-number {
      background: linear-gradient(135deg, #D4AF37, #B8960C);
      color: #0D0D0D;
      box-shadow: 0 0 30px rgba(212,175,55,0.4);
    }

    .process-line {
      position: absolute;
      top: 32px;
      left: calc(50% + 32px);
      right: calc(-50% + 32px);
      height: 1px;
      background: linear-gradient(90deg, rgba(212,175,55,0.5), rgba(212,175,55,0.1));
    }

    /* ===== CONTACT ===== */
    #contact {
      background: 
        radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.07) 0%, transparent 60%),
        linear-gradient(to bottom, #111111 0%, #0D0D0D 100%);
      position: relative;
    }

    #contact::before {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0;
      height: 1px;
      background: linear-gradient(90deg, transparent, rgba(212,175,55,0.5), transparent);
    }

    .contact-item {
      display: flex;
      align-items: flex-start;
      gap: 1.25rem;
      padding: 1.5rem;
      border: 1px solid rgba(212,175,55,0.1);
      background: rgba(18,18,18,0.6);
      transition: all 0.3s ease;
    }

    .contact-item:hover {
      border-color: rgba(212,175,55,0.3);
      background: rgba(22,22,22,0.8);
    }

    .contact-icon {
      width: 44px;
      height: 44px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: center;
      background: rgba(212,175,55,0.1);
      border: 1px solid rgba(212,175,55,0.25);
      clip-path: polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%);
    }

    .phone-display {
      font-family: 'Noto Serif TC', serif;
      font-size: clamp(2rem, 5vw, 3.25rem);
      font-weight: 700;
      letter-spacing: 0.05em;
      background: linear-gradient(135deg, #D4AF37 0%, #F0D870 50%, #D4AF37 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      text-shadow: none;
    }

    /* ===== FOOTER ===== */
    footer {
      background: #080808;
      border-top: 1px solid rgba(212,175,55,0.12);
    }

    /* ===== FLOATING CTA ===== */
    #float-cta {
      position: fixed;
      bottom: 2rem;
      right: 2rem;
      z-index: 9998;
      display: flex;
      flex-direction: column;
      gap: 0.75rem;
      opacity: 0;
      transform: translateY(20px);
      transition: all 0.4s ease;
    }

    #float-cta.visible { opacity: 1; transform: translateY(0); }

    .float-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: all 0.3s ease;
      text-decoration: none;
      font-size: 1.2rem;
    }

    .float-btn-phone {
      background: linear-gradient(135deg, #D4AF37, #B8960C);
      color: #0D0D0D;
      box-shadow: 0 4px 20px rgba(212,175,55,0.4);
    }

    .float-btn-phone:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 30px rgba(212,175,55,0.6);
    }

    .float-btn-line {
      background: linear-gradient(135deg, #06C755, #04A343);
      color: white;
      box-shadow: 0 4px 20px rgba(6,199,85,0.35);
    }

    .float-btn-line:hover {
      transform: scale(1.1);
      box-shadow: 0 6px 30px rgba(6,199,85,0.5);
    }

    /* Ornamental corners */
    .ornament-corner {
      position: absolute;
      width: 40px;
      height: 40px;
    }

    .ornament-tl { top: 0; left: 0; border-top: 1px solid rgba(212,175,55,0.4); border-left: 1px solid rgba(212,175,55,0.4); }
    .ornament-tr { top: 0; right: 0; border-top: 1px solid rgba(212,175,55,0.4); border-right: 1px solid rgba(212,175,55,0.4); }
    .ornament-bl { bottom: 0; left: 0; border-bottom: 1px solid rgba(212,175,55,0.4); border-left: 1px solid rgba(212,175,55,0.4); }
    .ornament-br { bottom: 0; right: 0; border-bottom: 1px solid rgba(212,175,55,0.4); border-right: 1px solid rgba(212,175,55,0.4); }

    /* Mobile Menu */
    #mobile-menu {
      display: none;
      position: fixed;
      inset: 0;
      z-index: 9997;
      background: rgba(10,10,10,0.98);
      backdrop-filter: blur(20px);
      -webkit-backdrop-filter: blur(20px);
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 2.5rem;
    }

    #mobile-menu.open { display: flex; animation: fadeIn 0.3s ease; }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }

    .mobile-nav-link {
      font-family: 'Noto Serif TC', serif;
      font-size: 1.375rem;
      letter-spacing: 0.15em;
      color: rgba(245,245,247,0.75);
      text-decoration: none;
      transition: color 0.3s;
    }

    .mobile-nav-link:hover { color: var(--gold); }

    /* Responsive */
    @media (max-width: 768px) {
      .process-line { display: none; }
      .tab-btn { padding: 0.75rem 1rem; font-size: 0.8rem; }
      .advantage-card { padding: 2rem 1.5rem; }
    }

    /* Product image placeholder with gradient */
    .product-visual {
      width: 100%;
      height: 280px;
      position: relative;
      overflow: hidden;
    }

    .product-visual-basket {
      background: #111;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .product-photo { display: block; }
    .product-card:hover .product-photo { transform: scale(1.05); }

    .product-visual-venue {
      background:
        radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.06) 0%, transparent 60%),
        radial-gradient(ellipse at 80% 70%, rgba(212,175,55,0.08) 0%, transparent 40%),
        linear-gradient(to bottom, #12141a 0%, #0c0e12 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .product-visual-tower {
      background:
        radial-gradient(ellipse at 50% 20%, rgba(212,175,55,0.1) 0%, transparent 50%),
        radial-gradient(ellipse at 20% 80%, rgba(255,255,255,0.03) 0%, transparent 40%),
        linear-gradient(to bottom, #13100a 0%, #0c0b08 100%);
      display: flex;
      align-items: center;
      justify-content: center;
    }

    .flower-art {
      position: relative;
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
    }

    /* Animated glow ring */
    @keyframes spin-slow {
      from { transform: rotate(0deg); }
      to { transform: rotate(360deg); }
    }

    @keyframes counter-spin {
      from { transform: rotate(0deg); }
      to { transform: rotate(-360deg); }
    }

    /* Statistics */
    .stat-number {
      font-family: 'Noto Serif TC', serif;
      font-size: clamp(2rem, 4vw, 3rem);
      font-weight: 700;
      background: linear-gradient(135deg, #D4AF37, #F0D870);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
    }
  </style>
</head>
<body>

<!-- ============================
     NAVBAR
============================= -->
<nav id="navbar">
  <div class="max-w-7xl mx-auto px-6 flex items-center justify-between">
    <!-- Logo -->
    <a href="#hero" class="flex items-center gap-3 text-decoration-none" style="text-decoration:none">
      <div style="width:36px;height:36px;background:linear-gradient(135deg,#D4AF37,#A88A20);clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);display:flex;align-items:center;justify-content:center;">
        <span style="font-family:'Noto Serif TC',serif;font-size:0.75rem;font-weight:900;color:#0D0D0D;">海</span>
      </div>
      <div>
        <div style="font-family:'Noto Serif TC',serif;font-size:1rem;font-weight:700;color:#F5F5F7;letter-spacing:0.15em;line-height:1.2;">海山花店</div>
        <div style="font-size:0.55rem;color:rgba(212,175,55,0.7);letter-spacing:0.2em;text-transform:uppercase;">HAI SHAN FLORIST</div>
      </div>
    </a>

    <!-- Desktop Nav -->
    <div class="hidden md:flex items-center gap-8">
      <a href="#products" class="nav-link">三大服務</a>
      <a href="#advantages" class="nav-link">服務承諾</a>
      <a href="#process" class="nav-link">訂購流程</a>
      <a href="#contact" class="nav-link">聯絡我們</a>
    </div>

    <!-- Desktop CTA -->
    <a href="tel:0355227419" class="hidden md:flex btn-primary" style="font-size:0.8rem;padding:0.65rem 1.4rem;">
      <i class="fas fa-phone"></i>
      <span>(03) 522-7419</span>
    </a>

    <!-- Mobile Hamburger -->
    <button id="hamburger" onclick="toggleMenu()" class="md:hidden flex flex-col gap-1.5 cursor-pointer" style="background:none;border:none;padding:0.5rem;">
      <span style="display:block;width:24px;height:1.5px;background:#D4AF37;transition:all 0.3s;"></span>
      <span style="display:block;width:18px;height:1.5px;background:#D4AF37;transition:all 0.3s;"></span>
      <span style="display:block;width:24px;height:1.5px;background:#D4AF37;transition:all 0.3s;"></span>
    </button>
  </div>
</nav>

<!-- Mobile Menu Overlay -->
<div id="mobile-menu">
  <button onclick="toggleMenu()" style="position:absolute;top:1.5rem;right:1.5rem;background:none;border:none;color:rgba(245,245,247,0.6);font-size:1.5rem;cursor:pointer;">
    <i class="fas fa-times"></i>
  </button>
  <div style="width:40px;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin-bottom:1rem;"></div>
  <a href="#products" class="mobile-nav-link" onclick="toggleMenu()">三大服務</a>
  <a href="#advantages" class="mobile-nav-link" onclick="toggleMenu()">服務承諾</a>
  <a href="#process" class="mobile-nav-link" onclick="toggleMenu()">訂購流程</a>
  <a href="#contact" class="mobile-nav-link" onclick="toggleMenu()">聯絡我們</a>
  <div style="width:40px;height:1px;background:linear-gradient(90deg,transparent,var(--gold),transparent);margin-top:1rem;"></div>
  <a href="tel:0355227419" class="btn-primary" style="margin-top:1rem;">
    <i class="fas fa-phone"></i> (03) 522-7419
  </a>
</div>

<!-- ============================
     HERO SECTION
============================= -->
<section id="hero">
  <div class="hero-bg"></div>

  <!-- Decorative glows -->
  <div class="hero-glow" style="width:600px;height:600px;background:radial-gradient(circle,rgba(212,175,55,1),transparent);top:-100px;left:-200px;"></div>
  <div class="hero-glow" style="width:400px;height:400px;background:radial-gradient(circle,rgba(255,255,255,0.5),transparent);bottom:-50px;right:-100px;animation-delay:3s;"></div>

  <!-- Vertical ornament lines -->
  <div class="hero-ornament" style="height:200px;top:15%;left:8%;"></div>
  <div class="hero-ornament" style="height:150px;top:30%;right:10%;animation-delay:2s;"></div>
  <div class="hero-ornament" style="height:100px;bottom:25%;left:15%;animation-delay:1s;"></div>

  <!-- Main content -->
  <div class="max-w-4xl mx-auto px-6 text-center relative z-10">
    <!-- Pre-title tag -->
    <div style="display:inline-flex;align-items:center;gap:0.75rem;margin-bottom:2rem;">
      <div style="width:40px;height:1px;background:rgba(212,175,55,0.5);"></div>
      <span style="font-size:0.7rem;letter-spacing:0.35em;color:var(--gold);text-transform:uppercase;">Hsin-Chu · Since 1990</span>
      <div style="width:40px;height:1px;background:rgba(212,175,55,0.5);"></div>
    </div>

    <!-- Main Title -->
    <h1 class="hero-title font-serif text-gold-gradient mb-6">
      以最莊嚴的儀式<br>
      <span style="background:linear-gradient(135deg,#F5F5F7,#CCCCCC);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;">致敬最圓滿的生命</span>
    </h1>

    <!-- Decorative line -->
    <div style="display:flex;align-items:center;justify-content:center;gap:1rem;margin:1.5rem auto;">
      <div style="flex:1;max-width:80px;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.6));"></div>
      <div style="width:6px;height:6px;background:var(--gold);transform:rotate(45deg);"></div>
      <div style="flex:1;max-width:80px;height:1px;background:linear-gradient(90deg,rgba(212,175,55,0.6),transparent);"></div>
    </div>

    <!-- Subtitle -->
    <p class="hero-subtitle max-w-2xl mx-auto mb-10">
      新竹海山花店。專營高階高腳花籃、新竹殯儀館花藝佈置、尊榮罐頭塔。<br class="hidden sm:block">
      24HR 專人極速部署，為您撐起最體面的告別。
    </p>

    <!-- CTA Buttons -->
    <div class="flex flex-col sm:flex-row gap-4 justify-center items-center">
      <a href="tel:0355227419" class="btn-primary">
        <i class="fas fa-phone-alt"></i>
        <span>立即撥打 (03) 522-7419</span>
      </a>
      <a href="https://line.me/R/ti/p/~haishanflorist" target="_blank" class="btn-outline">
        <i class="fab fa-line"></i>
        <span>LINE 專人急件諮詢</span>
      </a>
    </div>

    <!-- Trust stats -->
    <div class="flex flex-wrap justify-center gap-8 mt-16">
      <div style="text-align:center;">
        <div class="stat-number">30+</div>
        <div style="font-size:0.75rem;color:var(--text-muted);letter-spacing:0.15em;margin-top:0.25rem;">年在地深耕</div>
      </div>
      <div style="width:1px;height:50px;background:rgba(212,175,55,0.2);align-self:center;"></div>
      <div style="text-align:center;">
        <div class="stat-number">24H</div>
        <div style="font-size:0.75rem;color:var(--text-muted);letter-spacing:0.15em;margin-top:0.25rem;">全天候服務</div>
      </div>
      <div style="width:1px;height:50px;background:rgba(212,175,55,0.2);align-self:center;"></div>
      <div style="text-align:center;">
        <div class="stat-number">100%</div>
        <div style="font-size:0.75rem;color:var(--text-muted);letter-spacing:0.15em;margin-top:0.25rem;">現場拍照回傳</div>
      </div>
      <div style="width:1px;height:50px;background:rgba(212,175,55,0.2);align-self:center;display:none;" class="hidden sm:block"></div>
      <div style="text-align:center;" class="hidden sm:block">
        <div class="stat-number">千+</div>
        <div style="font-size:0.75rem;color:var(--text-muted);letter-spacing:0.15em;margin-top:0.25rem;">家屬信任選擇</div>
      </div>
    </div>
  </div>

  <!-- Scroll down indicator -->
  <a href="#products" class="scroll-indicator" style="text-decoration:none;color:rgba(212,175,55,0.6);">
    <span style="font-size:0.65rem;letter-spacing:0.25em;text-transform:uppercase;">Scroll</span>
    <i class="fas fa-chevron-down" style="font-size:0.75rem;"></i>
  </a>
</section>

<!-- Section separator -->
<div class="section-separator"></div>


<!-- ============================
     PRODUCTS SECTION
============================= -->
<section id="products" class="py-24">
  <div class="max-w-7xl mx-auto px-6">

    <!-- Section Header -->
    <div class="text-center mb-16">
      <div class="section-tag">Our Services</div>
      <h2 class="section-title">
        三大<span class="text-gold-gradient">尊榮服務</span>
      </h2>
      <div class="gold-line mt-5"></div>
      <p style="margin-top:1.5rem;color:var(--text-muted);font-size:0.9rem;letter-spacing:0.1em;max-width:500px;margin-left:auto;margin-right:auto;line-height:1.8;">
        嚴選頂級花材與一線品牌，每一份心意都由資深師傅親手呈現，不辜負家屬的每份囑託。
      </p>
    </div>

    <!-- Tabs -->
    <div style="display:flex;justify-content:center;border-bottom:1px solid rgba(255,255,255,0.07);margin-bottom:3rem;overflow-x:auto;">
      <button class="tab-btn active" onclick="switchTab(0, this)" id="tab-btn-0">
        <i class="fas fa-seedling" style="margin-right:0.5rem;font-size:0.85em;"></i>高腳花籃
      </button>
      <button class="tab-btn" onclick="switchTab(1, this)" id="tab-btn-1">
        <i class="fas fa-building" style="margin-right:0.5rem;font-size:0.85em;"></i>會場佈置
      </button>
      <button class="tab-btn" onclick="switchTab(2, this)" id="tab-btn-2">
        <i class="fas fa-layer-group" style="margin-right:0.5rem;font-size:0.85em;"></i>尊榮罐頭塔
      </button>
    </div>

    <!-- Tab Content 0: 高腳花籃 -->
    <div id="tab-0" class="tab-content active">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
        <!-- Card 1 -->
        <div class="product-card group">
          <div class="product-visual" style="height:320px;position:relative;overflow:hidden;">
            <img src="/static/images/basket-premium.jpg" alt="頂級莊嚴高腳花籃" style="width:100%;height:100%;object-fit:cover;object-position:center top;transition:transform 0.6s ease;" class="product-photo"/>
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(13,13,13,0.85) 0%,rgba(13,13,13,0.1) 50%,transparent 100%);"></div>
          </div>
          <div class="product-badge">Premium</div>
          <div style="padding:1.75rem;">
            <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.25em;text-transform:uppercase;margin-bottom:0.5rem;">高階款式</div>
            <h3 style="font-family:'Noto Serif TC',serif;font-size:1.2rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;">頂級莊嚴高腳花籃</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.8;margin-bottom:1.25rem;">嚴選頂級花材精心製作，花籃高聳挺拔、大方體面，搭配莊嚴緞帶與精印致意卡片，彰顯家屬與致意者的最高禮節。</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">莊嚴大器</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">挺拔高聳</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">緞帶致意</span>
            </div>
            <a href="tel:0355227419" class="btn-primary" style="width:100%;justify-content:center;font-size:0.85rem;padding:0.75rem;">
              <i class="fas fa-phone"></i> 立即洽詢
            </a>
          </div>
        </div>

        <!-- Card 2 -->
        <div class="product-card group" style="border-color:rgba(212,175,55,0.2);box-shadow:0 0 40px rgba(212,175,55,0.05);">
          <div class="product-visual" style="height:320px;position:relative;overflow:hidden;">
            <img src="/static/images/basket-royal.jpg" alt="尊榮豪華高腳花籃" style="width:100%;height:100%;object-fit:cover;object-position:center top;transition:transform 0.6s ease;" class="product-photo"/>
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(13,13,13,0.85) 0%,rgba(13,13,13,0.1) 50%,transparent 100%);"></div>
          </div>
          <div class="product-badge" style="background:rgba(212,175,55,0.25);border-color:rgba(212,175,55,0.6);">頂選</div>
          <div style="padding:1.75rem;">
            <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.25em;text-transform:uppercase;margin-bottom:0.5rem;">尊榮款式</div>
            <h3 style="font-family:'Noto Serif TC',serif;font-size:1.2rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;">尊榮豪華高腳花籃</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.8;margin-bottom:1.25rem;">金黃繁盛、氣勢磅礡，花籃體積宏大、飽滿豐盛，為公祭、告別式頭排最具份量之選，彰顯致意者對逝者家屬的最高敬重。</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.12);border:1px solid rgba(212,175,55,0.35);color:rgba(212,175,55,0.9);padding:0.2rem 0.6rem;letter-spacing:0.1em;">氣勢宏偉</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.12);border:1px solid rgba(212,175,55,0.35);color:rgba(212,175,55,0.9);padding:0.2rem 0.6rem;letter-spacing:0.1em;">豐盈飽滿</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.12);border:1px solid rgba(212,175,55,0.35);color:rgba(212,175,55,0.9);padding:0.2rem 0.6rem;letter-spacing:0.1em;">頂排首選</span>
            </div>
            <a href="tel:0355227419" class="btn-primary" style="width:100%;justify-content:center;font-size:0.85rem;padding:0.75rem;">
              <i class="fas fa-phone"></i> 立即洽詢
            </a>
          </div>
        </div>

        <!-- Card 3 -->
        <div class="product-card group">
          <div class="product-visual" style="height:320px;position:relative;overflow:hidden;">
            <img src="/static/images/basket-classic.jpg" alt="溫馨典雅高腳花籃" style="width:100%;height:100%;object-fit:cover;object-position:center top;transition:transform 0.6s ease;" class="product-photo"/>
            <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(13,13,13,0.85) 0%,rgba(13,13,13,0.1) 50%,transparent 100%);"></div>
          </div>
          <div class="product-badge">Classic</div>
          <div style="padding:1.75rem;">
            <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.25em;text-transform:uppercase;margin-bottom:0.5rem;">典雅款式</div>
            <h3 style="font-family:'Noto Serif TC',serif;font-size:1.2rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;">溫馨典雅高腳花籃</h3>
            <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.8;margin-bottom:1.25rem;">花型豐盈飽滿、色調溫婉細膩，適合表達溫柔深切的追思與哀慰之情，是家屬代表與同事友人致意的雅緻首選。</p>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;margin-bottom:1.5rem;">
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">溫婉典雅</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">清新秀麗</span>
              <span style="font-size:0.65rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.2rem 0.6rem;letter-spacing:0.1em;">雅緻首選</span>
            </div>
            <a href="tel:0355227419" class="btn-primary" style="width:100%;justify-content:center;font-size:0.85rem;padding:0.75rem;">
              <i class="fas fa-phone"></i> 立即洽詢
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Tab Content 1: 會場佈置 -->
    <div id="tab-1" class="tab-content">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <!-- Visual side -->
        <div style="position:relative;overflow:hidden;border:1px solid rgba(212,175,55,0.15);min-height:460px;">
          <img src="/static/images/venue-decoration.jpg" alt="莊嚴告別式會場花藝全套布置" style="width:100%;height:100%;min-height:460px;object-fit:cover;object-position:center;display:block;transition:transform 0.7s ease;"
            onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
          <!-- Golden overlay gradient -->
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(13,13,13,0.7) 0%,rgba(13,13,13,0.05) 60%,transparent 100%);pointer-events:none;"></div>
          <div style="position:absolute;inset:0;background:linear-gradient(to right,rgba(13,13,13,0.25) 0%,transparent 40%,transparent 60%,rgba(13,13,13,0.25) 100%);pointer-events:none;"></div>
          <!-- Gold border shimmer -->
          <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.6),transparent);"></div>
          <div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.4),transparent);"></div>
          <!-- Corner ornaments -->
          <div class="ornament-tl"></div>
          <div class="ornament-tr"></div>
          <div class="ornament-bl"></div>
          <div class="ornament-br"></div>
          <!-- Label badge -->
          <div style="position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);background:rgba(10,10,10,0.75);backdrop-filter:blur(8px);border:1px solid rgba(212,175,55,0.35);padding:0.4rem 1.25rem;white-space:nowrap;">
            <span style="font-size:0.65rem;color:rgba(212,175,55,0.85);letter-spacing:0.25em;">實際會場布置實景示範</span>
          </div>
        </div>

        <!-- Info side -->
        <div>
          <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.25em;text-transform:uppercase;margin-bottom:0.75rem;">Venue Decoration</div>
          <h3 style="font-family:'Noto Serif TC',serif;font-size:1.75rem;font-weight:700;color:#F5F5F7;margin-bottom:1rem;letter-spacing:0.1em;line-height:1.4;">
            全場一體化<br><span class="text-gold-gradient">莊嚴花藝佈置</span>
          </h3>
          <p style="color:var(--text-muted);font-size:0.875rem;line-height:1.9;margin-bottom:2rem;">從新竹市立殯儀館各廳別到私人禮廳、靈堂，量身規劃每吋空間的花海美學，讓遺照前後、兩側通道、祭桌周圍，每一角落皆散發莊嚴高貴的氣息。</p>
          <div style="display:flex;flex-direction:column;gap:1rem;margin-bottom:2rem;">
            <div style="display:flex;align-items:flex-start;gap:1rem;">
              <div style="width:32px;height:32px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.25);clip-path:polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);">
                <i class="fas fa-check" style="color:var(--gold);font-size:0.7rem;"></i>
              </div>
              <div>
                <div style="font-size:0.875rem;font-weight:600;color:#F5F5F7;margin-bottom:0.2rem;">新竹市立殯儀館各廳別</div>
                <div style="font-size:0.8rem;color:var(--text-muted);">熟悉殯儀館各廳空間配置，施工精準迅速</div>
              </div>
            </div>
            <div style="display:flex;align-items:flex-start;gap:1rem;">
              <div style="width:32px;height:32px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.25);clip-path:polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);">
                <i class="fas fa-check" style="color:var(--gold);font-size:0.7rem;"></i>
              </div>
              <div>
                <div style="font-size:0.875rem;font-weight:600;color:#F5F5F7;margin-bottom:0.2rem;">私人祭公祭禮廳量身規劃</div>
                <div style="font-size:0.8rem;color:var(--text-muted);">客製化空間佈局，打造獨一無二的告別場域</div>
              </div>
            </div>
            <div style="display:flex;align-items:flex-start;gap:1rem;">
              <div style="width:32px;height:32px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.25);clip-path:polygon(6px 0%,100% 0%,calc(100% - 6px) 100%,0% 100%);">
                <i class="fas fa-check" style="color:var(--gold);font-size:0.7rem;"></i>
              </div>
              <div>
                <div style="font-size:0.875rem;font-weight:600;color:#F5F5F7;margin-bottom:0.2rem;">溫馨靈堂一站式規劃</div>
                <div style="font-size:0.8rem;color:var(--text-muted);">居家靈堂全套花藝，溫馨肅穆兼備</div>
              </div>
            </div>
          </div>
          <a href="tel:0355227419" class="btn-primary">
            <i class="fas fa-phone"></i> 立即洽詢場地需求
          </a>
        </div>
      </div>
    </div>

    <!-- Tab Content 2: 罐頭塔 -->
    <div id="tab-2" class="tab-content">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
        <!-- Visual side -->
        <div style="position:relative;overflow:hidden;border:1px solid rgba(212,175,55,0.15);min-height:520px;">
          <img src="/static/images/can-tower.jpg" alt="尊榮罐頭塔奠儀布置" style="width:100%;height:100%;min-height:520px;object-fit:cover;object-position:center top;display:block;transition:transform 0.7s ease;"
            onmouseover="this.style.transform='scale(1.04)'" onmouseout="this.style.transform='scale(1)'" />
          <!-- Atmospheric overlays -->
          <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(13,13,13,0.65) 0%,rgba(13,13,13,0.05) 55%,transparent 100%);pointer-events:none;"></div>
          <div style="position:absolute;inset:0;background:linear-gradient(to right,rgba(13,13,13,0.2) 0%,transparent 35%,transparent 65%,rgba(13,13,13,0.2) 100%);pointer-events:none;"></div>
          <!-- Top gold shimmer -->
          <div style="position:absolute;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.7),transparent);"></div>
          <div style="position:absolute;bottom:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.5),transparent);"></div>
          <!-- Corner ornaments -->
          <div class="ornament-tl"></div>
          <div class="ornament-tr"></div>
          <div class="ornament-bl"></div>
          <div class="ornament-br"></div>
          <!-- Label badge -->
          <div style="position:absolute;bottom:1.5rem;left:50%;transform:translateX(-50%);background:rgba(10,10,10,0.75);backdrop-filter:blur(8px);border:1px solid rgba(212,175,55,0.35);padding:0.4rem 1.25rem;white-space:nowrap;">
            <span style="font-size:0.65rem;color:rgba(212,175,55,0.85);letter-spacing:0.25em;">尊榮奠儀罐頭塔實景展示</span>
          </div>
        </div>

        <!-- Info side -->
        <div>
          <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.25em;text-transform:uppercase;margin-bottom:0.75rem;">Ceremonial Tower</div>
          <h3 style="font-family:'Noto Serif TC',serif;font-size:1.75rem;font-weight:700;color:#F5F5F7;margin-bottom:1rem;letter-spacing:0.1em;line-height:1.4;">
            恪守傳統<br><span class="text-gold-gradient">尊榮罐頭塔布置</span>
          </h3>
          <p style="color:var(--text-muted);font-size:0.875rem;line-height:1.9;margin-bottom:1.5rem;">精選台灣一線高品質大廠名產飲料食品，包含黑松沙士、維他露P等家喻戶曉之品牌，排列嚴謹整齊、氣勢宏偉壯觀，恪守傳統奠儀最高禮節，彰顯致意者對逝者家屬的隆重尊重。</p>
          <!-- Featured brands -->
          <div style="margin-bottom:2rem;">
            <div style="font-size:0.7rem;color:var(--gold);letter-spacing:0.15em;margin-bottom:0.75rem;">精選一線台灣名牌</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.5rem;">
              <span style="font-size:0.8rem;background:rgba(30,50,80,0.5);border:1px solid rgba(100,150,200,0.3);color:rgba(180,200,255,0.8);padding:0.3rem 0.75rem;border-radius:2px;">黑松沙士</span>
              <span style="font-size:0.8rem;background:rgba(60,20,20,0.5);border:1px solid rgba(200,80,80,0.3);color:rgba(255,200,200,0.8);padding:0.3rem 0.75rem;border-radius:2px;">維他露P</span>
              <span style="font-size:0.8rem;background:rgba(20,50,30,0.5);border:1px solid rgba(80,180,100,0.3);color:rgba(180,255,200,0.8);padding:0.3rem 0.75rem;border-radius:2px;">御茶園</span>
              <span style="font-size:0.8rem;background:rgba(50,30,10,0.5);border:1px solid rgba(200,150,50,0.3);color:rgba(255,220,150,0.8);padding:0.3rem 0.75rem;border-radius:2px;">統一系列</span>
              <span style="font-size:0.8rem;background:rgba(20,25,60,0.5);border:1px solid rgba(80,100,220,0.3);color:rgba(180,200,255,0.8);padding:0.3rem 0.75rem;border-radius:2px;">光泉系列</span>
              <span style="font-size:0.8rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.3rem 0.75rem;border-radius:2px;">更多指定品牌</span>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:0.75rem;margin-bottom:2rem;">
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <i class="fas fa-check-circle" style="color:var(--gold);font-size:0.875rem;"></i>
              <span style="font-size:0.875rem;color:rgba(245,245,247,0.8);">排列嚴謹、氣勢宏偉，結構穩固安全</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <i class="fas fa-check-circle" style="color:var(--gold);font-size:0.875rem;"></i>
              <span style="font-size:0.875rem;color:rgba(245,245,247,0.8);">指定品牌採購，確保品質一線保證</span>
            </div>
            <div style="display:flex;align-items:center;gap:0.75rem;">
              <i class="fas fa-check-circle" style="color:var(--gold);font-size:0.875rem;"></i>
              <span style="font-size:0.875rem;color:rgba(245,245,247,0.8);">附贈金字緞帶致意牌，彰顯禮節隆重</span>
            </div>
          </div>
          <a href="tel:0355227419" class="btn-primary">
            <i class="fas fa-phone"></i> 立即洽詢塔型款式
          </a>
        </div>
      </div>
    </div>

  </div>
</section>

<div class="section-separator"></div>

<!-- ============================
     ADVANTAGES SECTION
============================= -->
<section id="advantages" class="py-24">
  <div class="max-w-7xl mx-auto px-6">

    <div class="text-center mb-16">
      <div class="section-tag">Our Promise</div>
      <h2 class="section-title">
        海山三大<span class="text-gold-gradient">服務承諾</span>
      </h2>
      <div class="gold-line mt-5"></div>
      <p style="margin-top:1.5rem;color:var(--text-muted);font-size:0.9rem;letter-spacing:0.1em;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.8;">
        三十年如一日，以最高規格的職人精神，守護每一場莊嚴的告別。
      </p>
    </div>

    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
      <!-- Advantage 1 -->
      <div class="advantage-card">
        <div class="advantage-number">01</div>
        <div class="advantage-icon-wrap">
          <i class="fas fa-truck-fast" style="color:var(--gold);font-size:1.25rem;"></i>
        </div>
        <h3 style="font-family:'Noto Serif TC',serif;font-size:1.1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;line-height:1.4;">新竹在地<br>24H 極速派送</h3>
        <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.85;">
          專屬配送車隊直達新竹市立殯儀館及各大禮廳，急件不加價、精準送達、現場拍照回傳家屬，讓身在外地的家人也能第一時間安心確認。
        </p>
        <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(212,175,55,0.1);font-size:0.75rem;color:rgba(212,175,55,0.7);letter-spacing:0.1em;">
          <i class="fas fa-map-marker-alt" style="margin-right:0.35rem;"></i>
          新竹市立殯儀館 · 各大禮廳 · 全台聯營
        </div>
      </div>

      <!-- Advantage 2 -->
      <div class="advantage-card" style="border-color:rgba(212,175,55,0.2);">
        <div class="advantage-number">02</div>
        <div class="advantage-icon-wrap" style="background:rgba(212,175,55,0.12);border-color:rgba(212,175,55,0.35);">
          <i class="fas fa-file-alt" style="color:var(--gold);font-size:1.25rem;"></i>
        </div>
        <h3 style="font-family:'Noto Serif TC',serif;font-size:1.1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;line-height:1.4;">訃聞代核<br>卡片精準列印</h3>
        <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.85;">
          提供訃聞後，由專人細心核對廳別、抬頭、敬致方式，免費列印莊嚴致意緞帶與精美卡片，確保每個字每個名字都正確無誤，杜絕失禮之憾。
        </p>
        <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(212,175,55,0.12);font-size:0.75rem;color:rgba(212,175,55,0.7);letter-spacing:0.1em;">
          <i class="fas fa-print" style="margin-right:0.35rem;"></i>
          緞帶 · 卡片 · 奠儀名稱 · 廳別核對
        </div>
      </div>

      <!-- Advantage 3 -->
      <div class="advantage-card">
        <div class="advantage-number">03</div>
        <div class="advantage-icon-wrap">
          <i class="fas fa-award" style="color:var(--gold);font-size:1.25rem;"></i>
        </div>
        <h3 style="font-family:'Noto Serif TC',serif;font-size:1.1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.75rem;letter-spacing:0.08em;line-height:1.4;">職人級<br>嚴謹施工保障</h3>
        <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.85;">
          由經驗豐富的資深師傅現場對齊佈置，對結構穩定性嚴格把關，確保高腳花籃挺立不傾、罐頭塔穩固不倒，視覺絕對體面，家屬零後顧之憂。
        </p>
        <div style="margin-top:1.5rem;padding-top:1.25rem;border-top:1px solid rgba(212,175,55,0.1);font-size:0.75rem;color:rgba(212,175,55,0.7);letter-spacing:0.1em;">
          <i class="fas fa-shield-alt" style="margin-right:0.35rem;"></i>
          資深師傅 · 現場施工 · 結構穩固保證
        </div>
      </div>
    </div>

  </div>
</section>

<div class="section-separator"></div>

<!-- ============================
     PROCESS SECTION
============================= -->
<section id="process" class="py-24">
  <div class="max-w-6xl mx-auto px-6">

    <div class="text-center mb-16">
      <div class="section-tag">How It Works</div>
      <h2 class="section-title">
        四步驟<span class="text-gold-gradient">安心訂購流程</span>
      </h2>
      <div class="gold-line mt-5"></div>
      <p style="margin-top:1.5rem;color:var(--text-muted);font-size:0.9rem;letter-spacing:0.1em;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.8;">
        從確認到完成布置，全程透明清晰，讓家屬在最難熬的時刻，擁有最安心的依靠。
      </p>
    </div>

    <!-- Steps desktop -->
    <div class="hidden md:flex items-start justify-between gap-4 relative mb-16">
      <!-- Step 1 -->
      <div class="process-step">
        <div class="process-line"></div>
        <div class="process-number">1</div>
        <div style="margin-top:1.5rem;text-align:center;">
          <div style="width:56px;height:56px;background:rgba(22,22,22,0.8);border:1px solid rgba(212,175,55,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);">
            <i class="fas fa-search" style="color:var(--gold);font-size:1.125rem;"></i>
          </div>
          <h4 style="font-family:'Noto Serif TC',serif;font-size:0.95rem;font-weight:700;color:#F5F5F7;margin-bottom:0.5rem;letter-spacing:0.05em;">線上選定款式</h4>
          <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.7;max-width:160px;margin:0 auto;">瀏覽花籃、會場佈置與罐頭塔款式，確認規格與數量。</p>
        </div>
      </div>

      <!-- Step 2 -->
      <div class="process-step">
        <div class="process-line"></div>
        <div class="process-number">2</div>
        <div style="margin-top:1.5rem;text-align:center;">
          <div style="width:56px;height:56px;background:rgba(22,22,22,0.8);border:1px solid rgba(212,175,55,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);">
            <i class="fas fa-file-invoice" style="color:var(--gold);font-size:1.125rem;"></i>
          </div>
          <h4 style="font-family:'Noto Serif TC',serif;font-size:0.95rem;font-weight:700;color:#F5F5F7;margin-bottom:0.5rem;letter-spacing:0.05em;">提供訃聞資料</h4>
          <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.7;max-width:160px;margin:0 auto;">提供訃聞或時間、廳別等相關資訊，供專人核對確認。</p>
        </div>
      </div>

      <!-- Step 3 -->
      <div class="process-step">
        <div class="process-line"></div>
        <div class="process-number">3</div>
        <div style="margin-top:1.5rem;text-align:center;">
          <div style="width:56px;height:56px;background:rgba(22,22,22,0.8);border:1px solid rgba(212,175,55,0.15);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);">
            <i class="fas fa-hands" style="color:var(--gold);font-size:1.125rem;"></i>
          </div>
          <h4 style="font-family:'Noto Serif TC',serif;font-size:0.95rem;font-weight:700;color:#F5F5F7;margin-bottom:0.5rem;letter-spacing:0.05em;">專人核對製作</h4>
          <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.7;max-width:160px;margin:0 auto;">資深師傅依據資料精心製作，緞帶卡片同步列印核對完畢。</p>
        </div>
      </div>

      <!-- Step 4 -->
      <div class="process-step">
        <div class="process-number" style="background:linear-gradient(135deg,#D4AF37,#B8960C);color:#0D0D0D;box-shadow:0 0 30px rgba(212,175,55,0.3);">4</div>
        <div style="margin-top:1.5rem;text-align:center;">
          <div style="width:56px;height:56px;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.3);display:flex;align-items:center;justify-content:center;margin:0 auto 1rem;clip-path:polygon(8px 0%,100% 0%,calc(100% - 8px) 100%,0% 100%);">
            <i class="fas fa-camera" style="color:var(--gold);font-size:1.125rem;"></i>
          </div>
          <h4 style="font-family:'Noto Serif TC',serif;font-size:0.95rem;font-weight:700;color:var(--gold);margin-bottom:0.5rem;letter-spacing:0.05em;">現場拍照回傳</h4>
          <p style="font-size:0.78rem;color:var(--text-muted);line-height:1.7;max-width:160px;margin:0 auto;">布置完成現場實拍，立即回傳家屬確認，讓您 100% 放心。</p>
        </div>
      </div>
    </div>

    <!-- Steps mobile -->
    <div class="md:hidden flex flex-col gap-8 mb-16">
      <div style="display:flex;align-items:flex-start;gap:1.5rem;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:0;">
          <div class="process-number" style="width:48px;height:48px;font-size:1.2rem;">1</div>
          <div style="width:1px;flex:1;min-height:60px;background:linear-gradient(to bottom,rgba(212,175,55,0.4),rgba(212,175,55,0.05));margin-top:8px;"></div>
        </div>
        <div style="padding-top:0.5rem;">
          <h4 style="font-family:'Noto Serif TC',serif;font-size:1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.4rem;">線上選定款式</h4>
          <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.7;">瀏覽花籃、會場佈置與罐頭塔款式，確認規格與數量</p>
        </div>
      </div>
      <div style="display:flex;align-items:flex-start;gap:1.5rem;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:0;">
          <div class="process-number" style="width:48px;height:48px;font-size:1.2rem;">2</div>
          <div style="width:1px;flex:1;min-height:60px;background:linear-gradient(to bottom,rgba(212,175,55,0.4),rgba(212,175,55,0.05));margin-top:8px;"></div>
        </div>
        <div style="padding-top:0.5rem;">
          <h4 style="font-family:'Noto Serif TC',serif;font-size:1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.4rem;">提供訃聞資料</h4>
          <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.7;">提供訃聞或時間、廳別等相關資訊，供專人核對確認</p>
        </div>
      </div>
      <div style="display:flex;align-items:flex-start;gap:1.5rem;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:0;">
          <div class="process-number" style="width:48px;height:48px;font-size:1.2rem;">3</div>
          <div style="width:1px;flex:1;min-height:60px;background:linear-gradient(to bottom,rgba(212,175,55,0.4),rgba(212,175,55,0.05));margin-top:8px;"></div>
        </div>
        <div style="padding-top:0.5rem;">
          <h4 style="font-family:'Noto Serif TC',serif;font-size:1rem;font-weight:700;color:#F5F5F7;margin-bottom:0.4rem;">專人核對製作</h4>
          <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.7;">資深師傅依據資料精心製作，緞帶卡片同步列印核對完畢</p>
        </div>
      </div>
      <div style="display:flex;align-items:flex-start;gap:1.5rem;">
        <div style="display:flex;flex-direction:column;align-items:center;">
          <div class="process-number" style="width:48px;height:48px;font-size:1.2rem;background:linear-gradient(135deg,#D4AF37,#B8960C);color:#0D0D0D;box-shadow:0 0 20px rgba(212,175,55,0.3);">4</div>
        </div>
        <div style="padding-top:0.5rem;">
          <h4 style="font-family:'Noto Serif TC',serif;font-size:1rem;font-weight:700;color:var(--gold);margin-bottom:0.4rem;">現場拍照回傳</h4>
          <p style="font-size:0.82rem;color:var(--text-muted);line-height:1.7;">布置完成現場實拍，立即回傳家屬確認，讓您 100% 放心</p>
        </div>
      </div>
    </div>

    <!-- Guarantee banner -->
    <div style="background:linear-gradient(135deg,rgba(212,175,55,0.06),rgba(212,175,55,0.02));border:1px solid rgba(212,175,55,0.18);padding:2rem 2.5rem;text-align:center;position:relative;overflow:hidden;">
      <div style="position:absolute;top:0;left:0;right:0;height:1px;background:linear-gradient(90deg,transparent,rgba(212,175,55,0.5),transparent);"></div>
      <div class="ornament-tl" style="width:24px;height:24px;"></div>
      <div class="ornament-tr" style="width:24px;height:24px;"></div>
      <div class="ornament-bl" style="width:24px;height:24px;"></div>
      <div class="ornament-br" style="width:24px;height:24px;"></div>
      <div style="font-size:0.65rem;color:var(--gold);letter-spacing:0.3em;text-transform:uppercase;margin-bottom:0.75rem;">Our Guarantee</div>
      <p style="font-family:'Noto Serif TC',serif;font-size:clamp(1rem,2.5vw,1.375rem);color:#F5F5F7;letter-spacing:0.1em;font-weight:500;">
        「每一份訂單，皆是對逝者的莊嚴承諾」<br>
        <span style="font-size:0.85em;color:var(--text-muted);font-family:'Noto Sans TC',sans-serif;font-weight:400;">海山花店以最高規格，守護每一場難忘的告別。</span>
      </p>
    </div>

  </div>
</section>

<div class="section-separator"></div>

<!-- ============================
     CONTACT SECTION
============================= -->
<section id="contact" class="py-24">
  <div class="max-w-6xl mx-auto px-6">

    <div class="text-center mb-16">
      <div class="section-tag">Contact Us</div>
      <h2 class="section-title">
        立即<span class="text-gold-gradient">聯絡我們</span>
      </h2>
      <div class="gold-line mt-5"></div>
      <p style="margin-top:1.5rem;color:var(--text-muted);font-size:0.9rem;letter-spacing:0.1em;max-width:480px;margin-left:auto;margin-right:auto;line-height:1.8;">
        無論急件、代訂、或特殊需求，一通電話，我們立刻為您服務。
      </p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <!-- Left: Phone hero -->
      <div>
        <div style="margin-bottom:2.5rem;">
          <div style="font-size:0.7rem;color:var(--gold);letter-spacing:0.25em;margin-bottom:0.75rem;text-transform:uppercase;">24H 緊急聯絡</div>
          <a href="tel:0355227419" style="text-decoration:none;display:block;" class="phone-display">
            (03) 522-7419
          </a>
          <div style="font-size:0.8rem;color:var(--text-muted);margin-top:0.5rem;letter-spacing:0.05em;">全天候接聽 · 急件不加費</div>
        </div>

        <!-- CTA Buttons group -->
        <div style="display:flex;flex-direction:column;gap:0.875rem;margin-bottom:2.5rem;">
          <a href="tel:0355227419" class="btn-primary" style="justify-content:center;">
            <i class="fas fa-phone-alt"></i>
            <span>立即撥打電話</span>
          </a>
          <a href="https://line.me/R/ti/p/~haishanflorist" target="_blank" class="btn-outline" style="justify-content:center;">
            <i class="fab fa-line"></i>
            <span>LINE 加好友急件諮詢</span>
          </a>
        </div>

        <!-- Trust badges -->
        <div style="display:flex;flex-wrap:wrap;gap:1rem;">
          <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.75rem;color:rgba(245,245,247,0.6);">
            <i class="fas fa-shield-alt" style="color:var(--gold);"></i>
            <span>30年在地信譽</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.75rem;color:rgba(245,245,247,0.6);">
            <i class="fas fa-clock" style="color:var(--gold);"></i>
            <span>24H 服務不休息</span>
          </div>
          <div style="display:flex;align-items:center;gap:0.5rem;font-size:0.75rem;color:rgba(245,245,247,0.6);">
            <i class="fas fa-camera" style="color:var(--gold);"></i>
            <span>全程拍照回報</span>
          </div>
        </div>
      </div>

      <!-- Right: Contact details -->
      <div style="display:flex;flex-direction:column;gap:1rem;">
        <!-- Address -->
        <div class="contact-item">
          <div class="contact-icon">
            <i class="fas fa-map-marker-alt" style="color:var(--gold);font-size:1rem;"></i>
          </div>
          <div>
            <div style="font-size:0.7rem;color:var(--gold);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.35rem;">店舖地址</div>
            <div style="font-size:0.9rem;color:#F5F5F7;font-weight:500;margin-bottom:0.2rem;">新竹市北區西門街272巷6號</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">海山花店 · Hai Shan Florist</div>
          </div>
        </div>

        <!-- Service area -->
        <div class="contact-item">
          <div class="contact-icon">
            <i class="fas fa-map" style="color:var(--gold);font-size:1rem;"></i>
          </div>
          <div>
            <div style="font-size:0.7rem;color:var(--gold);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.35rem;">主要服務範圍</div>
            <div style="font-size:0.9rem;color:#F5F5F7;font-weight:500;margin-bottom:0.35rem;">新竹地區為主 · 全台可聯營派送</div>
            <div style="display:flex;flex-wrap:wrap;gap:0.4rem;margin-top:0.5rem;">
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.15rem 0.5rem;">新竹市立殯儀館</span>
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.15rem 0.5rem;">竹北</span>
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.15rem 0.5rem;">竹東</span>
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.15rem 0.5rem;">新豐</span>
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.08);border:1px solid rgba(212,175,55,0.2);color:rgba(212,175,55,0.8);padding:0.15rem 0.5rem;">湖口</span>
              <span style="font-size:0.7rem;background:rgba(212,175,55,0.06);border:1px solid rgba(212,175,55,0.15);color:rgba(212,175,55,0.6);padding:0.15rem 0.5rem;">全台聯營</span>
            </div>
          </div>
        </div>

        <!-- LINE -->
        <div class="contact-item">
          <div class="contact-icon" style="background:rgba(6,199,85,0.1);border-color:rgba(6,199,85,0.25);">
            <i class="fab fa-line" style="color:#06C755;font-size:1.1rem;"></i>
          </div>
          <div>
            <div style="font-size:0.7rem;color:#06C755;letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.35rem;">LINE 官方諮詢</div>
            <div style="font-size:0.9rem;color:#F5F5F7;font-weight:500;margin-bottom:0.2rem;">加 LINE 急件傳訃聞最方便</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">傳送圖片 · 即時確認 · 快速報價</div>
          </div>
        </div>

        <!-- Hours -->
        <div class="contact-item">
          <div class="contact-icon">
            <i class="fas fa-clock" style="color:var(--gold);font-size:1rem;"></i>
          </div>
          <div>
            <div style="font-size:0.7rem;color:var(--gold);letter-spacing:0.15em;text-transform:uppercase;margin-bottom:0.35rem;">服務時間</div>
            <div style="font-size:0.9rem;color:#F5F5F7;font-weight:500;margin-bottom:0.2rem;">24 小時全天候服務</div>
            <div style="font-size:0.78rem;color:var(--text-muted);">節假日不休 · 深夜急件接單</div>
          </div>
        </div>
      </div>
    </div>

  </div>
</section>

<!-- ============================
     FOOTER
============================= -->
<footer class="py-10">
  <div class="max-w-7xl mx-auto px-6">
    <div class="flex flex-col md:flex-row items-center justify-between gap-6">
      <!-- Logo -->
      <div class="flex items-center gap-3">
        <div style="width:32px;height:32px;background:linear-gradient(135deg,#D4AF37,#A88A20);clip-path:polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%);display:flex;align-items:center;justify-content:center;">
          <span style="font-family:'Noto Serif TC',serif;font-size:0.7rem;font-weight:900;color:#0D0D0D;">海</span>
        </div>
        <div>
          <div style="font-family:'Noto Serif TC',serif;font-size:0.9rem;font-weight:700;color:rgba(245,245,247,0.7);letter-spacing:0.15em;">海山花店</div>
          <div style="font-size:0.55rem;color:rgba(212,175,55,0.5);letter-spacing:0.2em;text-transform:uppercase;">HAI SHAN FLORIST</div>
        </div>
      </div>

      <!-- Center -->
      <div style="text-align:center;">
        <div style="font-size:0.78rem;color:rgba(245,245,247,0.4);letter-spacing:0.05em;">
          新竹市北區西門街272巷6號 ·
          <a href="tel:0355227419" style="color:rgba(212,175,55,0.6);text-decoration:none;">(03) 522-7419</a>
        </div>
        <div style="font-size:0.65rem;color:rgba(245,245,247,0.25);margin-top:0.35rem;letter-spacing:0.08em;">
          © 2024 海山花店. 版權所有 · 莊嚴服務每一場告別
        </div>
      </div>

      <!-- Right -->
      <div style="display:flex;gap:1rem;align-items:center;">
        <a href="tel:0355227419" style="width:36px;height:36px;background:rgba(212,175,55,0.1);border:1px solid rgba(212,175,55,0.2);display:flex;align-items:center;justify-content:center;border-radius:50%;color:var(--gold);font-size:0.85rem;text-decoration:none;transition:all 0.3s;" onmouseover="this.style.background='rgba(212,175,55,0.2)'" onmouseout="this.style.background='rgba(212,175,55,0.1)'">
          <i class="fas fa-phone"></i>
        </a>
        <a href="https://line.me/R/ti/p/~haishanflorist" target="_blank" style="width:36px;height:36px;background:rgba(6,199,85,0.1);border:1px solid rgba(6,199,85,0.2);display:flex;align-items:center;justify-content:center;border-radius:50%;color:#06C755;font-size:0.85rem;text-decoration:none;transition:all 0.3s;" onmouseover="this.style.background='rgba(6,199,85,0.2)'" onmouseout="this.style.background='rgba(6,199,85,0.1)'">
          <i class="fab fa-line"></i>
        </a>
      </div>
    </div>
  </div>
</footer>

<!-- ============================
     FLOATING CTA
============================= -->
<div id="float-cta">
  <div style="position:relative;display:flex;align-items:center;gap:0.5rem;" onmouseenter="document.getElementById('phone-label').style.opacity='1';document.getElementById('phone-label').style.transform='translateX(0)';" onmouseleave="document.getElementById('phone-label').style.opacity='0';document.getElementById('phone-label').style.transform='translateX(10px)';">
    <div id="phone-label" style="position:absolute;right:60px;background:rgba(10,10,10,0.9);border:1px solid rgba(212,175,55,0.3);color:var(--gold);font-size:0.75rem;white-space:nowrap;padding:0.4rem 0.75rem;letter-spacing:0.05em;opacity:0;transform:translateX(10px);transition:all 0.3s;pointer-events:none;">(03) 522-7419</div>
    <a href="tel:0355227419" class="float-btn float-btn-phone" title="立即撥打">
      <i class="fas fa-phone"></i>
    </a>
  </div>
  <div style="position:relative;display:flex;align-items:center;gap:0.5rem;" onmouseenter="document.getElementById('line-label').style.opacity='1';document.getElementById('line-label').style.transform='translateX(0)';" onmouseleave="document.getElementById('line-label').style.opacity='0';document.getElementById('line-label').style.transform='translateX(10px)';">
    <div id="line-label" style="position:absolute;right:60px;background:rgba(10,10,10,0.9);border:1px solid rgba(6,199,85,0.3);color:#06C755;font-size:0.75rem;white-space:nowrap;padding:0.4rem 0.75rem;letter-spacing:0.05em;opacity:0;transform:translateX(10px);transition:all 0.3s;pointer-events:none;">LINE 急件諮詢</div>
    <a href="https://line.me/R/ti/p/~haishanflorist" target="_blank" class="float-btn float-btn-line" title="LINE諮詢">
      <i class="fab fa-line"></i>
    </a>
  </div>
</div>

<script>
  // Navbar scroll effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Floating CTA visibility
    const floatCta = document.getElementById('float-cta');
    if (window.scrollY > 400) {
      floatCta.classList.add('visible');
    } else {
      floatCta.classList.remove('visible');
    }
  });

  // Mobile menu toggle
  function toggleMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('open');
    document.body.style.overflow = menu.classList.contains('open') ? 'hidden' : '';
  }

  // Tab switching
  function switchTab(index, btn) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));

    // Show selected
    document.getElementById('tab-' + index).classList.add('active');
    btn.classList.add('active');
  }

  // Intersection Observer for subtle reveal animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Apply to advantage cards and process steps
  document.querySelectorAll('.advantage-card, .process-step, .product-card').forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = \`opacity 0.6s ease \${i * 0.12}s, transform 0.6s ease \${i * 0.12}s\`;
    observer.observe(el);
  });
</script>
</body>
</html>`)
})

export default app
