# Genius-Retard
You Forget A Thousand Things Everyday Make Sure This Is One of Em"
<!DOCTYPE html>
<html lang="en" class="dark scroll-smooth">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GENIUS RETARD // THOUSAND THINGS OVERSIZED TEE</title>
  <script src="https://cdn.tailwindcss.com"></script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@600;700;800&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&display=swap" rel="stylesheet">
  <script>
    tailwind.config = {
      darkMode: 'class',
      theme: {
        extend: {
          colors: {
            obsidian: '#070709',
            charcoal: '#0e0e12',
            surface: '#14141a',
            surfaceHover: '#1b1b24',
            gold: '#d4af37',
            goldLight: '#ebd075',
            champagne: '#e5d3a3',
            crimson: '#8b1e24',
            hudLine: 'rgba(212, 175, 55, 0.22)'
          },
          fontFamily: {
            display: ['Cinzel', 'Georgia', 'serif'],
            sans: ['Inter', 'system-ui', 'sans-serif'],
            mono: ['JetBrains Mono', 'monospace']
          }
        }
      }
    };
  </script>
  <style>
    /* Custom editorial styling, subtle grain, and interactive loupe polish */
    body {
      background-color: #070709;
      color: #f4f3ef;
      font-family: 'Inter', system-ui, sans-serif;
      overflow-x: hidden;
    }

    .bg-noise {
      background-image: radial-gradient(rgba(212, 175, 55, 0.06) 1px, transparent 0);
      background-size: 26px 26px;
    }

    .gold-gradient-text {
      background: linear-gradient(125deg, #f3e2aa 0%, #d4af37 45%, #a8821d 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .gold-border-glow {
      box-shadow: 0 0 0 1px rgba(212, 175, 55, 0.28), 0 18px 45px -15px rgba(0, 0, 0, 0.85);
    }

    .hud-bracket {
      position: relative;
    }
    .hud-bracket::before,
    .hud-bracket::after {
      content: '';
      position: absolute;
      width: 12px;
      height: 12px;
      border-color: rgba(212, 175, 55, 0.65);
      pointer-events: none;
    }
    .hud-bracket::before {
      top: -1px;
      left: -1px;
      border-top-width: 2px;
      border-left-width: 2px;
    }
    .hud-bracket::after {
      bottom: -1px;
      right: -1px;
      border-bottom-width: 2px;
      border-right-width: 2px;
    }

    /* Magnifier lens styling */
    #loupe-lens {
      pointer-events: none;
      position: absolute;
      width: 170px;
      height: 170px;
      border-radius: 9999px;
      border: 2px solid #d4af37;
      box-shadow: 0 0 0 2px rgba(7, 7, 9, 0.85), 0 14px 35px rgba(0, 0, 0, 0.85), inset 0 0 25px rgba(212, 175, 55, 0.2);
      background-repeat: no-repeat;
      transform: translate(-50%, -50%);
      z-index: 30;
      display: none;
    }

    /* Custom subtle scrollbar */
    ::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    ::-webkit-scrollbar-track {
      background: #070709;
    }
    ::-webkit-scrollbar-thumb {
      background: #24242f;
      border-radius: 4px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #d4af37;
    }
  </style>
</head>
<body class="bg-obsidian text-stone-100 antialiased selection:bg-gold/30 selection:text-goldLight">

  <!-- Scroll Telemetry Progress Bar -->
  <div class="fixed top-0 left-0 right-0 z-50 h-[2px] bg-white/5">
    <div id="scroll-progress" class="h-full w-0 bg-gradient-to-r from-amber-700 via-gold to-goldLight transition-[width] duration-75"></div>
  </div>

  <!-- Top Navigation Bar -->
  <header class="sticky top-0 z-40 border-b border-white/10 bg-obsidian/90 backdrop-blur-md">
    <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
      <!-- Brand Mark -->
      <a href="#top" class="group flex items-center gap-3 rounded-lg focus:outline-none">
        <div class="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/40 bg-surface font-mono text-xs font-semibold text-gold transition group-hover:border-gold group-hover:bg-gold/10">
          GR
        </div>
        <div class="leading-tight">
          <div class="font-display text-sm font-bold tracking-[0.16em] text-white sm:text-base">
            GENIUS RETARD
          </div>
          <div class="font-mono text-[10px] tracking-[0.2em] text-gold/80">
            // 001 FLAGSHIP
          </div>
        </div>
      </a>

      <!-- Desktop Anchor Navigation -->
      <nav class="hidden items-center gap-6 font-mono text-xs tracking-[0.14em] text-stone-300 lg:flex" aria-label="Primary Navigation">
        <a href="#story" class="rounded py-1 transition hover:text-gold">THE STORY</a>
        <a href="#details" class="rounded py-1 transition hover:text-gold">DETAILS</a>
        <a href="#fit-specs" class="rounded py-1 transition hover:text-gold">FIT &amp; SPECS</a>
        <a href="#reviews" class="rounded py-1 transition hover:text-gold">REVIEWS</a>
        <a href="#drop-list" class="rounded py-1 transition hover:text-gold">DROP LIST</a>
      </nav>

      <!-- Action Controls: Acquire + Cart Drawer Trigger -->
      <div class="flex items-center gap-2.5 sm:gap-3">
        <button
          type="button"
          onclick="scrollToPurchase()"
          class="hidden rounded-lg border border-gold/50 bg-gold/10 px-3.5 py-2 font-mono text-xs font-semibold tracking-wider text-goldLight transition hover:border-gold hover:bg-gold hover:text-obsidian sm:inline-flex"
        >
          ACQUIRE THE TEE
        </button>

        <button
          type="button"
          id="open-cart-btn"
          onclick="toggleCartDrawer(true)"
          aria-label="Open Cart Drawer"
          class="relative inline-flex items-center gap-2 rounded-lg border border-white/15 bg-surface px-3.5 py-2 font-mono text-xs font-medium text-white transition hover:border-gold/60 hover:bg-surfaceHover"
        >
          <svg class="h-4 w-4 text-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
            <path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <span>BAG</span>
          <span id="cart-count-badge" class="inline-flex h-5 min-w-[20px] items-center justify-center rounded-full bg-gold px-1.5 font-mono text-[11px] font-bold text-obsidian">
            0
          </span>
        </button>
      </div>
    </div>
  </header>

  <main id="top">
    <!-- =====================================================================
         SECTION 1: DRAMATIC FULL-BLEED HERO
         ===================================================================== -->
    <section class="relative overflow-hidden border-b border-white/10 bg-noise">
      <!-- Ambient Radial Glows -->
      <div class="pointer-events-none absolute -top-24 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-gold/10 blur-[130px]"></div>
      <div class="pointer-events-none absolute bottom-0 right-0 h-[360px] w-[420px] rounded-full bg-crimson/20 blur-[120px]"></div>

      <div class="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-20">
        <div class="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <!-- Left Column: Brand Telemetry, Campaign Headline, Copy & CTAs -->
          <div class="space-y-6 lg:col-span-6">
            <div class="inline-flex flex-wrap items-center gap-2 rounded-full border border-gold/30 bg-surface/90 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.16em] text-champagne">
              <span class="h-2 w-2 rounded-full bg-gold animate-pulse"></span>
              <span>SOLE FLAGSHIP RELEASE</span>
              <span class="text-white/25">|</span>
              <span class="text-gold">GENIUS RETARD</span>
            </div>

            <div class="space-y-3">
              <p class="font-mono text-xs tracking-[0.22em] text-stone-400">
                THOUSAND THINGS OVERSIZED TEE
              </p>
              <h1 class="font-display text-4xl font-extrabold leading-[1.04] tracking-tight text-white sm:text-5xl xl:text-6xl">
                ONE MIND.<br />
                <span class="gold-gradient-text">A THOUSAND THINGS.</span>
              </h1>
            </div>

            <div class="space-y-3.5 border-l-2 border-gold/50 pl-4 text-base leading-relaxed text-stone-300 sm:text-[17px]">
              <p>
                Your mind never clocks out. A thousand thoughts, a thousand directions, and absolutely no interest in thinking like everybody else.
              </p>
              <p>
                For the overthinkers, the outsiders, and the ones building something different.
              </p>
              <p class="font-mono text-xs font-semibold tracking-[0.2em] text-goldLight sm:text-sm">
                THOUSAND THINGS. ONE STATEMENT.
              </p>
            </div>

            <!-- Primary & Secondary CTAs -->
            <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center">
              <button
                type="button"
                onclick="scrollToPurchase()"
                class="hud-bracket inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-goldLight via-gold to-amber-600 px-6 py-4 font-mono text-xs font-bold tracking-[0.18em] text-obsidian shadow-lg shadow-gold/15 transition hover:brightness-110 active:scale-[0.99]"
              >
                <span>ACQUIRE THE TEE</span>
                <span aria-hidden="true">→</span>
              </button>

              <a
                href="#story"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-surface/80 px-6 py-4 font-mono text-xs font-semibold tracking-[0.18em] text-stone-100 transition hover:border-gold/60 hover:bg-surfaceHover hover:text-goldLight"
              >
                <span>DISCOVER THE STORY</span>
              </a>
            </div>

            <!-- Live Price & Printful Mapping Strip -->
            <div class="grid grid-cols-2 gap-3 rounded-xl border border-white/10 bg-charcoal/90 p-3.5 sm:grid-cols-4">
              <div>
                <div class="font-mono text-[10px] tracking-wider text-stone-400">PRICE STATUS</div>
                <div id="hero-price-display" class="mt-0.5 font-mono text-xs font-semibold text-goldLight">$--.-- [SET PRICE]</div>
              </div>
              <div>
                <div class="font-mono text-[10px] tracking-wider text-stone-400">COLORWAY</div>
                <div class="mt-0.5 font-mono text-xs font-semibold text-white">BLACK</div>
              </div>
              <div>
                <div class="font-mono text-[10px] tracking-wider text-stone-400">SILHOUETTE</div>
                <div class="mt-0.5 font-mono text-xs font-semibold text-white">OVERSIZED</div>
              </div>
              <div>
                <div class="font-mono text-[10px] tracking-wider text-stone-400">PRINT METHOD</div>
                <div class="mt-0.5 font-mono text-xs font-semibold text-white">DTG</div>
              </div>
            </div>
          </div>

          <!-- Right Column: Interactive Hero Showcase with Front / Back / Dual View Toggle -->
          <div class="lg:col-span-6">
            <div class="hud-bracket rounded-2xl border border-gold/25 bg-charcoal/95 p-4 gold-border-glow sm:p-5">
              <!-- Mode Switcher Bar -->
              <div class="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
                <div class="flex items-center gap-1.5 font-mono text-[11px] tracking-wider text-stone-400">
                  <span class="text-gold">VIEW //</span>
                  <span id="hero-active-view-label" class="text-white">DUAL FRONT &amp; BACK</span>
                </div>

                <div class="inline-flex rounded-lg border border-white/10 bg-obsidian p-1 font-mono text-[11px]" role="group" aria-label="Hero Tee View Switcher">
                  <button
                    type="button"
                    data-hero-mode="dual"
                    onclick="setHeroViewMode('dual')"
                    class="hero-mode-btn rounded-md bg-gold px-2.5 py-1 font-semibold text-obsidian transition"
                  >
                    DUAL
                  </button>
                  <button
                    type="button"
                    data-hero-mode="front"
                    onclick="setHeroViewMode('front')"
                    class="hero-mode-btn rounded-md px-2.5 py-1 text-stone-300 transition hover:text-white"
                  >
                    FRONT ART
                  </button>
                  <button
                    type="button"
                    data-hero-mode="back"
                    onclick="setHeroViewMode('back')"
                    class="hero-mode-btn rounded-md px-2.5 py-1 text-stone-300 transition hover:text-white"
                  >
                    BACK ART
                  </button>
                </div>
              </div>

              <!-- Visual Stage -->
              <div id="hero-visual-stage" class="relative overflow-hidden rounded-xl border border-white/10 bg-obsidian">
                <!-- DUAL MOCKUP VIEW (Uses provided oversized tee dual mockup) -->
                <div id="hero-view-dual" class="relative">
                  <img
                    src="Black oversized T-shirt with dramatic back print.png"
                    alt="Thousand Things Oversized Tee in Black showing Front chest typography and Full Back baroque figure print"
                    class="h-[370px] w-full object-cover object-top sm:h-[460px]"
                    onerror="renderDualFallback(this)"
                  />
                  <div class="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-surface/95 px-4 py-2.5 font-mono text-[10px] tracking-[0.14em] text-stone-300 sm:text-[11px]">
                    <span>FIT: OVERSIZED</span>
                    <span class="text-gold">PRINT: DTG</span>
                    <span>PLACEMENT: FRONT &amp; FULL BACK</span>
                  </div>
                </div>

                <!-- FRONT ARTWORK VIEW -->
                <div id="hero-view-front" class="hidden">
                  <div class="flex h-[370px] flex-col items-center justify-center bg-black p-6 text-center sm:h-[460px]">
                    <img
                      src="shirt_front_print_ready.jpg"
                      alt="Front print artwork: YOU THINK ABOUT A THOUSAND THINGS EVERYDAY MAKE SURE THIS IS ONE OF 'EM"
                      class="max-h-full w-auto object-contain rounded-lg"
                      onerror="renderFrontFallback(this)"
                    />
                  </div>
                  <div class="flex items-center justify-between border-t border-white/10 bg-surface/95 px-4 py-2.5 font-mono text-[11px] text-champagne">
                    <span>FRONT CHEST PRINT // GOLD TYPOGRAPHY + FILIGREE</span>
                    <span class="text-gold">DTG READY</span>
                  </div>
                </div>

                <!-- BACK ARTWORK VIEW -->
                <div id="hero-view-back" class="hidden">
                  <div class="flex h-[370px] flex-col items-center justify-center bg-black p-6 text-center sm:h-[460px]">
                    <img
                      src="shirt_back_print_ready.jpg"
                      alt="Back print artwork: Dramatic baroque figure in gold brocade jacket holding a rifle against classical fresco backdrop"
                      class="max-h-full w-auto object-contain rounded-lg"
                      onerror="renderBackFallback(this)"
                    />
                  </div>
                  <div class="flex items-center justify-between border-t border-white/10 bg-surface/95 px-4 py-2.5 font-mono text-[11px] text-champagne">
                    <span>FULL BACK PRINT // BAROQUE AUTHORITY</span>
                    <span class="text-gold">DTG READY</span>
                  </div>
                </div>
              </div>

              <!-- Quick Action Footer Inside Hero Showcase -->
              <div class="mt-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
                <p class="font-mono text-[11px] text-stone-400">
                  GENIUS RETARD FLAGSHIP • PRINTFUL ON-DEMAND PRODUCTION
                </p>
                <button
                  type="button"
                  onclick="scrollToPurchase()"
                  class="font-mono text-xs font-semibold tracking-wider text-gold underline decoration-gold/50 underline-offset-4 transition hover:text-goldLight"
                >
                  SELECT SIZE &amp; ACQUIRE →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 2: STORY BEHIND THE DESIGN ("DISCOVER THE STORY")
         ===================================================================== -->
    <section id="story" class="border-b border-white/10 bg-charcoal py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="grid gap-12 lg:grid-cols-12 lg:items-start">
          <!-- Narrative Column -->
          <div class="space-y-6 lg:col-span-6">
            <div class="font-mono text-xs tracking-[0.22em] text-gold">
              01 // THE UNDERGROUND MANIFESTO
            </div>
            <h2 class="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              NOT ANOTHER SHIRT. YOUR FIRST GENIUS RETARD ACQUISITION.
            </h2>
            <p class="text-base leading-relaxed text-stone-300">
              The <strong class="text-white">THOUSAND THINGS OVERSIZED TEE</strong> is the singular flagship release from the Genius Retard underground. No seasonal catalog sprawl, no distractions—just one high-voltage statement built for minds that run ten tabs open at 3:00 AM.
            </p>
            <p class="text-base leading-relaxed text-stone-300">
              It pairs raw, unapologetic street swagger with classical baroque weight: commanding gold typography across the chest that calls out the noise in your head, and a dramatic full-back composition featuring a sovereign figure in gold brocade holding a rifle before classical frescoes and stone.
            </p>

            <!-- Gaming-Inspired "MIND STREAM" Selector Tabs -->
            <div class="space-y-3 pt-2">
              <div class="font-mono text-[11px] tracking-[0.18em] text-stone-400">
                MIND STREAM // SELECT A SIGNAL LAYER
              </div>

              <div class="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                <button
                  type="button"
                  data-stream="chest"
                  onclick="setMindStream('chest')"
                  class="mind-stream-btn rounded-xl border border-gold bg-gold/15 p-3 text-left transition"
                >
                  <div class="font-mono text-[10px] font-bold text-gold">01 // CHEST</div>
                  <div class="mt-0.5 text-xs font-semibold text-white">THE CHEST CALLOUT</div>
                </button>

                <button
                  type="button"
                  data-stream="back"
                  onclick="setMindStream('back')"
                  class="mind-stream-btn rounded-xl border border-white/10 bg-surface p-3 text-left transition hover:border-gold/40"
                >
                  <div class="font-mono text-[10px] font-bold text-stone-400">02 // BACK</div>
                  <div class="mt-0.5 text-xs font-semibold text-white">THE BACK STATEMENT</div>
                </button>

                <button
                  type="button"
                  data-stream="fit"
                  onclick="setMindStream('fit')"
                  class="mind-stream-btn rounded-xl border border-white/10 bg-surface p-3 text-left transition hover:border-gold/40"
                >
                  <div class="font-mono text-[10px] font-bold text-stone-400">03 // FORM</div>
                  <div class="mt-0.5 text-xs font-semibold text-white">OVERSIZED SILHOUETTE</div>
                </button>
              </div>

              <!-- Active Signal Readout Box -->
              <div id="mind-stream-panel" class="hud-bracket rounded-xl border border-gold/30 bg-obsidian p-5">
                <div class="flex items-center justify-between font-mono text-[11px] text-gold">
                  <span id="stream-code">SIGNAL 01 // CHEST PLACEMENT</span>
                  <span>DTG GOLD INK</span>
                </div>
                <h3 id="stream-title" class="mt-2 font-display text-lg font-bold text-white">
                  "YOU THINK ABOUT A THOUSAND THINGS EVERYDAY / MAKE SURE THIS IS ONE OF 'EM"
                </h3>
                <p id="stream-desc" class="mt-2 text-sm leading-relaxed text-stone-300">
                  Centered across the front chest in distressed antique-gold serif lettering anchored by an ornamental filigree divider. Direct, confrontational, and impossible to skim past.
                </p>
              </div>
            </div>
          </div>

          <!-- Lifestyle & Editorial Imagery Grid -->
          <div class="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            <div class="rounded-2xl border border-white/10 bg-surface p-3 sm:col-span-2">
              <div class="overflow-hidden rounded-xl bg-black">
                <img
                  src="Black oversized T-shirt with dramatic back print.png"
                  alt="Editorial view of Thousand Things Oversized Tee front and back on black tee"
                  class="h-64 w-full object-cover object-top sm:h-72"
                  onerror="renderDualFallback(this)"
                />
              </div>
              <div class="mt-3 flex items-center justify-between px-1 font-mono text-[11px] text-stone-400">
                <span>LIFESTYLE &amp; FIT REFERENCE // BLACK</span>
                <span class="text-gold">001 FLAGSHIP</span>
              </div>
            </div>

            <div class="rounded-2xl border border-white/10 bg-surface p-3">
              <div class="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-black p-3">
                <img
                  src="shirt_front_print_ready.jpg"
                  alt="Front print artwork close-up"
                  class="max-h-full w-auto object-contain"
                  onerror="renderFrontFallback(this)"
                />
              </div>
              <div class="mt-2.5 px-1">
                <div class="font-mono text-[10px] tracking-wider text-gold">FRONT PRINT ARTWORK</div>
                <div class="text-xs font-medium text-stone-200">Thousand Things Typography &amp; Filigree</div>
              </div>
            </div>

            <div class="rounded-2xl border border-white/10 bg-surface p-3">
              <div class="flex h-52 items-center justify-center overflow-hidden rounded-xl bg-black p-3">
                <img
                  src="shirt_back_print_ready.jpg"
                  alt="Back print artwork close-up"
                  class="max-h-full w-auto object-contain"
                  onerror="renderBackFallback(this)"
                />
              </div>
              <div class="mt-2.5 px-1">
                <div class="font-mono text-[10px] tracking-wider text-gold">FULL BACK ARTWORK</div>
                <div class="text-xs font-medium text-stone-200">Brocade Suit, Rifle &amp; Classical Fresco</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 3: CLOSE-UP PRODUCT DETAIL & PRINT BREAKDOWN (WITH LOUPE ZOOM)
         ===================================================================== -->
    <section id="details" class="border-b border-white/10 bg-obsidian py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <div class="font-mono text-xs tracking-[0.22em] text-gold">
              02 // TACTICAL INSPECTION &amp; PRINT SPECS
            </div>
            <h2 class="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              CLOSE-UP PRODUCT DETAIL
            </h2>
          </div>
          <p class="max-w-md text-sm text-stone-400">
            Hover or tap across the artwork inspection stage with the loupe enabled to examine print detail and composition. Specifications reflect the configured Printful product setup.
          </p>
        </div>

        <div class="grid gap-8 lg:grid-cols-12">
          <!-- Interactive Inspection Stage -->
          <div class="lg:col-span-7">
            <div class="rounded-2xl border border-white/10 bg-charcoal p-4 sm:p-5">
              <!-- Toolbar -->
              <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
                <div class="flex flex-wrap gap-1.5 font-mono text-xs">
                  <button
                    type="button"
                    id="inspect-btn-back"
                    onclick="setInspectArtwork('back')"
                    class="rounded-lg border border-gold bg-gold/15 px-3 py-1.5 font-semibold text-goldLight transition"
                  >
                    BACK PRINT
                  </button>
                  <button
                    type="button"
                    id="inspect-btn-front"
                    onclick="setInspectArtwork('front')"
                    class="rounded-lg border border-white/15 bg-surface px-3 py-1.5 text-stone-300 transition hover:border-gold/50 hover:text-white"
                  >
                    FRONT PRINT
                  </button>
                  <button
                    type="button"
                    id="inspect-btn-mockup"
                    onclick="setInspectArtwork('mockup')"
                    class="rounded-lg border border-white/15 bg-surface px-3 py-1.5 text-stone-300 transition hover:border-gold/50 hover:text-white"
                  >
                    FULL TEE MOCKUP
                  </button>
                </div>

                <button
                  type="button"
                  id="loupe-toggle-btn"
                  onclick="toggleLoupe()"
                  aria-pressed="true"
                  class="inline-flex items-center gap-2 rounded-lg border border-gold/40 bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-gold transition hover:bg-gold/10"
                >
                  <span id="loupe-status-dot" class="h-2 w-2 rounded-full bg-gold"></span>
                  <span>LOUPE ZOOM: <span id="loupe-status-text">ON</span></span>
                </button>
              </div>

              <!-- Loupe Canvas Container -->
              <div
                id="loupe-container"
                class="relative flex h-[360px] cursor-crosshair items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-black select-none sm:h-[430px]"
                onmousemove="handleLoupeMove(event)"
                onmouseenter="handleLoupeEnter()"
                onmouseleave="handleLoupeLeave()"
                ontouchmove="handleLoupeTouch(event)"
                ontouchstart="handleLoupeTouch(event)"
                ontouchend="handleLoupeLeave()"
              >
                <img
                  id="inspect-image"
                  src="shirt_back_print_ready.jpg"
                  alt="Inspectable Thousand Things Oversized Tee artwork"
                  class="max-h-full max-w-full object-contain transition-opacity duration-200"
                  onerror="handleInspectImageError(this)"
                />
                <div id="loupe-lens" aria-hidden="true"></div>
              </div>

              <div class="mt-3 flex items-center justify-between font-mono text-[11px] text-stone-400">
                <span id="inspect-caption">BACK PRINT // BAROQUE FIGURE + GOLD BROCADE + RIFLE</span>
                <span class="text-gold/80">2.2X MAGNIFICATION</span>
              </div>
            </div>
          </div>

          <!-- Placement & Printful Setup Callouts -->
          <div class="flex flex-col justify-between gap-4 lg:col-span-5">
            <div class="space-y-3.5">
              <div class="rounded-xl border border-white/10 bg-charcoal p-4">
                <div class="font-mono text-[11px] tracking-wider text-gold">SHIRT COLOR</div>
                <div class="mt-1 text-base font-semibold text-white">Black (Primary Printful Variant)</div>
                <p class="mt-1 text-xs leading-relaxed text-stone-400">
                  Deep obsidian/black garment base engineered to make antique gold typography and high-contrast baroque back artwork pop.
                </p>
              </div>

              <div class="rounded-xl border border-white/10 bg-charcoal p-4">
                <div class="font-mono text-[11px] tracking-wider text-gold">FIT &amp; SILHOUETTE</div>
                <div class="mt-1 text-base font-semibold text-white">Oversized Streetwear Fit</div>
                <p class="mt-1 text-xs leading-relaxed text-stone-400">
                  Relaxed, roomy drape designed for modern streetwear proportions. Check the size guide below before locking your size.
                </p>
              </div>

              <div class="rounded-xl border border-white/10 bg-charcoal p-4">
                <div class="font-mono text-[11px] tracking-wider text-gold">PRINT TYPE &amp; PLACEMENT</div>
                <div class="mt-1 text-base font-semibold text-white">DTG — Front Chest &amp; Full Back</div>
                <p class="mt-1 text-xs leading-relaxed text-stone-400">
                  Direct-to-Garment (DTG) print production via Printful. Front features the "THOUSAND THINGS" quote &amp; filigree; back features the full baroque illustration.
                </p>
              </div>
            </div>

            <!-- Transparent Note on Uninvented Specs / Price Configuration -->
            <div class="rounded-xl border border-gold/30 bg-surface p-4">
              <div class="flex items-start justify-between gap-2">
                <div class="font-mono text-[11px] font-semibold tracking-wider text-goldLight">
                  PRINTFUL SPEC &amp; PRICE SYNC
                </div>
                <button
                  type="button"
                  onclick="scrollToPurchase()"
                  class="font-mono text-[11px] text-gold underline underline-offset-2 hover:text-goldLight"
                >
                  CONFIGURE →
                </button>
              </div>
              <p class="mt-1.5 text-xs leading-relaxed text-stone-300">
                Fabric weight (GSM), exact SKU IDs, and final retail pricing are pulled directly from your active Printful product variant setup—no unverified specs or fabricated prices are invented here.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 4: PROMINENT PRODUCT PURCHASE EXPERIENCE
         ===================================================================== -->
    <section id="purchase" class="border-b border-white/10 bg-charcoal py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="mb-10">
          <div class="font-mono text-xs tracking-[0.22em] text-gold">
            03 // DIRECT ACQUISITION MODULE
          </div>
          <h2 class="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
            ACQUIRE THE THOUSAND THINGS OVERSIZED TEE
          </h2>
        </div>

        <div class="grid gap-8 lg:grid-cols-12">
          <!-- Left: Product Preview & Printful Variant Configurator -->
          <div class="space-y-5 lg:col-span-5">
            <div class="hud-bracket rounded-2xl border border-white/10 bg-obsidian p-4">
              <div class="flex h-72 items-center justify-center overflow-hidden rounded-xl bg-black">
                <img
                  id="purchase-preview-img"
                  src="Black oversized T-shirt with dramatic back print.png"
                  alt="Thousand Things Oversized Tee preview"
                  class="h-full w-full object-cover object-top"
                  onerror="renderDualFallback(this)"
                />
              </div>

              <div class="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                <div>
                  <div class="font-display text-sm font-bold text-white">THOUSAND THINGS OVERSIZED TEE</div>
                  <div class="font-mono text-[11px] text-stone-400">GENIUS RETARD // SOLE FLAGSHIP</div>
                </div>
                <div class="text-right">
                  <div id="purchase-unit-price" class="font-mono text-base font-bold text-goldLight">$--.--</div>
                  <div class="font-mono text-[10px] text-stone-400">PER UNIT</div>
                </div>
              </div>
            </div>

            <!-- Store Owner Printful Price & Variant Mapping Helper (No Invented Prices) -->
            <div class="rounded-2xl border border-gold/25 bg-surface p-4">
              <div class="flex items-center justify-between">
                <span class="font-mono text-[11px] font-semibold tracking-wider text-gold">
                  PRINTFUL VARIANT &amp; PRICE MAPPER
                </span>
                <span id="price-status-pill" class="rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300">
                  UNSET / CONFIGURABLE
                </span>
              </div>
              <p class="mt-1.5 text-xs text-stone-400">
                Enter your exact Printful retail price or Printful Sync Variant ID below so live pricing displays across the page and checkout.
              </p>
              <div class="mt-3 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                <div>
                  <label for="config-price-input" class="block font-mono text-[10px] text-stone-300">
                    RETAIL PRICE (USD)
                  </label>
                  <input
                    id="config-price-input"
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="e.g. 48.00"
                    class="mt-1 w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white placeholder-stone-500 focus:border-gold focus:outline-none"
                  />
                </div>
                <div>
                  <label for="config-variant-id" class="block font-mono text-[10px] text-stone-300">
                    PRINTFUL SYNC VARIANT ID
                  </label>
                  <input
                    id="config-variant-id"
                    type="text"
                    placeholder="e.g. pf_var_001_blk"
                    class="mt-1 w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white placeholder-stone-500 focus:border-gold focus:outline-none"
                  />
                </div>
              </div>
              <div class="mt-2.5 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onclick="applyPrintfulConfig()"
                  class="rounded-lg border border-gold/50 bg-gold/15 px-3 py-1.5 font-mono text-[11px] font-semibold text-goldLight transition hover:bg-gold hover:text-obsidian"
                >
                  APPLY PRINTFUL VALUES
                </button>
                <button
                  type="button"
                  onclick="clearPrintfulConfig()"
                  class="font-mono text-[11px] text-stone-400 underline hover:text-stone-200"
                >
                  Reset Unset
                </button>
              </div>
            </div>
          </div>

          <!-- Right: Color, Size, Quantity, Add to Cart, Buy Now, Shipping & Stripe Note -->
          <div class="space-y-6 rounded-2xl border border-white/10 bg-obsidian p-5 sm:p-7 lg:col-span-7">
            <!-- 1. Color Selection (Black Primary + Optional Printful Variant Slot) -->
            <div>
              <div class="flex items-center justify-between">
                <label class="font-mono text-xs font-semibold tracking-wider text-stone-200">
                  01. COLORWAY (PRINTFUL VARIANT)
                </label>
                <span id="selected-color-label" class="font-mono text-xs text-gold">Black (Primary)</span>
              </div>

              <div class="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2" id="color-options">
                <button
                  type="button"
                  data-color="Black (Primary)"
                  data-swatch="#121215"
                  data-variant-note="Primary Printful Variant"
                  onclick="selectColor(this)"
                  class="color-btn flex items-center gap-3 rounded-xl border-2 border-gold bg-surface px-4 py-3 text-left transition"
                >
                  <span class="h-5 w-5 rounded-full border border-white/30 bg-[#121215]"></span>
                  <div>
                    <div class="text-sm font-semibold text-white">Black</div>
                    <div class="font-mono text-[10px] text-gold">PRIMARY PRINTFUL VARIANT</div>
                  </div>
                </button>

                <button
                  type="button"
                  data-color="Additional Printful Color Slot"
                  data-swatch="#262522"
                  data-variant-note="Map Extra Printful Variant in Dashboard"
                  onclick="selectColor(this)"
                  class="color-btn flex items-center gap-3 rounded-xl border border-white/15 bg-surface/60 px-4 py-3 text-left transition hover:border-gold/50"
                >
                  <span class="h-5 w-5 rounded-full border border-dashed border-gold/60 bg-stone-800"></span>
                  <div>
                    <div class="text-sm font-semibold text-stone-200">Extra Printful Variant Slot</div>
                    <div class="font-mono text-[10px] text-stone-400">OPTIONAL MAPPED VARIANT</div>
                  </div>
                </button>
              </div>
            </div>

            <!-- 2. Size Selection -->
            <div>
              <div class="flex items-center justify-between">
                <label class="font-mono text-xs font-semibold tracking-wider text-stone-200">
                  02. SIZE (OVERSIZED FIT)
                </label>
                <a href="#fit-specs" class="font-mono text-[11px] text-gold underline underline-offset-2 hover:text-goldLight">
                  VIEW SIZE GUIDE
                </a>
              </div>

              <div class="mt-2.5 grid grid-cols-5 gap-2" id="size-options" role="radiogroup" aria-label="Select Shirt Size">
                <button type="button" data-size="S" onclick="selectSize('S')" class="size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60">S</button>
                <button type="button" data-size="M" onclick="selectSize('M')" class="size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60">M</button>
                <button type="button" data-size="L" onclick="selectSize('L')" class="size-btn rounded-xl border-2 border-gold bg-gold/15 py-3 font-mono text-xs font-bold text-goldLight transition">L</button>
                <button type="button" data-size="XL" onclick="selectSize('XL')" class="size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60">XL</button>
                <button type="button" data-size="2XL" onclick="selectSize('2XL')" class="size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60">2XL</button>
              </div>
            </div>

            <!-- 3. Quantity & Active Variant Readout -->
            <div class="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-charcoal p-4 sm:flex-row sm:items-center">
              <div>
                <div class="font-mono text-xs font-semibold tracking-wider text-stone-200">03. QUANTITY</div>
                <div class="mt-0.5 font-mono text-[11px] text-stone-400">
                  ACTIVE SELECTION: <span id="active-variant-summary" class="text-goldLight">BLACK • SIZE L</span>
                </div>
              </div>

              <div class="inline-flex items-center rounded-xl border border-white/15 bg-obsidian p-1">
                <button
                  type="button"
                  onclick="adjustQuantity(-1)"
                  aria-label="Decrease quantity"
                  class="flex h-9 w-9 items-center justify-center rounded-lg font-mono text-base font-bold text-white transition hover:bg-surfaceHover hover:text-gold"
                >
                  −
                </button>
                <span id="quantity-value" class="min-w-[44px] text-center font-mono text-sm font-bold text-goldLight">1</span>
                <button
                  type="button"
                  onclick="adjustQuantity(1)"
                  aria-label="Increase quantity"
                  class="flex h-9 w-9 items-center justify-center rounded-lg font-mono text-base font-bold text-white transition hover:bg-surfaceHover hover:text-gold"
                >
                  +
                </button>
              </div>
            </div>

            <!-- Feedback Banner for Actions -->
            <div id="purchase-feedback" class="hidden rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 font-mono text-xs text-goldLight" role="status"></div>

            <!-- 4. ADD TO CART & BUY NOW -->
            <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <button
                type="button"
                onclick="addCurrentSelectionToCart(false)"
                class="inline-flex items-center justify-center gap-2 rounded-xl border border-gold/60 bg-surface px-6 py-4 font-mono text-xs font-bold tracking-[0.16em] text-goldLight transition hover:border-gold hover:bg-gold/15"
              >
                <span>ADD TO CART</span>
              </button>

              <button
                type="button"
                onclick="addCurrentSelectionToCart(true)"
                class="hud-bracket inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-goldLight via-gold to-amber-600 px-6 py-4 font-mono text-xs font-bold tracking-[0.18em] text-obsidian shadow-lg shadow-gold/15 transition hover:brightness-110"
              >
                <span>BUY NOW // STRIPE</span>
              </button>
            </div>

            <!-- 5. Shipping Information & Secure Stripe Checkout Note -->
            <div class="grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-2">
              <div class="rounded-xl border border-white/10 bg-charcoal p-3.5">
                <div class="flex items-center gap-2 font-mono text-[11px] font-semibold text-gold">
                  <span>PRINTFUL FULFILLMENT &amp; SHIPPING</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-stone-300">
                  Printed on demand via Printful after order placement. Shipping rates and transit windows follow your Printful shipping profile and destination at checkout—no artificial delivery claims made.
                </p>
              </div>

              <div class="rounded-xl border border-white/10 bg-charcoal p-3.5">
                <div class="flex items-center gap-2 font-mono text-[11px] font-semibold text-gold">
                  <span>SECURE STRIPE CHECKOUT</span>
                </div>
                <p class="mt-1.5 text-xs leading-relaxed text-stone-300">
                  Simulated Stripe checkout drawer included below for testing flow. Connect your live Stripe publishable/secret keys and Printful order webhook before accepting live payments.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 5: INTERACTIVE SIZE GUIDE (THOUSAND THINGS OVERSIZED TEE)
         ===================================================================== -->
    <section id="fit-specs" class="border-b border-white/10 bg-obsidian py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div class="font-mono text-xs tracking-[0.22em] text-gold">
              04 // OVERSIZED PROPORTIONS &amp; FIT HELPER
            </div>
            <h2 class="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              SIZE GUIDE — OVERSIZED FIT
            </h2>
          </div>

          <!-- IN / CM Unit Switcher -->
          <div class="inline-flex self-start rounded-xl border border-white/15 bg-charcoal p-1 font-mono text-xs">
            <button
              type="button"
              id="unit-btn-in"
              onclick="setMeasurementUnit('in')"
              class="rounded-lg bg-gold px-4 py-2 font-bold text-obsidian transition"
            >
              INCHES (IN)
            </button>
            <button
              type="button"
              id="unit-btn-cm"
              onclick="setMeasurementUnit('cm')"
              class="rounded-lg px-4 py-2 font-semibold text-stone-300 transition hover:text-white"
            >
              CENTIMETERS (CM)
            </button>
          </div>
        </div>

        <div class="mt-8 grid gap-8 lg:grid-cols-12">
          <!-- Measurement Table -->
          <div class="overflow-x-auto rounded-2xl border border-white/10 bg-charcoal lg:col-span-8">
            <table class="w-full text-left font-mono text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-white/10 bg-surface text-gold">
                  <th class="px-4 py-3.5">SIZE</th>
                  <th class="px-4 py-3.5">CHEST (<span class="unit-label">IN</span>)</th>
                  <th class="px-4 py-3.5">LENGTH (<span class="unit-label">IN</span>)</th>
                  <th class="px-4 py-3.5">SHOULDER (<span class="unit-label">IN</span>)</th>
                  <th class="px-4 py-3.5">ACTION</th>
                </tr>
              </thead>
              <tbody id="size-guide-tbody" class="divide-y divide-white/10 text-stone-200">
                <!-- Populated dynamically via JS -->
              </tbody>
            </table>
            <div class="border-t border-white/10 bg-surface/60 px-4 py-3 font-mono text-[11px] text-stone-400">
              NOTE: Garment measurements are reference oversized specs for the Thousand Things Oversized Tee; verify exact blank measurements against your chosen Printful garment SKU.
            </div>
          </div>

          <!-- Fit Preference Helper (Standard Oversized vs Boxy Drop) -->
          <div class="space-y-4 rounded-2xl border border-gold/25 bg-charcoal p-5 lg:col-span-4">
            <div class="font-mono text-xs font-semibold tracking-wider text-gold">
              FIT PREFERENCE HELPER
            </div>
            <p class="text-xs leading-relaxed text-stone-300">
              Choose how you wear your oversized cut to get a quick sizing recommendation for the <span class="text-white font-medium">Thousand Things Oversized Tee</span>:
            </p>

            <div class="space-y-2">
              <label for="fit-height-select" class="block font-mono text-[11px] text-stone-400">YOUR BUILD / HEIGHT RANGE</label>
              <select
                id="fit-height-select"
                onchange="updateFitRecommendation()"
                class="w-full rounded-xl border border-white/15 bg-obsidian px-3.5 py-2.5 font-mono text-xs text-white focus:border-gold focus:outline-none"
              >
                <option value="compact">5'4" – 5'7" (162–170 cm)</option>
                <option value="mid" selected>5'8" – 5'11" (173–180 cm)</option>
                <option value="tall">6'0" – 6'4"+ (183–193+ cm)</option>
              </select>
            </div>

            <div class="grid grid-cols-2 gap-2 pt-1 font-mono text-[11px]">
              <button
                type="button"
                id="fit-style-standard"
                onclick="setFitStyle('standard')"
                class="rounded-xl border border-gold bg-gold/15 px-3 py-2.5 font-semibold text-goldLight transition"
              >
                STANDARD OVERSIZED
              </button>
              <button
                type="button"
                id="fit-style-boxy"
                onclick="setFitStyle('boxy')"
                class="rounded-xl border border-white/15 bg-obsidian px-3 py-2.5 text-stone-300 transition hover:border-gold/50"
              >
                BOXY DROP
              </button>
            </div>

            <div class="rounded-xl border border-gold/30 bg-obsidian p-4">
              <div class="font-mono text-[10px] tracking-wider text-stone-400">SUGGESTED SIZE</div>
              <div id="fit-rec-size" class="mt-1 font-display text-2xl font-bold text-goldLight">SIZE L</div>
              <p id="fit-rec-note" class="mt-1.5 text-xs leading-relaxed text-stone-300">
                Delivers a clean oversized drape with balanced chest room and shoulder drop.
              </p>
              <button
                type="button"
                onclick="applySuggestedSize()"
                class="mt-3 w-full rounded-lg border border-gold/50 bg-gold/10 py-2 font-mono text-[11px] font-semibold text-goldLight transition hover:bg-gold hover:text-obsidian"
              >
                SELECT THIS SIZE IN PURCHASE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 6: GENUINE REVIEWS SECTION (AWAITING VERIFIED ACQUISITIONS)
         ===================================================================== -->
    <section id="reviews" class="border-b border-white/10 bg-charcoal py-16 sm:py-24">
      <div class="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <div class="font-mono text-xs tracking-[0.22em] text-gold">
              05 // VERIFIED BUYER FEEDBACK
            </div>
            <h2 class="mt-2 font-display text-3xl font-bold text-white sm:text-4xl">
              CUSTOMER REVIEWS
            </h2>
          </div>

          <!-- Store Owner Preview Mode Toggle (Off by default so no fake reviews appear) -->
          <button
            type="button"
            id="review-preview-toggle"
            onclick="toggleReviewPreviewMode()"
            class="self-start rounded-lg border border-white/15 bg-surface px-3.5 py-2 font-mono text-[11px] text-stone-300 transition hover:border-gold/50 hover:text-gold sm:self-auto"
          >
            OWNER PREVIEW LAYOUT: <span id="review-preview-state" class="font-bold text-stone-400">OFF (EMPTY STATE)</span>
          </button>
        </div>

        <!-- Default Authentic Empty / Coming-Soon State -->
        <div id="reviews-empty-state" class="mt-8 rounded-2xl border border-dashed border-gold/35 bg-obsidian p-8 text-center sm:p-12">
          <div class="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-gold/10 font-mono text-sm font-bold text-gold">
            00
          </div>
          <h3 class="mt-4 font-display text-xl font-bold text-white sm:text-2xl">
            AWAITING VERIFIED ACQUISITIONS
          </h3>
          <p class="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-stone-300">
            Genius Retard publishes only genuine reviews once real customers receive their <strong class="text-white">THOUSAND THINGS OVERSIZED TEE</strong>. No fabricated testimonials or placeholder star ratings are displayed here.
          </p>
          <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onclick="scrollToPurchase()"
              class="rounded-xl bg-gold px-5 py-3 font-mono text-xs font-bold tracking-wider text-obsidian transition hover:bg-goldLight"
            >
              BE AN EARLY ACQUIRER
            </button>
            <a
              href="#drop-list"
              class="rounded-xl border border-white/15 bg-surface px-5 py-3 font-mono text-xs font-semibold tracking-wider text-stone-200 transition hover:border-gold/50"
            >
              JOIN DROP DISPATCH
            </a>
          </div>
        </div>

        <!-- Optional Store Owner Layout Preview (Clearly Labeled as Layout Preview Only) -->
        <div id="reviews-preview-state" class="mt-8 hidden space-y-4">
          <div class="rounded-xl border border-amber-400/40 bg-amber-500/10 px-4 py-2.5 font-mono text-xs text-amber-200">
            PREVIEW MODE ACTIVE // SAMPLE LAYOUT STRUCTURE FOR STORE OWNER ONLY — REPLACE WITH VERIFIED BUYER SUBMISSIONS ONCE ORDERS DELIVER.
          </div>
          <div class="grid gap-4 md:grid-cols-2">
            <div class="rounded-2xl border border-white/10 bg-obsidian p-5">
              <div class="flex items-center justify-between font-mono text-xs text-gold">
                <span>VERIFIED BUYER SLOT #1</span>
                <span>SIZE L • BLACK</span>
              </div>
              <p class="mt-3 text-sm italic text-stone-400">
                "[Verified customer review text will appear here once an order is fulfilled and reviewed.]"
              </p>
            </div>
            <div class="rounded-2xl border border-white/10 bg-obsidian p-5">
              <div class="flex items-center justify-between font-mono text-xs text-gold">
                <span>VERIFIED BUYER SLOT #2</span>
                <span>SIZE XL • BLACK</span>
              </div>
              <p class="mt-3 text-sm italic text-stone-400">
                "[Verified customer review text will appear here once an order is fulfilled and reviewed.]"
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================================
         SECTION 7: EMAIL SIGNUP FOR FUTURE PRODUCT DROPS
         ===================================================================== -->
    <section id="drop-list" class="bg-obsidian py-16 sm:py-24">
      <div class="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div class="hud-bracket rounded-2xl border border-gold/30 bg-charcoal p-6 text-center gold-border-glow sm:p-10">
          <div class="font-mono text-xs tracking-[0.22em] text-gold">
            06 // UNDERGROUND DISPATCH
          </div>
          <h2 class="mt-2 font-display text-2xl font-bold text-white sm:text-4xl">
            FUTURE DROP LIST
          </h2>
          <p class="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-300">
            Right now, Genius Retard is 100% locked onto the <strong class="text-white">THOUSAND THINGS OVERSIZED TEE</strong>. Drop your email below to receive direct alerts when future releases or restock waves go live.
          </p>

          <form id="drop-list-form" onsubmit="handleDropSignup(event)" class="mx-auto mt-6 flex max-w-lg flex-col gap-3 sm:flex-row">
            <label for="drop-email" class="sr-only">Email address</label>
            <input
              id="drop-email"
              type="email"
              required
              placeholder="enter@your-email.com"
              class="flex-1 rounded-xl border border-white/15 bg-obsidian px-4 py-3.5 font-mono text-xs text-white placeholder-stone-500 focus:border-gold focus:outline-none sm:text-sm"
            />
            <button
              type="submit"
              class="rounded-xl bg-gradient-to-r from-goldLight via-gold to-amber-600 px-6 py-3.5 font-mono text-xs font-bold tracking-[0.16em] text-obsidian transition hover:brightness-110"
            >
              JOIN LIST
            </button>
          </form>

          <div id="drop-list-confirmation" class="hidden mx-auto mt-4 max-w-lg rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 font-mono text-xs text-goldLight" role="status"></div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="border-t border-white/10 bg-charcoal py-10 pb-24 md:pb-10">
    <div class="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
      <div>
        <div class="font-display text-sm font-bold tracking-[0.16em] text-white">
          GENIUS RETARD // 001 FLAGSHIP
        </div>
        <p class="mt-1 font-mono text-[11px] text-stone-400">
          SOLE PRODUCT: THOUSAND THINGS OVERSIZED TEE • PRINTFUL ON-DEMAND
        </p>
      </div>
      <div class="font-mono text-[11px] text-stone-400">
        ONE MIND. A THOUSAND THINGS.
      </div>
    </div>
  </footer>

  <!-- =====================================================================
       MOBILE STICKY PURCHASE BAR (SMALL SCREENS)
       ===================================================================== -->
  <div class="fixed bottom-0 left-0 right-0 z-30 border-t border-gold/30 bg-obsidian/95 px-4 py-2.5 backdrop-blur-md md:hidden">
    <div class="flex items-center justify-between gap-3">
      <div>
        <div class="font-mono text-[10px] text-stone-400">THOUSAND THINGS TEE</div>
        <div class="font-mono text-xs font-bold text-goldLight">
          <span id="mobile-bar-price">$--.--</span> • <span id="mobile-bar-variant">BLACK / L</span>
        </div>
      </div>
      <div class="flex items-center gap-2">
        <button
          type="button"
          onclick="addCurrentSelectionToCart(false)"
          class="rounded-lg border border-gold/50 bg-surface px-3 py-2 font-mono text-[11px] font-bold text-goldLight"
        >
          + BAG
        </button>
        <button
          type="button"
          onclick="addCurrentSelectionToCart(true)"
          class="rounded-lg bg-gold px-3.5 py-2 font-mono text-[11px] font-bold text-obsidian"
        >
          BUY NOW
        </button>
      </div>
    </div>
  </div>

  <!-- =====================================================================
       SLIDE-OVER CART DRAWER
       ===================================================================== -->
  <div id="cart-drawer-backdrop" class="fixed inset-0 z-50 hidden bg-black/75 backdrop-blur-sm" onclick="toggleCartDrawer(false)"></div>
  <aside
    id="cart-drawer"
    aria-label="Shopping Bag Drawer"
    class="fixed top-0 right-0 z-50 flex h-full w-full max-w-md translate-x-full flex-col border-l border-gold/25 bg-charcoal transition-transform duration-300"
  >
    <div class="flex items-center justify-between border-b border-white/10 px-5 py-4">
      <div>
        <div class="font-mono text-xs font-bold tracking-wider text-gold">YOUR BAG</div>
        <div class="font-mono text-[11px] text-stone-400">THOUSAND THINGS OVERSIZED TEE</div>
      </div>
      <button
        type="button"
        onclick="toggleCartDrawer(false)"
        aria-label="Close bag"
        class="rounded-lg border border-white/15 bg-surface px-2.5 py-1.5 font-mono text-xs text-stone-300 hover:text-white"
      >
        ESC / CLOSE
      </button>
    </div>

    <div id="cart-items-container" class="flex-1 space-y-3 overflow-y-auto p-5">
      <!-- Populated dynamically via JS -->
    </div>

    <div class="space-y-4 border-t border-white/10 bg-obsidian p-5">
      <div class="space-y-1.5 font-mono text-xs">
        <div class="flex justify-between text-stone-400">
          <span>FULFILLMENT</span>
          <span>PRINTFUL ON-DEMAND</span>
        </div>
        <div class="flex justify-between text-stone-400">
          <span>SHIPPING</span>
          <span>CALCULATED PER PRINTFUL PROFILE</span>
        </div>
        <div class="flex justify-between border-t border-white/10 pt-2 text-sm font-bold text-white">
          <span>SUBTOTAL</span>
          <span id="cart-subtotal" class="text-goldLight">$--.--</span>
        </div>
      </div>

      <button
        type="button"
        onclick="openStripeCheckoutModal()"
        class="w-full rounded-xl bg-gradient-to-r from-goldLight via-gold to-amber-600 py-3.5 font-mono text-xs font-bold tracking-[0.18em] text-obsidian transition hover:brightness-110"
      >
        PROCEED TO STRIPE CHECKOUT
      </button>
    </div>
  </aside>

  <!-- =====================================================================
       SIMULATED STRIPE CHECKOUT MODAL
       ===================================================================== -->
  <div id="stripe-modal-backdrop" class="fixed inset-0 z-50 hidden items-center justify-center bg-black/80 p-4 backdrop-blur-sm">
    <div class="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-gold/35 bg-charcoal p-6 gold-border-glow">
      <div class="flex items-start justify-between border-b border-white/10 pb-4">
        <div>
          <div class="inline-flex items-center gap-2 rounded bg-indigo-500/20 px-2 py-0.5 font-mono text-[10px] font-semibold text-indigo-300">
            STRIPE CHECKOUT SIMULATION (TEST / DEMO)
          </div>
          <h3 class="mt-1.5 font-display text-xl font-bold text-white">
            GENIUS RETARD CHECKOUT
          </h3>
        </div>
        <button
          type="button"
          onclick="closeStripeCheckoutModal()"
          aria-label="Close checkout modal"
          class="rounded-lg border border-white/15 bg-surface px-2.5 py-1 font-mono text-xs text-stone-300 hover:text-white"
        >
          ✕
        </button>
      </div>

      <form id="stripe-sim-form" onsubmit="handleSimulatedStripeSubmit(event)" class="mt-5 space-y-4">
        <div class="rounded-xl border border-white/10 bg-obsidian p-3.5 font-mono text-xs">
          <div class="flex justify-between text-stone-300">
            <span>ORDER ITEMS</span>
            <span id="checkout-item-count" class="text-white">0</span>
          </div>
          <div class="mt-1.5 flex justify-between text-sm font-bold text-goldLight">
            <span>TOTAL DUE</span>
            <span id="checkout-total-display">$--.--</span>
          </div>
        </div>

        <div class="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label class="block font-mono text-[11px] text-stone-300">FULL NAME</label>
            <input type="text" required placeholder="Alex Mercer" class="mt-1 w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 text-xs text-white focus:border-gold focus:outline-none" />
          </div>
          <div>
            <label class="block font-mono text-[11px] text-stone-300">EMAIL FOR RECEIPT</label>
            <input type="email" required placeholder="buyer@example.com" class="mt-1 w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 text-xs text-white focus:border-gold focus:outline-none" />
          </div>
        </div>

        <div>
          <label class="block font-mono text-[11px] text-stone-300">SHIPPING ADDRESS</label>
          <input type="text" required placeholder="123 Underground Way, Suite 4B, City, State, ZIP" class="mt-1 w-full rounded-lg border border-white/15 bg-obsidian px-3 py-2 text-xs text-white focus:border-gold focus:outline-none" />
        </div>

        <div>
          <label class="block font-mono text-[11px] text-stone-300">CARD DETAILS (SIMULATED TEST INPUT)</label>
          <div class="mt-1 grid grid-cols-12 gap-2">
            <input type="text" required placeholder="4242 •••• •••• 4242" class="col-span-7 rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white focus:border-gold focus:outline-none" />
            <input type="text" required placeholder="MM/YY" class="col-span-3 rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white focus:border-gold focus:outline-none" />
            <input type="text" required placeholder="CVC" class="col-span-2 rounded-lg border border-white/15 bg-obsidian px-3 py-2 font-mono text-xs text-white focus:border-gold focus:outline-none" />
          </div>
        </div>

        <p class="rounded-lg border border-white/10 bg-surface/70 p-2.5 font-mono text-[10px] leading-relaxed text-stone-400">
          Deployment Note: This checkout screen simulates the Stripe payment experience in-browser. Connect live Stripe Checkout/PaymentIntent APIs and Printful order creation webhooks on your production backend.
        </p>

        <button
          type="submit"
          class="w-full rounded-xl bg-gradient-to-r from-goldLight via-gold to-amber-600 py-3.5 font-mono text-xs font-bold tracking-[0.18em] text-obsidian transition hover:brightness-110"
        >
          AUTHORIZE TEST ORDER
        </button>
      </form>

      <div id="stripe-sim-success" class="hidden mt-5 rounded-xl border border-gold/40 bg-gold/10 p-5 text-center">
        <div class="font-mono text-xs font-bold tracking-wider text-gold">SIMULATED ORDER LOGGED</div>
        <h4 class="mt-1.5 font-display text-lg font-bold text-white">THOUSAND THINGS OVERSIZED TEE</h4>
        <p id="stripe-success-summary" class="mt-2 text-xs leading-relaxed text-stone-200"></p>
        <button
          type="button"
          onclick="closeStripeCheckoutModal()"
          class="mt-4 rounded-lg border border-gold/50 bg-obsidian px-4 py-2 font-mono text-xs font-semibold text-goldLight hover:bg-gold hover:text-obsidian"
        >
          DONE
        </button>
      </div>
    </div>
  </div>

  <!-- =====================================================================
       APPLICATION STATE & INTERACTIVE LOGIC
       ===================================================================== -->
  <script>
    /**
     * Central Storefront State
     * Strictly scoped to the sole flagship product: THOUSAND THINGS OVERSIZED TEE.
     * Price is left configurable (null by default) so unverified prices are never invented.
     */
    const state = {
      productName: 'THOUSAND THINGS OVERSIZED TEE',
      brandName: 'GENIUS RETARD',
      unitPrice: null, // Number when configured by owner, null when unset
      printfulVariantId: '',
      selectedColor: 'Black (Primary)',
      selectedSize: 'L',
      quantity: 1,
      cart: [],
      measurementUnit: 'in',
      fitStyle: 'standard',
      inspectArtwork: 'back',
      loupeEnabled: true,
      reviewPreviewEnabled: false
    };

    // Oversized Tee measurement table (Inches base, converted to CM dynamically)
    const SIZE_CHART_IN = [
      { size: 'S',   chest: 22.0, length: 28.0, shoulder: 20.5 },
      { size: 'M',   chest: 23.5, length: 29.5, shoulder: 21.8 },
      { size: 'L',   chest: 25.0, length: 31.0, shoulder: 23.0 },
      { size: 'XL',  chest: 26.8, length: 32.2, shoulder: 24.4 },
      { size: '2XL', chest: 28.5, length: 33.5, shoulder: 25.8 }
    ];

    // Mind Stream signal copy for "THE STORY" section
    const MIND_STREAMS = {
      chest: {
        code: 'SIGNAL 01 // CHEST PLACEMENT',
        title: '"YOU THINK ABOUT A THOUSAND THINGS EVERYDAY / MAKE SURE THIS IS ONE OF \'EM"',
        desc: 'Centered across the front chest in distressed antique-gold serif lettering anchored by an ornamental filigree divider. Direct, confrontational, and impossible to skim past.'
      },
      back: {
        code: 'SIGNAL 02 // FULL BACK PLACEMENT',
        title: 'BAROQUE FIGURE, GOLD BROCADE & CLASSICAL FRESCO',
        desc: 'A high-impact full-back print depicting a sharp-jawed figure in a gold-patterned jacket holding a rifle against classical wall paintings and sculpture—built to command attention from behind.'
      },
      fit: {
        code: 'SIGNAL 03 // GARMENT SILHOUETTE',
        title: 'OVERSIZED STREETWEAR CUT ON BLACK',
        desc: 'Designed with an oversized cut and DTG print placement across the front and full back so the artwork reads clearly whether worn solo or layered.'
      }
    };

    // Inspection artwork metadata
    const INSPECT_ASSETS = {
      back: {
        src: 'shirt_back_print_ready.jpg',
        alt: 'Full back print artwork showing baroque figure in gold brocade holding a rifle',
        caption: 'BACK PRINT // BAROQUE FIGURE + GOLD BROCADE + RIFLE'
      },
      front: {
        src: 'shirt_front_print_ready.jpg',
        alt: 'Front print artwork reading YOU THINK ABOUT A THOUSAND THINGS EVERYDAY MAKE SURE THIS IS ONE OF EM',
        caption: 'FRONT PRINT // THOUSAND THINGS TYPOGRAPHY & FILIGREE'
      },
      mockup: {
        src: 'Black oversized T-shirt with dramatic back print.png',
        alt: 'Oversized black t-shirt front and back placement mockup',
        caption: 'FULL TEE MOCKUP // BLACK • OVERSIZED • DTG • FRONT & FULL BACK'
      }
    };

    /* -----------------------------------------------------------------------
       Fallback SVG / Canvas Helpers (Prevent broken icons if local image fails)
       ----------------------------------------------------------------------- */
    function makeSvgDataUrl(title, subtitle, accent = '#d4af37') {
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
        <rect width="800" height="800" fill="#09090c"/>
        <rect x="36" y="36" width="728" height="728" rx="20" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="2"/>
        <text x="400" y="365" text-anchor="middle" fill="${accent}" font-family="monospace" font-size="22" letter-spacing="5">${title}</text>
        <text x="400" y="412" text-anchor="middle" fill="#e5e7eb" font-family="sans-serif" font-size="18">${subtitle}</text>
        <text x="400" y="452" text-anchor="middle" fill="#9ca3af" font-family="monospace" font-size="14">GENIUS RETARD // THOUSAND THINGS OVERSIZED TEE</text>
      </svg>`;
      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    }

    function renderFrontFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('FRONT PRINT ARTWORK', 'YOU THINK ABOUT A THOUSAND THINGS EVERYDAY');
    }

    function renderBackFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('FULL BACK PRINT ARTWORK', 'BAROQUE FIGURE • BROCADE • RIFLE • FRESCO');
    }

    function renderDualFallback(img) {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      img.src = makeSvgDataUrl('BLACK OVERSIZED TEE', 'FIT: OVERSIZED • PRINT: DTG • FRONT & FULL BACK');
    }

    function handleInspectImageError(img) {
      if (state.inspectArtwork === 'front') renderFrontFallback(img);
      else if (state.inspectArtwork === 'mockup') renderDualFallback(img);
      else renderBackFallback(img);
      syncLoupeBackground();
    }

    /* -----------------------------------------------------------------------
       Price Formatting & Printful Configuration
       ----------------------------------------------------------------------- */
    function formatUnitPrice() {
      if (typeof state.unitPrice === 'number' && !Number.isNaN(state.unitPrice) && state.unitPrice > 0) {
        return '$' + state.unitPrice.toFixed(2);
      }
      return '$--.-- [SET PRICE]';
    }

    function formatShortPrice() {
      if (typeof state.unitPrice === 'number' && !Number.isNaN(state.unitPrice) && state.unitPrice > 0) {
        return '$' + state.unitPrice.toFixed(2);
      }
      return '$--.--';
    }

    function applyPrintfulConfig() {
      const priceInput = document.getElementById('config-price-input').value.trim();
      const variantInput = document.getElementById('config-variant-id').value.trim();

      if (priceInput !== '') {
        const parsed = parseFloat(priceInput);
        if (!Number.isNaN(parsed) && parsed >= 0) {
          state.unitPrice = parsed;
        }
      }
      state.printfulVariantId = variantInput;
      syncPriceDisplays();
      showPurchaseFeedback(
        `Printful settings updated: Price ${formatUnitPrice()}${state.printfulVariantId ? ' • Variant ID: ' + state.printfulVariantId : ''}.`
      );
    }

    function clearPrintfulConfig() {
      state.unitPrice = null;
      state.printfulVariantId = '';
      document.getElementById('config-price-input').value = '';
      document.getElementById('config-variant-id').value = '';
      syncPriceDisplays();
      showPurchaseFeedback('Reset price to unconfigured state ($--.--).');
    }

    function syncPriceDisplays() {
      const heroPrice = document.getElementById('hero-price-display');
      const purchaseUnitPrice = document.getElementById('purchase-unit-price');
      const mobilePrice = document.getElementById('mobile-bar-price');
      const pill = document.getElementById('price-status-pill');

      if (heroPrice) heroPrice.textContent = formatUnitPrice();
      if (purchaseUnitPrice) purchaseUnitPrice.textContent = formatShortPrice();
      if (mobilePrice) mobilePrice.textContent = formatShortPrice();

      if (pill) {
        if (typeof state.unitPrice === 'number' && state.unitPrice > 0) {
          pill.textContent = 'PRICE CONFIGURED';
          pill.className = 'rounded bg-emerald-500/15 px-2 py-0.5 font-mono text-[10px] text-emerald-300';
        } else {
          pill.textContent = 'UNSET / CONFIGURABLE';
          pill.className = 'rounded bg-amber-500/15 px-2 py-0.5 font-mono text-[10px] text-amber-300';
        }
      }
      renderCartDrawer();
    }

    /* -----------------------------------------------------------------------
       Hero View Switcher & Mind Stream Tabs
       ----------------------------------------------------------------------- */
    function setHeroViewMode(mode) {
      const views = {
        dual: document.getElementById('hero-view-dual'),
        front: document.getElementById('hero-view-front'),
        back: document.getElementById('hero-view-back')
      };
      const labels = {
        dual: 'DUAL FRONT & BACK',
        front: 'FRONT CHEST ARTWORK',
        back: 'FULL BACK ARTWORK'
      };

      Object.keys(views).forEach((key) => {
        if (views[key]) views[key].classList.toggle('hidden', key !== mode);
      });

      document.querySelectorAll('.hero-mode-btn').forEach((btn) => {
        const active = btn.dataset.heroMode === mode;
        btn.className = active
          ? 'hero-mode-btn rounded-md bg-gold px-2.5 py-1 font-semibold text-obsidian transition'
          : 'hero-mode-btn rounded-md px-2.5 py-1 text-stone-300 transition hover:text-white';
      });

      const labelEl = document.getElementById('hero-active-view-label');
      if (labelEl) labelEl.textContent = labels[mode] || 'DUAL FRONT & BACK';
    }

    function setMindStream(streamKey) {
      const data = MIND_STREAMS[streamKey];
      if (!data) return;

      document.querySelectorAll('.mind-stream-btn').forEach((btn) => {
        const isSelected = btn.dataset.stream === streamKey;
        btn.className = isSelected
          ? 'mind-stream-btn rounded-xl border border-gold bg-gold/15 p-3 text-left transition'
          : 'mind-stream-btn rounded-xl border border-white/10 bg-surface p-3 text-left transition hover:border-gold/40';
      });

      document.getElementById('stream-code').textContent = data.code;
      document.getElementById('stream-title').textContent = data.title;
      document.getElementById('stream-desc').textContent = data.desc;
    }

    /* -----------------------------------------------------------------------
       Close-Up Magnifier Loupe
       ----------------------------------------------------------------------- */
    function setInspectArtwork(key) {
      const asset = INSPECT_ASSETS[key];
      if (!asset) return;
      state.inspectArtwork = key;

      const img = document.getElementById('inspect-image');
      delete img.dataset.fallbackApplied;
      img.src = asset.src;
      img.alt = asset.alt;
      document.getElementById('inspect-caption').textContent = asset.caption;

      ['back', 'front', 'mockup'].forEach((k) => {
        const btn = document.getElementById('inspect-btn-' + k);
        if (!btn) return;
        btn.className = k === key
          ? 'rounded-lg border border-gold bg-gold/15 px-3 py-1.5 font-semibold text-goldLight transition'
          : 'rounded-lg border border-white/15 bg-surface px-3 py-1.5 text-stone-300 transition hover:border-gold/50 hover:text-white';
      });

      syncLoupeBackground();
    }

    function toggleLoupe() {
      state.loupeEnabled = !state.loupeEnabled;
      const lens = document.getElementById('loupe-lens');
      const statusText = document.getElementById('loupe-status-text');
      const btn = document.getElementById('loupe-toggle-btn');

      statusText.textContent = state.loupeEnabled ? 'ON' : 'OFF';
      btn.setAttribute('aria-pressed', String(state.loupeEnabled));
      if (!state.loupeEnabled) {
        lens.style.display = 'none';
      } else {
        syncLoupeBackground();
      }
    }

    function syncLoupeBackground() {
      const img = document.getElementById('inspect-image');
      const lens = document.getElementById('loupe-lens');
      if (!img || !lens) return;
      lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
    }

    function handleLoupeEnter() {
      if (!state.loupeEnabled) return;
      syncLoupeBackground();
      document.getElementById('loupe-lens').style.display = 'block';
    }

    function handleLoupeLeave() {
      document.getElementById('loupe-lens').style.display = 'none';
    }

    function updateLoupePosition(clientX, clientY) {
      if (!state.loupeEnabled) return;
      const container = document.getElementById('loupe-container');
      const lens = document.getElementById('loupe-lens');
      const rect = container.getBoundingClientRect();

      const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
      const y = Math.max(0, Math.min(clientY - rect.top, rect.height));

      const zoom = 2.2;
      const bgW = rect.width * zoom;
      const bgH = rect.height * zoom;
      const bgX = -(x * zoom - lens.offsetWidth / 2);
      const bgY = -(y * zoom - lens.offsetHeight / 2);

      lens.style.display = 'block';
      lens.style.left = x + 'px';
      lens.style.top = y + 'px';
      lens.style.backgroundSize = `${bgW}px ${bgH}px`;
      lens.style.backgroundPosition = `${bgX}px ${bgY}px`;
    }

    function handleLoupeMove(e) {
      updateLoupePosition(e.clientX, e.clientY);
    }

    function handleLoupeTouch(e) {
      if (!state.loupeEnabled || !e.touches || !e.touches.length) return;
      updateLoupePosition(e.touches[0].clientX, e.touches[0].clientY);
    }

    /* -----------------------------------------------------------------------
       Purchase Selection, Cart Drawer & Simulated Stripe Checkout
       ----------------------------------------------------------------------- */
    function scrollToPurchase() {
      const el = document.getElementById('purchase');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }

    function selectColor(btn) {
      state.selectedColor = btn.dataset.color;
      document.getElementById('selected-color-label').textContent = state.selectedColor;

      document.querySelectorAll('.color-btn').forEach((b) => {
        const active = b === btn;
        b.className = active
          ? 'color-btn flex items-center gap-3 rounded-xl border-2 border-gold bg-surface px-4 py-3 text-left transition'
          : 'color-btn flex items-center gap-3 rounded-xl border border-white/15 bg-surface/60 px-4 py-3 text-left transition hover:border-gold/50';
      });
      syncSelectionLabels();
    }

    function selectSize(size) {
      state.selectedSize = size;
      document.querySelectorAll('.size-btn').forEach((btn) => {
        const active = btn.dataset.size === size;
        btn.className = active
          ? 'size-btn rounded-xl border-2 border-gold bg-gold/15 py-3 font-mono text-xs font-bold text-goldLight transition'
          : 'size-btn rounded-xl border border-white/15 bg-surface py-3 font-mono text-xs font-semibold text-stone-200 transition hover:border-gold/60';
      });
      syncSelectionLabels();
    }

    function adjustQuantity(delta) {
      state.quantity = Math.max(1, Math.min(25, state.quantity + delta));
      document.getElementById('quantity-value').textContent = String(state.quantity);
    }

    function syncSelectionLabels() {
      const shortColor = state.selectedColor.startsWith('Black') ? 'BLACK' : 'EXTRA VARIANT';
      document.getElementById('active-variant-summary').textContent = `${shortColor} • SIZE ${state.selectedSize}`;
      const mobileVar = document.getElementById('mobile-bar-variant');
      if (mobileVar) mobileVar.textContent = `${shortColor} / ${state.selectedSize}`;
    }

    function showPurchaseFeedback(msg) {
      const box = document.getElementById('purchase-feedback');
      box.textContent = msg;
      box.classList.remove('hidden');
    }

    function addCurrentSelectionToCart(openCheckoutImmediately) {
      const existingIndex = state.cart.findIndex(
        (item) => item.color === state.selectedColor && item.size === state.selectedSize
      );

      if (existingIndex > -1) {
        state.cart[existingIndex].qty += state.quantity;
      } else {
        state.cart.push({
          id: `${state.selectedColor}-${state.selectedSize}`,
          name: state.productName,
          color: state.selectedColor,
          size: state.selectedSize,
          qty: state.quantity,
          variantId: state.printfulVariantId || 'PRINTFUL-001'
        });
      }

      renderCartDrawer();
      showPurchaseFeedback(
        `Added ${state.quantity} × ${state.productName} (${state.selectedColor}, Size ${state.selectedSize}) to bag.`
      );

      if (openCheckoutImmediately) {
        openStripeCheckoutModal();
      } else {
        toggleCartDrawer(true);
      }
    }

    function updateCartItemQty(index, delta) {
      if (!state.cart[index]) return;
      const nextQty = state.cart[index].qty + delta;
      if (nextQty <= 0) {
        state.cart.splice(index, 1);
      } else {
        state.cart[index].qty = nextQty;
      }
      renderCartDrawer();
    }

    function renderCartDrawer() {
      const container = document.getElementById('cart-items-container');
      const badge = document.getElementById('cart-count-badge');
      const subtotalEl = document.getElementById('cart-subtotal');

      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      badge.textContent = String(totalCount);

      if (state.cart.length === 0) {
        container.innerHTML = `
          <div class="rounded-xl border border-dashed border-white/15 bg-obsidian p-6 text-center">
            <div class="font-mono text-xs text-stone-400">YOUR BAG IS EMPTY</div>
            <p class="mt-1.5 text-xs text-stone-500">
              Add the Thousand Things Oversized Tee to begin your acquisition.
            </p>
          </div>
        `;
        subtotalEl.textContent = formatShortPrice();
        return;
      }

      container.innerHTML = state.cart
        .map((item, idx) => {
          const linePrice =
            typeof state.unitPrice === 'number' && state.unitPrice > 0
              ? '$' + (state.unitPrice * item.qty).toFixed(2)
              : '$--.-- [SET PRICE]';
          return `
            <div class="rounded-xl border border-white/10 bg-obsidian p-3.5">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="font-display text-xs font-bold text-white">${item.name}</div>
                  <div class="mt-0.5 font-mono text-[11px] text-gold">${item.color} • SIZE ${item.size}</div>
                  <div class="font-mono text-[10px] text-stone-500">REF: ${item.variantId}</div>
                </div>
                <div class="font-mono text-xs font-bold text-goldLight">${linePrice}</div>
              </div>
              <div class="mt-3 flex items-center justify-between">
                <span class="font-mono text-[10px] text-stone-400">QUANTITY</span>
                <div class="inline-flex items-center rounded-lg border border-white/15 bg-surface">
                  <button type="button" onclick="updateCartItemQty(${idx}, -1)" class="px-2.5 py-1 font-mono text-xs text-white hover:text-gold">−</button>
                  <span class="px-2 font-mono text-xs font-bold text-goldLight">${item.qty}</span>
                  <button type="button" onclick="updateCartItemQty(${idx}, 1)" class="px-2.5 py-1 font-mono text-xs text-white hover:text-gold">+</button>
                </div>
              </div>
            </div>
          `;
        })
        .join('');

      if (typeof state.unitPrice === 'number' && state.unitPrice > 0) {
        const total = state.unitPrice * totalCount;
        subtotalEl.textContent = '$' + total.toFixed(2);
      } else {
        subtotalEl.textContent = '$--.-- [SET PRICE]';
      }
    }

    function toggleCartDrawer(open) {
      const drawer = document.getElementById('cart-drawer');
      const backdrop = document.getElementById('cart-drawer-backdrop');
      if (open) {
        backdrop.classList.remove('hidden');
        drawer.classList.remove('translate-x-full');
      } else {
        drawer.classList.add('translate-x-full');
        backdrop.classList.add('hidden');
      }
    }

    function openStripeCheckoutModal() {
      // Ensure at least current selection is included if user clicked Buy Now
      if (state.cart.length === 0) {
        state.cart.push({
          id: `${state.selectedColor}-${state.selectedSize}`,
          name: state.productName,
          color: state.selectedColor,
          size: state.selectedSize,
          qty: state.quantity,
          variantId: state.printfulVariantId || 'PRINTFUL-001'
        });
        renderCartDrawer();
      }

      toggleCartDrawer(false);
      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      document.getElementById('checkout-item-count').textContent = `${totalCount} × ${state.productName}`;
      document.getElementById('checkout-total-display').textContent =
        typeof state.unitPrice === 'number' && state.unitPrice > 0
          ? '$' + (state.unitPrice * totalCount).toFixed(2)
          : '$--.-- [SET PRICE]';

      document.getElementById('stripe-sim-form').classList.remove('hidden');
      document.getElementById('stripe-sim-success').classList.add('hidden');
      const modal = document.getElementById('stripe-modal-backdrop');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    }

    function closeStripeCheckoutModal() {
      const modal = document.getElementById('stripe-modal-backdrop');
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    function handleSimulatedStripeSubmit(e) {
      e.preventDefault();
      const totalCount = state.cart.reduce((sum, item) => sum + item.qty, 0);
      const summaryLines = state.cart
        .map((i) => `${i.qty}× ${i.color} (${i.size})`)
        .join(', ');

      document.getElementById('stripe-sim-form').classList.add('hidden');
      document.getElementById('stripe-sim-success').classList.remove('hidden');
      document.getElementById('stripe-success-summary').textContent =
        `Simulated Stripe session recorded for ${totalCount} item(s): ${summaryLines}. Connect live Stripe & Printful webhooks to process real orders.`;
    }

    /* -----------------------------------------------------------------------
       Size Guide & Fit Preference Helper
       ----------------------------------------------------------------------- */
    function setMeasurementUnit(unit) {
      state.measurementUnit = unit;
      const btnIn = document.getElementById('unit-btn-in');
      const btnCm = document.getElementById('unit-btn-cm');

      if (unit === 'in') {
        btnIn.className = 'rounded-lg bg-gold px-4 py-2 font-bold text-obsidian transition';
        btnCm.className = 'rounded-lg px-4 py-2 font-semibold text-stone-300 transition hover:text-white';
      } else {
        btnCm.className = 'rounded-lg bg-gold px-4 py-2 font-bold text-obsidian transition';
        btnIn.className = 'rounded-lg px-4 py-2 font-semibold text-stone-300 transition hover:text-white';
      }

      document.querySelectorAll('.unit-label').forEach((el) => {
        el.textContent = unit.toUpperCase();
      });
      renderSizeGuideTable();
    }

    function formatMeasure(valInInches) {
      if (state.measurementUnit === 'cm') {
        return (valInInches * 2.54).toFixed(1);
      }
      return valInInches.toFixed(1);
    }

    function renderSizeGuideTable() {
      const tbody = document.getElementById('size-guide-tbody');
      tbody.innerHTML = SIZE_CHART_IN.map((row) => `
        <tr class="hover:bg-surface/60">
          <td class="px-4 py-3 font-bold text-white">${row.size}</td>
          <td class="px-4 py-3">${formatMeasure(row.chest)}</td>
          <td class="px-4 py-3">${formatMeasure(row.length)}</td>
          <td class="px-4 py-3">${formatMeasure(row.shoulder)}</td>
          <td class="px-4 py-3">
            <button
              type="button"
              onclick="selectSize('${row.size}'); scrollToPurchase();"
              class="rounded border border-gold/40 px-2.5 py-1 font-mono text-[11px] text-gold transition hover:bg-gold hover:text-obsidian"
            >
              PICK ${row.size}
            </button>
          </td>
        </tr>
      `).join('');
    }

    function setFitStyle(style) {
      state.fitStyle = style;
      const stdBtn = document.getElementById('fit-style-standard');
      const boxyBtn = document.getElementById('fit-style-boxy');

      if (style === 'standard') {
        stdBtn.className = 'rounded-xl border border-gold bg-gold/15 px-3 py-2.5 font-semibold text-goldLight transition';
        boxyBtn.className = 'rounded-xl border border-white/15 bg-obsidian px-3 py-2.5 text-stone-300 transition hover:border-gold/50';
      } else {
        boxyBtn.className = 'rounded-xl border border-gold bg-gold/15 px-3 py-2.5 font-semibold text-goldLight transition';
        stdBtn.className = 'rounded-xl border border-white/15 bg-obsidian px-3 py-2.5 text-stone-300 transition hover:border-gold/50';
      }
      updateFitRecommendation();
    }

    function getRecommendedSizeKey() {
      const height = document.getElementById('fit-height-select').value;
      const map = {
        compact: { standard: 'M', boxy: 'L' },
        mid: { standard: 'L', boxy: 'XL' },
        tall: { standard: 'XL', boxy: '2XL' }
      };
      return (map[height] && map[height][state.fitStyle]) || 'L';
    }

    function updateFitRecommendation() {
      const rec = getRecommendedSizeKey();
      document.getElementById('fit-rec-size').textContent = `SIZE ${rec}`;
      document.getElementById('fit-rec-note').textContent =
        state.fitStyle === 'boxy'
          ? 'Leans into a wider, extra-roomy boxy drop across the chest and shoulders.'
          : 'Delivers a balanced oversized drape with clean room across the torso and sleeves.';
    }

    function applySuggestedSize() {
      const rec = getRecommendedSizeKey();
      selectSize(rec);
      scrollToPurchase();
    }

    /* -----------------------------------------------------------------------
       Reviews Empty State & Store Owner Preview Toggle
       ----------------------------------------------------------------------- */
    function toggleReviewPreviewMode() {
      state.reviewPreviewEnabled = !state.reviewPreviewEnabled;
      const emptyEl = document.getElementById('reviews-empty-state');
      const previewEl = document.getElementById('reviews-preview-state');
      const stateLabel = document.getElementById('review-preview-state');

      emptyEl.classList.toggle('hidden', state.reviewPreviewEnabled);
      previewEl.classList.toggle('hidden', !state.reviewPreviewEnabled);
      stateLabel.textContent = state.reviewPreviewEnabled ? 'ON (LAYOUT PREVIEW)' : 'OFF (EMPTY STATE)';
      stateLabel.className = state.reviewPreviewEnabled ? 'font-bold text-gold' : 'font-bold text-stone-400';
    }

    /* -----------------------------------------------------------------------
       Drop List Signup Form
       ----------------------------------------------------------------------- */
    function handleDropSignup(e) {
      e.preventDefault();
      const input = document.getElementById('drop-email');
      const conf = document.getElementById('drop-list-confirmation');
      const email = input.value.trim();
      if (!email) return;

      conf.textContent = `REGISTERED // ${email} is logged for future Genius Retard drop alerts. Current active release: THOUSAND THINGS OVERSIZED TEE.`;
      conf.classList.remove('hidden');
      input.value = '';
    }

    /* -----------------------------------------------------------------------
       Scroll Telemetry & Escape Key Handler
       ----------------------------------------------------------------------- */
    window.addEventListener('scroll', () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100)) : 0;
      const bar = document.getElementById('scroll-progress');
      if (bar) bar.style.width = progress + '%';
    });

    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        toggleCartDrawer(false);
        closeStripeCheckoutModal();
      }
    });

    // Initial Render
    document.addEventListener('DOMContentLoaded', () => {
      syncPriceDisplays();
      syncSelectionLabels();
      renderSizeGuideTable();
      updateFitRecommendation();
      renderCartDrawer();
      syncLoupeBackground();
    });
  </script>
</body>
</html>
