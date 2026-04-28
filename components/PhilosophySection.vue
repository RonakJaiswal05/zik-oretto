<template>
  <section class="w-full h-screen relative overflow-hidden flex items-center">
    <!-- Actual Figma background image -->
    <div class="absolute inset-0">
      <img
        src="https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/dc57869d-e4fe-4ac0-ab08-d9e0d7d46c5f"
        alt="Philosophy"
        class="w-full h-full object-cover"
      />
      <div class="absolute inset-0 bg-oretto-dark/80" />
    </div>

    <div class="relative px-[27px] max-w-4xl">
      <p class="text-[10px] uppercase tracking-widest2 text-white/50 mb-8" style="font-family:'Instrument Sans',sans-serif;">
        Our Philosophy
      </p>
      <blockquote style="font-family:'Instrument Sans',sans-serif;font-size:22px;line-height:1.55;letter-spacing:-0.02em;" class="text-white font-normal">
        Built on balance, driven by purpose.
        <span class="text-white/60"> Defined by timeless design and quiet luxury. We create with intention, valuing quality and endurance over trends. Everything we make reflects clarity, refinement, and lasting elegance.</span>
      </blockquote>
    </div>

    <!-- Vertical side text -->
    <div class="absolute right-[27px] top-1/2 -translate-y-1/2 hidden lg:block">
      <p
        class="text-white/15 text-[9px] uppercase tracking-[0.3em]"
        style="font-family:'Instrument Sans',sans-serif;writing-mode:vertical-rl;transform:rotate(180deg);"
      >
        Since 2020 — Oretto Studio
      </p>
    </div>
  </section>
</template>
