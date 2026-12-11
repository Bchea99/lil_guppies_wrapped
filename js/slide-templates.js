function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

export const TEMPLATES = {
  'opening-acts': ({ acts }) => `<section class="slide" id="slideOpening">
<svg aria-hidden="true" class="absolute inset-0 w-full h-full pointer-events-none">
<defs>
<pattern height="150" id="coastalFishPattern" patternunits="userSpaceOnUse" width="220">
<path d="M0 32 Q 55 20, 110 32 T 220 32" fill="none" stroke="#ffffff" stroke-opacity="0.22" stroke-width="2"></path>
<path d="M0 108 Q 55 96, 110 108 T 220 108" fill="none" stroke="#ffffff" stroke-opacity="0.18" stroke-width="2"></path>
<g fill="#ffffff" fill-opacity="0.22" transform="translate(26, 44) scale(0.55)">
<path d="M92 32C78 14 52 8 28 18L4 6L12 32L4 58L28 46C52 56 78 50 92 32ZM104 32L120 20V44L104 32Z"></path>
</g>
<g fill="#ffffff" fill-opacity="0.2" transform="translate(185, 86) scale(-0.48, 0.48)">
<path d="M92 32C78 14 52 8 28 18L4 6L12 32L4 58L28 46C52 56 78 50 92 32ZM104 32L120 20V44L104 32Z"></path>
</g>
<circle cx="152" cy="54" fill="none" r="3.5" stroke="#ffffff" stroke-opacity="0.28" stroke-width="1.5"></circle>
<circle cx="160" cy="44" fill="none" r="2.2" stroke="#ffffff" stroke-opacity="0.24" stroke-width="1.5"></circle>
<circle cx="44" cy="118" fill="none" r="3" stroke="#ffffff" stroke-opacity="0.24" stroke-width="1.5"></circle>
</pattern>
</defs>
<rect fill="url(#coastalFishPattern)" height="100%" width="100%"></rect>
</svg>
<div class="relative z-10 flex-1 w-full my-auto">
<div class="opening-stage justify-between py-2" data-act="0">
<div>
<h2 class="anim-up delay-1 font-display text-4xl sm:text-5xl text-zinc-950 tracking-tight" style="font-weight: 500; text-align: center; line-height: 1.15;">
            ${escapeHtml(acts[0].headline)}
          </h2>
<div class="flex flex-col items-center gap-3" style="margin-top: 2rem; text-align: center;">
<p class="text-2xl font-extrabold text-zinc-900 leading-snug">
              ${escapeHtml(acts[0].setup)}
            </p>
<div class="anim-pop inline-flex items-center justify-center rounded-2xl bg-zinc-950/85 backdrop-blur-md border border-white/20 px-3 py-2 shadow-xl" id="slide1TacomaBadge">
<img alt="" class="w-20 h-11 pixelated animate-tacoma-bounce" height="48" src="./assets/sprites/tacoma-crew.svg" width="84"/>
</div>
<div class="w-full bg-zinc-950/15 backdrop-blur-sm border border-zinc-950/15 rounded-2xl px-3.5 py-2.5 flex items-center justify-between">
<span class="text-xs font-bold text-zinc-900">${escapeHtml(acts[0].beginPrompt)}</span>
</div>
<button class="interactive-el w-full min-h-[64px] py-4 px-6 rounded-3xl bg-[#F5E614] hover:bg-yellow-300 text-zinc-950 font-black text-base sm:text-lg uppercase tracking-wider flex items-center justify-center gap-3 shadow-2xl border-2 border-zinc-950 transition transform active:scale-95 hidden" id="unmuteBannerBtn" type="button">
<span class="text-2xl leading-none">▶</span>
<span>${escapeHtml(acts[0].beginButton)}</span>
</button>
</div>
</div>
</div>
<div class="opening-stage justify-center space-y-5" data-act="1">
<p class="font-display text-4xl sm:text-5xl text-zinc-950 tracking-tight leading-[0.95]" style="font-weight: 500;">
          ${escapeHtml(acts[1].headline)}
        </p>
<blockquote class="font-syne italic text-4xl sm:text-5xl text-zinc-950 leading-[1.08] tracking-tight drop-shadow-sm">
          “<span>${escapeHtml(acts[1].quote)}</span>”
        </blockquote>
<div class="bg-zinc-950/80 backdrop-blur-md border border-white/15 rounded-2xl p-4 text-white">
<p class="text-sm text-zinc-200 font-semibold mt-1">
            ${escapeHtml(acts[1].setup)}
          </p>
</div>
</div>
<div class="opening-stage justify-center space-y-5" data-act="2">
<h2 class="font-display text-4xl sm:text-5xl text-zinc-950 uppercase leading-[0.95]">
          ${escapeHtml(acts[2].headline)} <span data-bind="year"></span> ${escapeHtml(acts[2].headlineEnd)}
        </h2>
<div class="bg-zinc-950/90 backdrop-blur-md border border-white/20 rounded-3xl p-4 shadow-2xl space-y-2">
<div class="flex items-center justify-between">
<div>
<p class="text-sm text-white font-semibold">${escapeHtml(acts[2].skipPrompt)}</p>
</div>
<div class="w-11 h-11 rounded-full bg-[#F5E614] text-black flex items-center justify-center font-black text-xl">
              🎣
            </div>
</div>
</div>
</div>
</div>
<div class="relative z-10 space-y-2.5">
<div class="bg-zinc-950/20 backdrop-blur-sm border border-zinc-950/15 rounded-2xl p-2.5 space-y-1.5">
<div class="flex items-center justify-between text-[10px] font-black uppercase tracking-wider text-zinc-950">
<span id="actFlowLabel"></span>
<span id="actFlowTimer"></span>
</div>
<div class="grid grid-cols-3 gap-1.5">
<div class="h-1.5 rounded-full bg-zinc-950/25 overflow-hidden">
<div class="h-full bg-zinc-950 rounded-full transition-none" id="actBar0" style="width: 0%;"></div>
</div>
<div class="h-1.5 rounded-full bg-zinc-950/25 overflow-hidden">
<div class="h-full bg-zinc-950 rounded-full transition-none" id="actBar1" style="width: 0%;"></div>
</div>
<div class="h-1.5 rounded-full bg-zinc-950/25 overflow-hidden">
<div class="h-full bg-zinc-950 rounded-full transition-none" id="actBar2" style="width: 0%;"></div>
</div>
</div>
</div>
</div>
</section>`,

  'title-drop': ({ copy, tagline }) => `<section class="slide" id="slideWrappedTitle">
<svg class="absolute -right-12 top-20 w-72 h-72 text-sky-400/15 float-slow pointer-events-none" fill="none" viewbox="0 0 200 200">
<circle cx="100" cy="100" r="90" stroke="currentColor" stroke-width="10"></circle>
<circle cx="100" cy="100" r="62" stroke="currentColor" stroke-width="8"></circle>
<circle cx="100" cy="100" r="34" stroke="currentColor" stroke-width="6"></circle>
</svg>
<svg class="absolute -left-8 bottom-24 w-80 h-44 text-sky-300/10 pointer-events-none" fill="currentColor" viewbox="0 0 320 160">
<path d="M245 80C215 35 150 20 85 45L20 15L42 80L20 145L85 115C150 140 215 125 245 80ZM275 80L315 50V110L275 80Z"></path>
</svg>
<div class="relative z-10 mt-2">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-[#F5E614] text-zinc-950 text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h1 class="anim-up delay-1 font-display text-5xl sm:text-6xl text-white uppercase tracking-tight mt-3 drop-shadow-lg">
<span data-bind="clubName"></span>
</h1>
<div class="anim-pop inline-block bg-[#F5E614] text-zinc-950 font-display text-4xl sm:text-5xl px-4 py-2 rounded-2xl mt-3 -rotate-1 shadow-2xl">
<span data-bind="year"></span> ${escapeHtml(copy.title)}
      </div>
</div>
<div class="photo-trigger anim-pop w-full h-44 rounded-3xl border-2 border-[#F5E614]/80 bg-zinc-950 shadow-2xl my-auto" data-photo-slot="photoClub" data-photo-title-bind="clubName">
<img alt="Club Squad" class="w-full h-full object-cover" data-photo-img="photoClub" loading="lazy"/>
<span class="photo-zoom-badge">${escapeHtml(copy.expandLabel)}</span>
</div>
<div class="relative z-10 space-y-3">
<p class="anim-up delay-2 font-syne italic text-2xl sm:text-3xl text-sky-200 leading-snug">
        “<span>${escapeHtml(tagline)}</span>”
      </p>
<div class="anim-up delay-3 flex items-center justify-between bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3.5">
<div>
<p class="text-xs uppercase tracking-wider text-[#F5E614] font-bold">${escapeHtml(copy.prompt)}</p>
<p class="text-sm text-white font-semibold">${escapeHtml(copy.hint)}</p>
</div>
<div class="w-10 h-10 rounded-full bg-[#F5E614] text-black flex items-center justify-center font-black text-lg">
          🌊
        </div>
</div>
</div>
</section>`,

  'big-totals': ({ copy, hero, cards, comparison }) => `<section class="slide">
<div class="absolute top-0 inset-x-0 h-48 bg-[#F5E614] wrapped-stripe rounded-b-[36px] pointer-events-none"></div>
<div class="relative z-10">
<p class="anim-up text-xs font-black uppercase tracking-widest text-black bg-white/90 inline-block px-3 py-1 rounded-full">
        ${escapeHtml(copy.badge)}
      </p>
<h2 class="anim-up delay-1 font-display text-3xl sm:text-4xl text-black mt-2">
        ${escapeHtml(copy.headline)}
      </h2>
</div>
<div class="relative z-10 my-auto space-y-3.5">
<div class="anim-pop bg-gradient-to-br from-[#F5E614] to-[#d9cb00] text-black rounded-3xl p-5 shadow-2xl">
<div class="flex items-center justify-between">
<span class="text-xs font-black uppercase tracking-wider opacity-80">${escapeHtml(hero.label)}</span>
<span class="text-2xl">${escapeHtml(hero.emoji)}</span>
</div>
<div class="font-display text-6xl sm:text-7xl mt-1 tracking-tighter" data-bind="${escapeHtml(hero.stat)}" id="fishCounter"></div>
</div>
<div class="grid grid-cols-2 gap-3">
<div class="anim-up delay-2 bg-zinc-900 border border-white/10 rounded-3xl p-4">
<span class="text-xs font-bold uppercase text-zinc-400">${escapeHtml(cards[0].label)}</span>
<div class="font-display text-4xl text-[#00E5FF] mt-1" data-bind="${escapeHtml(cards[0].stat)}"></div>
<p class="text-[11px] text-zinc-400 mt-1">${escapeHtml(cards[0].sub)}</p>
</div>
<div class="anim-up delay-3 bg-zinc-900 border border-white/10 rounded-3xl p-4">
<span class="text-xs font-bold uppercase text-zinc-400">${escapeHtml(cards[1].label)}</span>
<div class="font-display text-4xl text-[#FF4F5E] mt-1" data-bind="${escapeHtml(cards[1].stat)}"></div>
<p class="text-[11px] text-zinc-400 mt-1">${escapeHtml(cards[1].sub)}</p>
</div>
</div>
<div class="anim-up delay-4 bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 flex items-center gap-3">
<span class="text-2xl">🎬</span>
<p class="text-xs sm:text-sm font-semibold text-zinc-200 leading-snug">
          ${escapeHtml(copy.comparisonLead)} <span class="text-[#F5E614] font-extrabold">${escapeHtml(comparison)}</span>.
        </p>
</div>
</div>
<div class="relative z-10 text-center">
<span class="text-[11px] uppercase tracking-widest text-zinc-500 font-bold">${escapeHtml(copy.footer)}</span>
</div>
</section>`,

  'top-species': ({ copy }) => `<section class="slide">
<div class="relative z-10">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-[#00E5FF] text-black text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h2 class="anim-up delay-1 font-display text-3xl text-white mt-2">
        ${escapeHtml(copy.headline)} <span data-bind="year"></span>.
      </h2>
</div>
<div class="anim-pop relative z-10 bg-gradient-to-tr from-[#00E5FF] via-[#38bdf8] to-[#818cf8] p-1 rounded-3xl shadow-2xl my-2">
<div class="bg-zinc-950 rounded-[22px] p-4 flex items-center gap-4">
<div class="photo-trigger w-20 h-20 rounded-2xl bg-gradient-to-br from-[#00E5FF] to-blue-600 flex items-center justify-center shrink-0 shadow-lg" data-photo-slot="photoSpecies" data-photo-title-bind="species1Name">
<svg class="w-12 h-12 text-zinc-950" data-photo-fallback="photoSpecies" fill="currentColor" viewbox="0 0 64 64">
<path d="M52 32c-6-11-19-16-33-11L6 14l5 18-5 18 13-7c14 5 27 0 33-11zm6 0l6-7v14l-6-7z"></path>
<circle cx="43" cy="29" fill="#00E5FF" r="2.5"></circle>
</svg>
<img alt="Top Species" class="hidden w-full h-full object-cover" data-photo-img="photoSpecies" loading="lazy"/>
<span class="photo-zoom-badge hidden" data-photo-badge="photoSpecies" style="padding: 1px 5px; bottom: 3px; right: 3px;">🔍</span>
</div>
<div class="min-w-0">
<div class="text-xs font-black uppercase tracking-wider text-[#00E5FF]">${escapeHtml(copy.topLabel)}</div>
<div class="font-display text-2xl sm:text-3xl text-white truncate" data-bind="species1Name"></div>
<div class="inline-flex items-center gap-1.5 mt-1 px-2.5 py-0.5 rounded-full bg-[#00E5FF]/20 text-[#00E5FF] text-xs font-extrabold" data-requires="species1Pct">
<span data-bind="species1Pct"></span> ${escapeHtml(copy.shareLabel)}
          </div>
</div>
</div>
</div>
<div class="relative z-10 bg-white/5 border border-white/10 rounded-3xl p-4 space-y-2.5" data-requires-any="species2Name species3Name species4Name species5Name">
<div class="text-[11px] font-black uppercase tracking-widest text-zinc-400">${escapeHtml(copy.runnerUpLabel)}</div>
<div class="anim-up delay-2 flex items-center justify-between text-sm font-bold border-b border-white/10 pb-2" data-requires="species2Name">
<div class="flex items-center gap-2.5">
<span class="w-6 h-6 rounded-full bg-white/10 text-xs flex items-center justify-center font-black text-[#00E5FF]">2</span>
<span data-bind="species2Name"></span>
</div>
<span class="text-zinc-400 font-extrabold" data-bind="species2Count"></span>
</div>
<div class="anim-up delay-3 flex items-center justify-between text-sm font-bold border-b border-white/10 pb-2" data-requires="species3Name">
<div class="flex items-center gap-2.5">
<span class="w-6 h-6 rounded-full bg-white/10 text-xs flex items-center justify-center font-black text-[#00E5FF]">3</span>
<span data-bind="species3Name"></span>
</div>
<span class="text-zinc-400 font-extrabold" data-bind="species3Count"></span>
</div>
<div class="anim-up delay-4 flex items-center justify-between text-sm font-bold border-b border-white/10 pb-2" data-requires="species4Name">
<div class="flex items-center gap-2.5">
<span class="w-6 h-6 rounded-full bg-white/10 text-xs flex items-center justify-center font-black text-[#00E5FF]">4</span>
<span data-bind="species4Name"></span>
</div>
<span class="text-zinc-400 font-extrabold" data-bind="species4Count"></span>
</div>
<div class="anim-up delay-5 flex items-center justify-between text-sm font-bold" data-requires="species5Name">
<div class="flex items-center gap-2.5">
<span class="w-6 h-6 rounded-full bg-white/10 text-xs flex items-center justify-center font-black text-[#00E5FF]">5</span>
<span data-bind="species5Name"></span>
</div>
<span class="text-zinc-400 font-extrabold" data-bind="species5Count"></span>
</div>
</div>
</section>`,

  'mvp-lure': ({ copy }) => `<section class="slide">
<div class="relative z-10">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-black text-[#FF4F5E] text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h2 class="anim-up delay-1 font-display text-3xl text-white mt-2 leading-tight">
        ${escapeHtml(copy.headline)}
      </h2>
</div>
<div class="anim-pop relative z-10 bg-zinc-950/90 backdrop-blur-xl border border-white/15 rounded-3xl p-5 shadow-2xl">
<div class="flex items-center gap-4">
<div class="photo-trigger w-20 h-20 rounded-2xl bg-gradient-to-br from-[#F5E614] via-[#1DB954] to-emerald-700 flex items-center justify-center shrink-0 shadow-lg relative overflow-hidden" data-photo-slot="photoLure" data-photo-title-bind="topLureName">
<svg class="w-12 h-12 text-zinc-950 -rotate-12" data-photo-fallback="photoLure" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="3.2" viewbox="0 0 64 64">
<path d="M16 42C24 22 42 16 52 22C48 34 32 48 16 42Z" fill="currentColor" fill-opacity="0.25"></path>
<circle cx="43" cy="25" fill="currentColor" r="2"></circle>
<path d="M16 42L10 48M10 48C8 50 11 54 14 51M10 48C7 46 10 42 13 45"></path>
<path d="M32 41L29 49M29 49C27 52 31 54 33 51"></path>
</svg>
<img alt="MVP Lure" class="hidden w-full h-full object-cover" data-photo-img="photoLure" loading="lazy"/>
<span class="photo-zoom-badge hidden" data-photo-badge="photoLure" style="padding: 1px 5px; bottom: 3px; right: 3px;">🔍</span>
</div>
<div class="min-w-0 flex-1">
<div class="flex items-center justify-between">
<span class="text-[10px] font-black uppercase tracking-widest text-[#1DB954]">${escapeHtml(copy.trackBadge)}</span>
<span class="text-[#1DB954] text-base">♥</span>
</div>
<h3 class="font-display text-xl sm:text-2xl text-white leading-tight mt-0.5" data-bind="topLureName"></h3>
<p class="text-xs text-zinc-400 font-semibold mt-0.5">${escapeHtml(copy.hallOfFame)}</p>
</div>
</div>
<div class="mt-4">
<div class="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
<div class="w-4/5 h-full bg-[#1DB954] rounded-full"></div>
</div>
${copy.timestamp || copy.status ? `<div class="flex justify-between text-[10px] font-bold text-zinc-400 mt-1">
<span>${escapeHtml(copy.timestamp)}</span>
<span>${escapeHtml(copy.status)}</span>
</div>` : ''}
</div>
<div class="flex items-center justify-center gap-6 mt-2 text-white">
<span class="text-xs opacity-60">⇄</span>
<span class="text-base">⏮</span>
<div class="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-black shadow">
          ▶
        </div>
<span class="text-base">⏭</span>
<span class="text-xs text-[#1DB954]">↻</span>
</div>
</div>
<div class="relative z-10 space-y-2.5">
<div class="anim-up delay-3 bg-black/45 border border-white/15 rounded-2xl p-3.5 text-sm font-bold text-white" data-requires="topLureCatches topLureWins">
        ${escapeHtml(copy.resultsLead)} <span class="text-[#F5E614] font-black" data-bind="topLureCatches"></span> ${escapeHtml(copy.resultsMiddle)} <span class="text-[#F5E614] font-black" data-bind="topLureWins"></span> ${escapeHtml(copy.resultsEnd)}
      </div>
<div class="anim-up delay-4 bg-black/30 rounded-2xl p-3 text-xs text-white/90" data-requires="honorableLures">
<span class="font-black uppercase tracking-wider text-rose-200 block mb-1">${escapeHtml(copy.mentionsLabel)}</span>
<span class="font-semibold" data-bind="honorableLures"></span>
</div>
</div>
</section>`,

  'trophy-teaser': ({ copy }) => `<section class="slide">
<div class="absolute top-0 inset-x-0 h-44 wrapped-stripe opacity-60 pointer-events-none"></div>
<div class="absolute -bottom-20 -left-20 w-80 h-80 rounded-full bg-white/15 blur-3xl pointer-events-none"></div>
<svg class="absolute -right-14 bottom-16 w-72 h-72 text-black/15 float-slow pointer-events-none" fill="currentColor" viewbox="0 0 200 200">
<path d="M160 100c-18-32-62-42-110-25L15 55l12 45-12 45 35-20c48 17 92 7 110-25zm20 0l20-22v44l-20-22z"></path>
</svg>
<div class="relative z-10 my-auto">
<p class="anim-up inline-block px-3 py-1 rounded-full bg-black text-[#FF8500] text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </p>
<h2 class="transition-slam font-display text-6xl sm:text-7xl text-black uppercase mt-4 leading-[0.9]">
        ${escapeHtml(copy.headlineStart)}<br/>${escapeHtml(copy.headlineEnd)}<br/><span class="text-white drop-shadow-lg">${escapeHtml(copy.label)}</span>
</h2>
<p class="anim-up delay-3 text-black font-extrabold text-xl sm:text-2xl mt-5 leading-snug">
        ${escapeHtml(copy.lead)} <span class="text-white italic drop-shadow">${escapeHtml(copy.emphasis)}</span>.
      </p>
<p class="anim-up delay-4 text-black/80 font-extrabold text-sm mt-4 uppercase tracking-widest">
        ${escapeHtml(copy.hint)}
      </p>
</div>
</section>`,

  'records': ({ copy }) => `<section class="slide">
<div class="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[#FF8500]/25 blur-3xl pointer-events-none"></div>
<div class="relative z-10">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-[#FF8500]/15 border border-[#FF8500]/40 text-[#FF8500] text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
</div>
<div class="relative z-10 space-y-3 my-auto">
<div class="anim-pop bg-gradient-to-r from-[#FF8500] to-[#ff5400] text-black rounded-3xl p-4 shadow-xl">
<div class="flex items-center justify-between gap-3">
<div class="min-w-0 flex-1">
<div class="flex items-center justify-between">
<span class="text-[11px] font-black uppercase tracking-widest bg-black/15 px-2.5 py-0.5 rounded-full">
                ${escapeHtml(copy.trophyLabel)}
              </span>
<span class="text-xl hidden" data-photo-fallback="photoLunker">👑</span>
</div>
<div class="font-display text-2xl sm:text-3xl mt-2 leading-none" data-bind="biggestFishStat"></div>
<p class="text-xs sm:text-sm font-extrabold mt-1.5" data-requires-any="biggestFishAngler biggestFishLocation">
<span data-requires="biggestFishAngler">${escapeHtml(copy.caughtBy)} <span class="underline" data-bind="biggestFishAngler"></span></span>
<span data-requires="biggestFishLocation">${escapeHtml(copy.caughtAt)} <span data-bind="biggestFishLocation"></span></span>
</p>
</div>
<div class="photo-trigger w-20 h-20 rounded-2xl border-2 border-black/30 bg-zinc-950 shrink-0 shadow-lg" data-photo-slot="photoLunker" data-photo-sub-bind="biggestFishAngler" data-photo-title-bind="biggestFishStat">
<img alt="Biggest Lunker" class="w-full h-full object-cover" data-photo-img="photoLunker" loading="lazy"/>
<span class="photo-zoom-badge" style="padding: 1px 5px; bottom: 3px; right: 3px;">🔍</span>
</div>
</div>
</div>
<div class="lunker-anim photo-trigger relative h-44 rounded-3xl border-2 border-[#FF8500]/60 bg-zinc-950 shadow-2xl" data-photo-slot="photoLunker" data-photo-sub-bind="biggestFishAngler" data-photo-title-bind="biggestFishStat">
<img alt="Biggest Fish of the Year" class="w-full h-full object-cover" data-photo-img="photoLunker" loading="lazy"/>
<div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent px-3.5 pt-8 pb-2.5 pointer-events-none">
<span class="text-[10px] font-black uppercase tracking-widest text-[#FF8500]">${escapeHtml(copy.verifiedPhoto)}</span>
<div class="text-xs font-extrabold text-white truncate" data-bind="biggestFishStat"></div>
</div>
<span class="photo-zoom-badge">${escapeHtml(copy.expandLabel)}</span>
</div>
<div class="anim-up delay-2 bg-zinc-900 border border-white/10 rounded-3xl p-4" data-requires-any="mostCatchStat mostCatchAngler">
<div class="text-[11px] font-black uppercase tracking-widest text-[#F5E614]">
          ${escapeHtml(copy.sessionLabel)}
        </div>
<div class="font-display text-2xl text-white mt-1" data-bind="mostCatchStat"></div>
<p class="text-xs text-zinc-400 font-bold mt-0.5" data-requires="mostCatchAngler">
          ${escapeHtml(copy.hauledIn)} <span class="text-white" data-bind="mostCatchAngler"></span>
</p>
</div>
</div>
<div class="relative z-10 text-center">
<span class="text-[11px] text-zinc-500 font-bold uppercase tracking-widest" data-requires="biggestFishStat">${escapeHtml(copy.footer)}</span>
</div>
</section>`,

  'home-water': ({ copy }) => `<section class="slide">
<svg class="absolute inset-0 w-full h-full opacity-20 pointer-events-none text-emerald-400" fill="none" viewbox="0 0 400 700">
<path d="M-40 120 C 80 60, 180 220, 320 140 C 390 100, 440 180, 460 220" stroke="currentColor" stroke-width="2"></path>
<path d="M-40 170 C 90 110, 190 270, 330 190 C 400 150, 440 230, 460 270" stroke="currentColor" stroke-width="2"></path>
<path d="M-40 220 C 100 160, 200 320, 340 240 C 410 200, 440 280, 460 320" stroke="currentColor" stroke-width="2"></path>
<ellipse cx="210" cy="430" rx="150" ry="95" stroke="currentColor" stroke-width="2.5"></ellipse>
<ellipse cx="210" cy="430" rx="110" ry="65" stroke="currentColor" stroke-width="2"></ellipse>
<ellipse cx="210" cy="430" rx="65" ry="35" stroke="currentColor" stroke-width="2"></ellipse>
</svg>
<div class="relative z-10">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-emerald-400 text-black text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h2 class="anim-up delay-1 font-display text-3xl text-white mt-2">
        ${escapeHtml(copy.headline)}
      </h2>
</div>
<div class="anim-pop relative z-10 bg-emerald-400 text-zinc-950 rounded-3xl p-5 shadow-2xl my-auto">
<div class="flex items-start justify-between gap-3">
<div class="min-w-0 flex-1">
<span class="text-xs font-black uppercase tracking-wider opacity-75">${escapeHtml(copy.locationLabel)}</span>
<h3 class="font-display text-3xl mt-1 leading-none" data-bind="location1Name"></h3>
<div class="mt-3 inline-block px-3 py-1 rounded-full bg-zinc-950 text-white text-xs font-extrabold" data-requires="location1Visits">
<span data-bind="location1Visits"></span> ${escapeHtml(copy.locationSubtitle)}
          </div>
</div>
<div class="photo-trigger w-16 h-16 rounded-2xl bg-zinc-950 text-emerald-400 flex items-center justify-center shrink-0 shadow-lg" data-photo-slot="photoLocation" data-photo-title-bind="location1Name">
<svg class="w-7 h-7" data-photo-fallback="photoLocation" fill="currentColor" viewbox="0 0 24 24"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 010-5 2.5 2.5 0 010 5z"></path></svg>
<img alt="Home Water" class="hidden w-full h-full object-cover" data-photo-img="photoLocation" loading="lazy"/>
<span class="photo-zoom-badge hidden" data-photo-badge="photoLocation" style="padding: 1px 4px; bottom: 2px; right: 2px;">🔍</span>
</div>
</div>
</div>
<div class="relative z-10 text-center">
<span class="text-[11px] text-emerald-300/70 font-bold uppercase tracking-widest">${escapeHtml(copy.footer)}</span>
</div>
</section>`,

  'archetypes': ({ copy }) => `<section class="slide">
<div class="relative z-10">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-[#9D4EDD] text-white text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h2 class="anim-up delay-1 font-display text-3xl text-white mt-2">
        ${escapeHtml(copy.headline)}
      </h2>
</div>
<div class="relative z-10 space-y-2 my-auto">
<div class="anim-up delay-1 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span class="text-xl">🌅</span>
<div>
<div class="text-xs font-black text-[#F5E614]">${escapeHtml(copy.dawnLabel)}</div>
<div class="text-[11px] text-zinc-300">${escapeHtml(copy.dawnSubtitle)}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-xl bg-black/50 text-xs font-extrabold text-white" data-bind="supDawn"></span>
</div>
<div class="anim-up delay-2 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span class="text-xl">🌲</span>
<div>
<div class="text-xs font-black text-[#FF4F5E]">${escapeHtml(copy.donorLabel)}</div>
<div class="text-[11px] text-zinc-300">${escapeHtml(copy.donorSubtitle)}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-xl bg-black/50 text-xs font-extrabold text-white" data-bind="supDonor"></span>
</div>
<div class="anim-up delay-3 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span class="text-xl">⛈️</span>
<div>
<div class="text-xs font-black text-[#00E5FF]">${escapeHtml(copy.weatherLabel)}</div>
<div class="text-[11px] text-zinc-300">${escapeHtml(copy.weatherSubtitle)}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-xl bg-black/50 text-xs font-extrabold text-white" data-bind="supWeather"></span>
</div>
<div class="anim-up delay-4 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl p-3 flex items-center justify-between">
<div class="flex items-center gap-2.5">
<span class="text-xl">🥅</span>
<div>
<div class="text-xs font-black text-[#1DB954]">${escapeHtml(copy.netLabel)}</div>
<div class="text-[11px] text-zinc-300">${escapeHtml(copy.netSubtitle)}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-xl bg-black/50 text-xs font-extrabold text-white" data-bind="supNet"></span>
</div>
<div class="anim-up delay-5 bg-gradient-to-r from-[#9D4EDD] to-[#7b2cbf] rounded-2xl p-3 flex items-center justify-between shadow-lg">
<div class="flex items-center gap-2.5">
<span class="text-xl">⭐</span>
<div>
<div class="text-xs font-black text-white uppercase">${escapeHtml(copy.rookieLabel)}</div>
<div class="text-[11px] text-purple-100">${escapeHtml(copy.rookieSubtitle)}</div>
</div>
</div>
<span class="px-2.5 py-1 rounded-xl bg-black text-[#F5E614] text-xs font-black" data-bind="supRookie"></span>
</div>
</div>
</section>`,

  'receipt': ({ copy }) => `<section class="slide">
<div class="relative z-10 flex items-center justify-between">
<span class="text-xs font-black uppercase tracking-widest text-zinc-400">${escapeHtml(copy.badge)}</span>
<span class="text-xs font-bold text-[#1DB954]">${escapeHtml(copy.status)}</span>
</div>
<div class="anim-pop relative z-10 bg-[#1DB954] text-zinc-950 rounded-3xl p-4 shadow-2xl border-2 border-white/20 my-auto" id="shareCard">
<div class="flex items-center justify-between border-b-2 border-zinc-950/20 pb-2.5 mb-2.5">
<div>
<div class="font-display text-xl uppercase leading-none" data-bind="clubName"></div>
<div class="text-[11px] font-black uppercase tracking-widest mt-0.5"><span data-bind="year"></span> ${escapeHtml(copy.title)}</div>
</div>
<div class="photo-trigger w-10 h-10 rounded-full bg-zinc-950 text-[#1DB954] flex items-center justify-center font-black text-base border border-black/20" data-photo-slot="photoSummary" data-photo-title-bind="clubName">
<span data-photo-fallback="photoSummary">🎣</span>
<img alt="Summary Highlight" class="hidden w-full h-full object-cover" data-photo-img="photoSummary" loading="lazy"/>
</div>
</div>
<div class="grid grid-cols-2 gap-2 text-left">
<div class="bg-zinc-950 text-white rounded-2xl p-3" data-requires-any="species1Name species2Name species3Name">
<div class="text-[10px] font-black uppercase text-[#F5E614]">${escapeHtml(copy.speciesLabel)}</div>
<ol class="text-xs font-extrabold mt-1 space-y-0.5">
<li data-requires="species1Name">1. <span data-bind="species1Name"></span></li>
<li class="text-zinc-300" data-requires="species2Name">2. <span data-bind="species2Name"></span></li>
<li class="text-zinc-400" data-requires="species3Name">3. <span data-bind="species3Name"></span></li>
</ol>
</div>
<div class="bg-zinc-950 text-white rounded-2xl p-3 flex flex-col justify-between">
<div>
<div class="text-[10px] font-black uppercase text-[#00E5FF]">${escapeHtml(copy.fishLabel)}</div>
<div class="font-display text-3xl text-white mt-0.5" data-bind="totalFish"></div>
</div>
<div class="text-[10px] font-bold text-zinc-400" data-requires="totalTrips">
            ${escapeHtml(copy.fishLead)} <span data-bind="totalTrips"></span> ${escapeHtml(copy.fishEnd)}
          </div>
</div>
<div class="bg-zinc-950 text-white rounded-2xl p-3" data-requires="topLureName">
<div class="text-[10px] font-black uppercase text-[#FF4F5E]">${escapeHtml(copy.lureLabel)}</div>
<div class="text-xs font-extrabold mt-1 leading-snug" data-bind="topLureName"></div>
</div>
<div class="bg-zinc-950 text-white rounded-2xl p-3" data-requires="biggestFishStat">
<div class="text-[10px] font-black uppercase text-[#FF8500]">${escapeHtml(copy.catchLabel)}</div>
<div class="text-xs font-extrabold mt-1 leading-snug" data-bind="biggestFishStat"></div>
</div>
</div>
<div class="mt-2 bg-zinc-950 text-white rounded-2xl p-3 flex items-center justify-between" data-requires="anglerOfYear">
<div>
<div class="text-[10px] font-black uppercase tracking-wider text-[#1DB954]">${escapeHtml(copy.anglerLabel)}</div>
<div class="font-display text-lg text-white" data-bind="anglerOfYear"></div>
</div>
<span class="text-xl">🏆</span>
</div>
<div class="hidden mt-2 pt-2 border-t border-zinc-950/15" id="extraGalleryStrip">
<div class="flex items-center justify-between mb-1.5">
<span class="text-[9px] font-black uppercase tracking-wider text-zinc-950/80">${escapeHtml(copy.reelLabel)}</span>
</div>
<div class="grid grid-cols-3 gap-1.5">
<div class="photo-trigger hidden h-12 rounded-xl bg-zinc-950 border border-black/25" data-photo-slot="photoExtra1" data-photo-title-bind="photoExtra1Caption">
<img alt="Memory 1" class="w-full h-full object-cover hidden" data-photo-img="photoExtra1" loading="lazy"/>
<span class="photo-zoom-badge" style="padding: 0px 4px; bottom: 2px; right: 2px; font-size: 8px;">🔍</span>
</div>
<div class="photo-trigger hidden h-12 rounded-xl bg-zinc-950 border border-black/25" data-photo-slot="photoExtra2" data-photo-title-bind="photoExtra2Caption">
<img alt="Memory 2" class="w-full h-full object-cover hidden" data-photo-img="photoExtra2" loading="lazy"/>
<span class="photo-zoom-badge" style="padding: 0px 4px; bottom: 2px; right: 2px; font-size: 8px;">🔍</span>
</div>
<div class="photo-trigger hidden h-12 rounded-xl bg-zinc-950 border border-black/25" data-photo-slot="photoExtra3" data-photo-title-bind="photoExtra3Caption">
<img alt="Memory 3" class="w-full h-full object-cover hidden" data-photo-img="photoExtra3" loading="lazy"/>
<span class="photo-zoom-badge" style="padding: 0px 4px; bottom: 2px; right: 2px; font-size: 8px;">🔍</span>
</div>
</div>
</div>
</div>
<div class="relative z-10 interactive-el">
<button class="w-full py-3 px-4 rounded-2xl bg-white hover:bg-[#F5E614] text-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition shadow-lg" id="copyStatsBtn">
<svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.4" viewbox="0 0 24 24">
<rect height="13" rx="2" ry="2" width="13" x="9" y="9"></rect>
<path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
</svg>
<span id="copyBtnLabel">${escapeHtml(copy.copyLabel)}</span>
</button>
</div>
</section>`,

  'outro': ({ copy }) => `<section class="slide">
<svg class="absolute bottom-0 inset-x-0 w-full h-44 text-zinc-950 pointer-events-none" fill="currentColor" preserveaspectratio="none" viewbox="0 0 400 160">
<path d="M0 70 Q 100 50, 200 70 T 400 70 L 400 160 L 0 160 Z"></path>
<path d="M0 95 Q 120 115, 240 95 T 400 95 L 400 160 L 0 160 Z" opacity="0.7"></path>
</svg>
<div class="relative z-10 mt-2">
<span class="anim-up inline-block px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-[#F5E614] text-xs font-black uppercase tracking-widest">
        ${escapeHtml(copy.badge)}
      </span>
<h2 class="anim-up delay-1 font-display text-4xl sm:text-5xl text-white mt-3 leading-none drop-shadow">
        ${escapeHtml(copy.headline)} <span data-bind="year"></span>.
      </h2>
</div>
<div class="anim-pop relative z-10 bg-zinc-950/90 backdrop-blur-xl border border-white/15 rounded-3xl p-5 shadow-2xl my-auto">
<div class="text-xs font-black uppercase tracking-widest text-[#F5E614]" data-requires-any="openingTripDate openingTripLocation">
        ${escapeHtml(copy.firstCast)} <span data-bind="nextYear"></span>
</div>
<div class="font-display text-2xl text-white mt-1.5" data-bind="openingTripDate"></div>
<p class="text-sm text-zinc-300 font-bold mt-1 flex items-center gap-1.5" data-requires="openingTripLocation">
<span>📍</span>
<span data-bind="openingTripLocation"></span>
</p>
<div class="mt-4 pt-3 border-t border-white/10 flex items-center justify-between">
<span class="italic font-syne text-xl text-[#1DB954]">${escapeHtml(copy.goodbye)}</span>
<span class="text-xs text-zinc-400 font-semibold" data-requires-any="openingTripDate openingTripLocation">${escapeHtml(copy.footer)}</span>
</div>
</div>
<div class="relative z-10 flex gap-2.5 interactive-el">
<button class="flex-1 py-3.5 px-4 rounded-2xl bg-zinc-950 text-white hover:bg-black font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-white/20 shadow-xl transition" id="replayBtn">
<span>↻</span> ${escapeHtml(copy.replayLabel)}
      </button>
<button class="py-3.5 px-4 rounded-2xl bg-[#F5E614] text-black hover:bg-yellow-300 font-extrabold text-xs uppercase tracking-wider shadow-xl transition" id="outroCustomizeBtn">
        ${escapeHtml(copy.editLabel)}
      </button>
</div>
</section>`,
};
