<template>
  <section class="w-full grid grid-cols-1 md:grid-cols-2" style="min-height:100svh;">

    <div class="relative overflow-hidden group" style="min-height:50svh;">
      <NuxtImg src="/Image1.webp" alt="Sculpted Living, Quiet Luxury" loading="lazy"
        sizes="sm:100vw md:50vw" width="900" height="1100"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <h3 v-rise class="text-white mb-4" style="font-size:52px;line-height:1.08;letter-spacing:-0.04em;">
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;">Sculpted Living, </span>
          <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">Quiet Luxury</span>
        </h3>
        <a href="#" class="label-xs text-white border-b border-white/50 pb-0.5 hover:border-white transition-colors duration-200">
          View Lookbook
        </a>
      </div>
    </div>

    <div class="relative overflow-hidden group" style="min-height:50svh;">
      <NuxtImg src="/Image2.webp" alt="Crafted For Everyday Grace" loading="lazy"
        sizes="sm:100vw md:50vw" width="900" height="1100"
        class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 absolute inset-0" />
      <div class="absolute inset-0 bg-gradient-to-t from-black/55 via-black/15 to-transparent" />
      <div class="absolute inset-0 flex flex-col items-center justify-center text-center px-8">
        <h3 v-rise="{ delay: 120 }" class="text-white mb-4" style="font-size:52px;line-height:1.08;letter-spacing:-0.04em;">
          <span style="font-family:'Instrument Sans',sans-serif;font-weight:400;">Crafted For Everyday </span>
          <span style="font-family:'Playfair Display',serif;font-style:italic;font-weight:400;">Grace</span>
        </h3>
        <a href="#" class="label-xs text-white border-b border-white/50 pb-0.5 hover:border-white transition-colors duration-200">
          View Lookbook
        </a>
      </div>
    </div>

  </section>
</template>
