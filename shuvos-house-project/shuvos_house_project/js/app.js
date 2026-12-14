lucide.createIcons();
        document.getElementById('copyrightYear').textContent = new Date().getFullYear();

        // Toast Helper
        let toastTimer;
        function showToast(msg) {
            const toast = document.getElementById('sanctuaryToast');
            document.getElementById('toastMessage').textContent = msg;
            toast.classList.remove('translate-y-20', 'opacity-0');
            clearTimeout(toastTimer);
            toastTimer = setTimeout(() => {
                toast.classList.add('translate-y-20', 'opacity-0');
            }, 2600);
        }

        // Mobile Drawer Controls
        function toggleDrawer() {
            const drawer = document.getElementById('mobileDrawer');
            const btn = document.getElementById('drawerBtn');
            const opening = drawer.classList.contains('hidden');
            drawer.classList.toggle('hidden', !opening);
            btn.setAttribute('aria-expanded', String(opening));
        }

        function closeDrawer() {
            const drawer = document.getElementById('mobileDrawer');
            const btn = document.getElementById('drawerBtn');
            if (drawer) drawer.classList.add('hidden');
            if (btn) btn.setAttribute('aria-expanded', 'false');
        }

        // =====================================================================
        // ALL 7 UPLOADED SCENES DATA (ARTWORK + CAMERA MAPPING + PHOTO SLOT)
        // =====================================================================
        const homesteadScenes = [
            {
                id: 'scene-01',
                num: '01',
                badge: 'Exterior Heritage',
                badgeStyle: 'bg-[#c84b31]/20 text-[#f28b74] border-[#c84b31]/35',
                title: 'Red-Plinth Residence & White-Ringed Palm',
                shortTitle: 'Red-Plinth Residence',
                desc: 'Raised terracotta-red masonry plinth, pitched corrugated tin roofs, lattice veranda enclosure, and lime-washed betel-nut palms set in front of dense mango trees.',
                shortDesc: 'Terracotta-red raised plinth, corrugated tin roofs, and lattice veranda beneath mango and palm shade.',
                camera: 'homestead',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#13261d"/>
                    <circle cx="115" cy="74" r="56" fill="#183b2a"/>
                    <circle cx="228" cy="58" r="68" fill="#1f4935"/>
                    <circle cx="335" cy="76" r="54" fill="#173727"/>
                    <rect x="0" y="164" width="460" height="46" fill="#21472c"/>
                    <path d="M78 112 L142 64 L318 64 L382 112 Z" fill="#8b422e" stroke="#e2a856" stroke-width="1.5"/>
                    <path d="M120 112 L162 64 M162 112 L194 64 M204 112 L226 64 M246 112 L258 64 M288 112 L290 64 M330 112 L310 64" stroke="#572417" stroke-width="1.5"/>
                    <rect x="96" y="112" width="268" height="38" fill="#223128"/>
                    <path d="M96 122 H364 M96 132 H364 M96 142 H364 M128 112 V150 M160 112 V150 M300 112 V150 M332 112 V150" stroke="#e2a856" stroke-opacity="0.35" stroke-width="1"/>
                    <path d="M184 112 L230 82 L276 112 Z" fill="#6f3222" stroke="#e2a856" stroke-width="1.5"/>
                    <rect x="195" y="112" width="70" height="48" fill="#17221c" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="88" y="148" width="284" height="16" rx="2" fill="#c84b31"/>
                    <rect x="206" y="152" width="48" height="12" fill="#e65c3e"/>
                    <rect x="318" y="10" width="11" height="156" fill="#635649"/>
                    <rect x="317" y="138" width="13" height="28" rx="2" fill="#f6f1e7"/>
                </svg>`
            },
            {
                id: 'scene-02',
                num: '02',
                badge: 'Entrance Threshold',
                badgeStyle: 'bg-[#e2a856]/20 text-[#e2a856] border-[#e2a856]/35',
                title: 'Geometric Laser-Cut Gate & Brass Handles',
                shortTitle: 'Geometric Entrance Gate',
                desc: 'Matte charcoal-black double steel entrance gates framed by beige stucco pillars, vertical champagne-brass handles, and floral geometric cutouts revealing courtyard blooms.',
                shortDesc: 'Matte charcoal double steel gates with champagne-brass handles and floral laser-cut panels.',
                camera: 'gate',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#101c17"/>
                    <circle cx="115" cy="128" r="34" fill="#1f4934"/>
                    <circle cx="345" cy="128" r="34" fill="#1f4934"/>
                    <rect x="0" y="172" width="460" height="38" fill="#1b2922"/>
                    <rect x="66" y="34" width="34" height="140" rx="3" fill="#d5cdbe"/>
                    <rect x="60" y="26" width="46" height="10" rx="2" fill="#ebe4d5"/>
                    <rect x="360" y="34" width="34" height="140" rx="3" fill="#d5cdbe"/>
                    <rect x="354" y="26" width="46" height="10" rx="2" fill="#ebe4d5"/>
                    <rect x="104" y="46" width="124" height="126" rx="2" fill="#1b211f" stroke="#394440" stroke-width="1.5"/>
                    <rect x="232" y="46" width="124" height="126" rx="2" fill="#1b211f" stroke="#394440" stroke-width="1.5"/>
                    <rect x="212" y="64" width="5" height="90" rx="2.5" fill="#e2a856"/>
                    <rect x="243" y="64" width="5" height="90" rx="2.5" fill="#e2a856"/>
                    <polygon points="126,64 146,78 126,92 108,78" stroke="#e2a856" stroke-width="1.4" fill="#2b4c3b" fill-opacity="0.6"/>
                    <polygon points="126,124 148,140 126,156 108,140" stroke="#e2a856" stroke-width="1.4" fill="#c84b31" fill-opacity="0.55"/>
                    <polygon points="334,64 352,78 334,92 314,78" stroke="#e2a856" stroke-width="1.4" fill="#2b4c3b" fill-opacity="0.6"/>
                    <polygon points="334,124 352,140 334,156 312,140" stroke="#e2a856" stroke-width="1.4" fill="#c84b31" fill-opacity="0.55"/>
                </svg>`
            },
            {
                id: 'scene-03',
                num: '03',
                badge: 'Courtyard Lawn & Wing',
                badgeStyle: 'bg-emerald-500/20 text-emerald-300 border-emerald-400/35',
                title: 'Tiled Courtyard Wings & Verdigris Pavilion',
                shortTitle: 'Courtyard Lawn & Wings',
                desc: 'Manicured central green lawn bordered by terracotta brick paths, clay-tiled traditional wings, a shaded courtyard tree, and an elevated verdigris-screened pavilion.',
                shortDesc: 'Expansive green lawn courtyard framed by clay-tiled wings, red brick walkways, and modern pavilion.',
                camera: 'courtyard',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#11241c"/>
                    <polygon points="24,95 95,52 145,95" fill="#9c4832" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="30" y="95" width="110" height="46" fill="#ebe4d8"/>
                    <path d="M140 82 L310 82 L295 104 L140 104 Z" fill="#9c4832"/>
                    <rect x="140" y="104" width="165" height="36" fill="#e5ddd0"/>
                    <rect x="305" y="46" width="130" height="48" fill="#1d4d44" stroke="#5eead4" stroke-width="1.2"/>
                    <rect x="305" y="94" width="130" height="48" fill="#dfd7c8"/>
                    <polygon points="120,142 340,142 410,210 50,210" fill="#235736"/>
                    <polygon points="105,142 120,142 50,210 25,210" fill="#a84430"/>
                    <polygon points="340,142 355,142 435,210 410,210" fill="#a84430"/>
                    <circle cx="222" cy="96" r="24" fill="#2c6b43"/>
                </svg>`
            },
            {
                id: 'scene-04',
                num: '04',
                badge: 'Orchard & Steps',
                badgeStyle: 'bg-lime-500/20 text-lime-300 border-lime-400/35',
                title: 'Twin Timber-Tin Cottages & Stone Steps',
                shortTitle: 'Orchard Cottages & Steps',
                desc: 'Twin corrugated-tin and timber-framed homestead structures tucked beneath lush mango and jackfruit boughs, connected by wide stepped stone plinths.',
                shortDesc: 'Twin tin-and-timber cottages with wide masonry steps nestled inside a lush orchard grove.',
                camera: 'homestead',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#102119"/>
                    <circle cx="80" cy="48" r="52" fill="#1c4a32"/>
                    <circle cx="240" cy="44" r="58" fill="#23583c"/>
                    <circle cx="390" cy="52" r="52" fill="#19422c"/>
                    <rect x="0" y="166" width="460" height="44" fill="#1e4229"/>
                    <polygon points="36,96 122,58 214,96" fill="#7c3c2d" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="46" y="96" width="158" height="54" fill="#2a3832"/>
                    <rect x="64" y="150" width="84" height="18" fill="#9ea39f"/>
                    <polygon points="244,98 332,62 424,98" fill="#8e4330" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="254" y="98" width="160" height="52" fill="#323d36"/>
                    <rect x="284" y="150" width="76" height="18" fill="#9ea39f"/>
                </svg>`
            },
            {
                id: 'scene-05',
                num: '05',
                badge: 'Floral Courtyard',
                badgeStyle: 'bg-amber-500/20 text-amber-300 border-amber-400/35',
                title: 'Potted Flower Promenade & Archway',
                shortTitle: 'Potted Flower Promenade',
                desc: 'Symmetrical rows of terracotta flower pots bursting with marigolds, hibiscus, and tropical foliage flanking the open courtyard walkway toward the central archway.',
                shortDesc: 'Vibrant rows of terracotta flower pots lining both sides of the sunny open courtyard.',
                camera: 'courtyard',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#13231b"/>
                    <polygon points="34,94 114,62 194,94" fill="#435449"/>
                    <rect x="44" y="94" width="140" height="42" fill="#5e6856"/>
                    <rect x="196" y="82" width="46" height="56" fill="#d8cfc0" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="210" y="96" width="18" height="42" fill="#16201b"/>
                    <polygon points="248,94 334,62 422,94" fill="#6b634b"/>
                    <rect x="258" y="94" width="154" height="42" fill="#c9b465"/>
                    <rect x="0" y="136" width="460" height="74" fill="#3a3832"/>
                    <rect x="52" y="164" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="63" cy="158" r="10" fill="#fbbf24"/>
                    <rect x="82" y="156" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="93" cy="150" r="10" fill="#f472b6"/>
                    <rect x="112" y="148" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="123" cy="142" r="10" fill="#34d399"/>
                    <rect x="386" y="164" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="397" cy="158" r="10" fill="#4ade80"/>
                    <rect x="356" y="156" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="367" cy="150" r="10" fill="#f472b6"/>
                    <rect x="326" y="148" width="22" height="18" rx="2" fill="#c84b31"/><circle cx="337" cy="142" r="10" fill="#fbbf24"/>
                </svg>`
            },
            {
                id: 'scene-06',
                num: '06',
                badge: 'Waterside Pavilion',
                badgeStyle: 'bg-teal-500/20 text-teal-300 border-teal-400/35',
                title: 'Exposed-Brick Pavilion & Pond Reflection',
                shortTitle: 'Waterside Brick Pavilion',
                desc: 'An architectural exposed-brick pavilion perched above the grassy pond bank, mirrored cleanly in the still emerald water amidst banana and betel-nut palms.',
                shortDesc: 'Exposed-brick pavilion reflected in the emerald waters of the palm-fringed village pukur.',
                camera: 'pond',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="460" height="210" fill="#0e221e"/>
                    <circle cx="92" cy="68" r="46" fill="#1b4633"/>
                    <circle cx="368" cy="64" r="50" fill="#1b4633"/>
                    <rect x="184" y="48" width="92" height="52" rx="3" fill="#9c4834" stroke="#e2a856" stroke-width="1.2"/>
                    <rect x="198" y="58" width="24" height="34" fill="#13221c"/>
                    <rect x="238" y="58" width="24" height="34" fill="#13221c"/>
                    <path d="M0 100 Q230 108 460 100 L460 112 L0 112 Z" fill="#225236"/>
                    <rect x="0" y="110" width="460" height="100" fill="#12423d"/>
                    <rect x="190" y="120" width="80" height="46" rx="4" fill="#9c4834" fill-opacity="0.32"/>
                    <path d="M68 136 H168 M282 142 H392 M118 164 H342 M158 186 H302" stroke="#5eead4" stroke-opacity="0.38" stroke-width="1.5" stroke-linecap="round"/>
                </svg>`
            },
            {
                id: 'scene-07',
                num: '07',
                badge: 'Satkhira Delta',
                badgeStyle: 'bg-sky-500/20 text-sky-300 border-sky-400/35',
                title: 'Kaliganj Delta Waterways & Traditional Nets',
                shortTitle: 'Satkhira Delta Waterways',
                desc: 'Wide blue-green delta waters near Ghusuri, Kaliganj, where traditional bamboo-framed lift nets (veshal) and emerald paddy fields meet clear Satkhira skies.',
                shortDesc: 'Expansive Satkhira delta waterways with traditional bamboo fishing nets and emerald horizons.',
                camera: 'pond',
                uploadedUrl: null,
                uploadedType: null,
                svg: `<svg viewBox="0 0 460 210" class="w-full h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <defs>
                        <linearGradient id="deltaSky" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stop-color="#133b5c"/>
                            <stop offset="100%" stop-color="#1d5b79"/>
                        </linearGradient>
                    </defs>
                    <rect width="460" height="105" fill="url(#deltaSky)"/>
                    <rect x="0" y="96" width="460" height="12" fill="#236b3b"/>
                    <circle cx="48" cy="86" r="24" fill="#1b542e"/>
                    <circle cx="412" cy="84" r="26" fill="#1b542e"/>
                    <rect x="0" y="106" width="460" height="104" fill="#144963"/>
                    <polygon points="165,92 230,114 295,92 230,104" fill="#f6f1e7" fill-opacity="0.35" stroke="#f6f1e7" stroke-width="1.2"/>
                    <line x1="165" y1="92" x2="155" y2="112" stroke="#d5cdbe" stroke-width="2"/>
                    <line x1="295" y1="92" x2="305" y2="112" stroke="#d5cdbe" stroke-width="2"/>
                    <polygon points="172,134 230,116 288,134 230,124" fill="#f6f1e7" fill-opacity="0.16"/>
                    <path d="M80 154 H200 M250 168 H380 M130 186 H330" stroke="#7dd3fc" stroke-opacity="0.35" stroke-width="1.5" stroke-linecap="round"/>
                </svg>`
            }
        ];

        // Render the 7-Scene Showcase Grid
        function renderSevenScenesGrid() {
            const grid = document.getElementById('sevenScenesGrid');
            if (!grid) return;

            grid.innerHTML = homesteadScenes.map((scene, idx) => {
                const isWide = idx === 0;
                const mediaContent = scene.uploadedUrl
                    ? (scene.uploadedType === 'video'
                        ? `<video src="${scene.uploadedUrl}" controls playsinline class="w-full h-full object-cover"></video>`
                        : `<img src="${scene.uploadedUrl}" alt="${scene.title}" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105">`)
                    : scene.svg;

                return `
                    <article class="glass-editorial rounded-3xl p-5 sm:p-6 flex flex-col justify-between group hover:border-[#e2a856]/70 transition-all ${isWide ? 'lg:col-span-2' : ''}">
                        <div class="space-y-4">
                            <div class="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                                <span class="px-3 py-1 rounded-full border ${scene.badgeStyle}">${scene.num} • ${scene.badge}</span>
                                <div class="flex items-center gap-3">
                                    <button type="button" onclick="focusPillar3D('${scene.camera}', ${idx})" class="text-[#e2a856] hover:underline inline-flex items-center gap-1">
                                        <span>3D View</span>
                                        <i data-lucide="eye" class="w-3.5 h-3.5"></i>
                                    </button>
                                    <label for="sceneFile-${idx}" class="cursor-pointer text-[#f6f1e7] hover:text-[#e2a856] inline-flex items-center gap-1">
                                    </label>
                                    <input type="file" id="sceneFile-${idx}" accept="image/*,video/*" class="hidden" onchange="attachSceneMedia(${idx}, event)">
                                </div>
                            </div>

                            <div class="rounded-2xl bg-[#0b1511] border border-white/10 overflow-hidden ${isWide ? 'h-56 sm:h-64' : 'h-48'} relative">
                                ${mediaContent}
                            </div>

                            <div>
                                <h3 class="font-serif text-2xl font-semibold text-[#f6f1e7]">
                                    ${scene.title}
                                </h3>
                                <p class="text-xs sm:text-sm text-[#b7c4bc] mt-2 leading-relaxed">
                                    ${scene.desc}
                                </p>
                            </div>
                        </div>
                    </article>
                `;
            }).join('');

            lucide.createIcons();
        }

        function attachSceneMedia(idx, event) {
            const file = event.target.files && event.target.files[0];
            if (!file) return;
            homesteadScenes[idx].uploadedUrl = URL.createObjectURL(file);
            homesteadScenes[idx].uploadedType = file.type.startsWith('video/') ? 'video' : 'image';
            renderSevenScenesGrid();
            if (activeSlideIndex === idx) renderHeroSlide(idx);
            showToast(`Loaded "${file.name.slice(0, 22)}" into Scene ${homesteadScenes[idx].num}`);
        }

        function handleBatchPhotoLoad(event) {
            const files = Array.from(event.target.files || []);
            if (!files.length) return;
            const count = Math.min(files.length, homesteadScenes.length);
            for (let i = 0; i < count; i++) {
                homesteadScenes[i].uploadedUrl = URL.createObjectURL(files[i]);
                homesteadScenes[i].uploadedType = files[i].type.startsWith('video/') ? 'video' : 'image';
            }
            renderSevenScenesGrid();
            renderHeroSlide(activeSlideIndex);
            showToast(`Loaded ${count} photo${count > 1 ? 's' : ''} across the homestead showcase!`);
        }

        // =====================================================================
        // HERO EDITORIAL FEATURE CARD SLIDER (SYNCED WITH ALL 7 SCENES)
        // =====================================================================
        let activeSlideIndex = 0;

        function renderHeroSlide(index) {
            activeSlideIndex = (index + homesteadScenes.length) % homesteadScenes.length;
            const item = homesteadScenes[activeSlideIndex];
            document.getElementById('heroSlideTag').textContent = `${item.num} / 07 • ${item.badge}`;
            document.getElementById('heroSlideTitle').textContent = item.shortTitle;
            document.getElementById('heroSlideDesc').textContent = item.shortDesc;

            const graphicBox = document.getElementById('heroCardGraphic');
            if (item.uploadedUrl && item.uploadedType === 'image') {
                graphicBox.innerHTML = `<img src="${item.uploadedUrl}" alt="${item.shortTitle}" class="w-full h-full object-cover">`;
            } else {
                graphicBox.innerHTML = `<div class="w-full h-full p-2">${item.svg}</div>`;
            }

            const dotsBox = document.getElementById('heroSlideDots');
            if (dotsBox) {
                dotsBox.innerHTML = homesteadScenes.map((_, i) => `
                    <button type="button" onclick="jumpHeroSlide(${i})" aria-label="Scene ${i + 1}" class="h-1.5 rounded-full transition-all ${i === activeSlideIndex ? 'w-5 bg-[#e2a856]' : 'w-1.5 bg-white/25 hover:bg-white/50'}"></button>
                `).join('');
            }
        }

        function jumpHeroSlide(idx) {
            renderHeroSlide(idx);
            setCameraView(homesteadScenes[activeSlideIndex].camera, true);
        }

        function stepHeroSlide(delta) {
            renderHeroSlide(activeSlideIndex + delta);
            setCameraView(homesteadScenes[activeSlideIndex].camera, true);
        }

        renderSevenScenesGrid();
        renderHeroSlide(0);

        // =====================================================================
        // DEVICE PROFILE & RENDER QUALITY ENGINE
        // =====================================================================
        const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        let qualityMode = 'auto';
        let targetDpr = 1;
        let fireflyDrawCount = 180;

        function detectHardwareProfile() {
            const ua = navigator.userAgent || '';
            const hasTouch = (navigator.maxTouchPoints || 0) > 0 || 'ontouchstart' in window;
            const isSmall = window.innerWidth < 768;
            const isTablet = /iPad|Android(?!.*Mobile)|Tablet/i.test(ua) || (hasTouch && window.innerWidth >= 768 && window.innerWidth <= 1180);
            const isPhone = /iPhone|Android.*Mobile|Windows Phone/i.test(ua) || (hasTouch && isSmall);

            let label = 'Desktop / Mac';
            if (isPhone) label = 'Phone';
            else if (isTablet) label = 'Tablet';

            const lowSpec = isPhone || (navigator.deviceMemory && navigator.deviceMemory <= 4) || (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4);
            const tier = qualityMode === 'auto' ? (lowSpec ? 'balanced' : 'high') : qualityMode;

            const nativeDpr = window.devicePixelRatio || 1;
            targetDpr = Math.min(nativeDpr, (isPhone || tier === 'balanced') ? 1.5 : 2.0);
            fireflyDrawCount = (tier === 'balanced' || isPhone) ? 85 : 180;

            const telemetryEl = document.getElementById('deviceTelemetry');
            if (telemetryEl) telemetryEl.textContent = `${label} • ${tier.toUpperCase()}`;

            const hintEl = document.getElementById('interactionHint');
            if (hintEl) {
                hintEl.textContent = hasTouch
                    ? '1-Finger Drag Orbit • 2-Finger Pinch Zoom • Keys 1–5'
                    : 'Drag to Orbit • Scroll Wheel to Zoom • Keys 1–5';
            }

            return { label, hasTouch, isPhone, tier };
        }

        function setRenderQuality(mode) {
            qualityMode = mode;
            document.querySelectorAll('.qual-btn').forEach((btn) => {
                btn.classList.remove('bg-[#e2a856]', 'text-[#0b1410]', 'font-semibold');
                btn.classList.add('text-[#b7c4bc]');
            });
            const activeBtn = document.getElementById('qual-' + mode);
            if (activeBtn) {
                activeBtn.classList.remove('text-[#b7c4bc]');
                activeBtn.classList.add('bg-[#e2a856]', 'text-[#0b1410]', 'font-semibold');
            }
            detectHardwareProfile();
            if (renderer && camera) {
                renderer.setPixelRatio(targetDpr);
                renderer.setSize(window.innerWidth, window.innerHeight);
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
            }
            if (fireflyPoints && fireflyPoints.geometry) {
                fireflyPoints.geometry.setDrawRange(0, fireflyDrawCount);
            }
            showToast('3D Quality: ' + mode.toUpperCase());
        }

        // =====================================================================
        // THREE.JS INTERACTIVE 3D BENGALI HOMESTEAD & COURTYARD SCENE
        // =====================================================================
        let scene, camera, renderer;
        let sunLight, hemiLight, porticoGlowLight, pavilionGlowLight;
        let pondMesh, waterRingMesh, fireflyPoints;
        const palmCanopies = [];
        const gateLeaves = { left: null, right: null };

        let activeCameraKey = 'overview';
        let autoOrbitEnabled = !prefersReducedMotion;
        let orbitPhase = 0.55;

        const userOrbit = { yaw: 0, pitch: 0, zoom: 0 };
        const pointerParallax = { x: 0, y: 0 };
        let isMouseDragging = false;
        let lastPointerPos = { x: 0, y: 0 };
        let lastPinchDistance = null;

        const cameraViews = {
            overview:  { pos: [12.5, 6.8, 14.5], look: [0.2, 1.3, 0.8] },
            homestead: { pos: [3.2, 2.8, 5.4],   look: [0.4, 1.6, -2.0] },
            gate:      { pos: [1.4, 2.1, 11.4],  look: [1.2, 1.2, 6.4] },
            courtyard: { pos: [6.8, 3.6, 6.2],   look: [0.8, 1.1, 2.2] },
            pond:      { pos: [-9.2, 3.4, 9.8],  look: [-5.2, 1.0, 3.2] }
        };

        const lightingMoods = {
            'mood-golden': {
                bg: 0x0b1410,
                fog: 0x0b1410,
                sunColor: 0xffc978,
                sunIntensity: 1.85,
                hemiSky: 0xf6d399,
                hemiGround: 0x162b1f,
                hemiIntensity: 0.95,
                pondColor: 0x134e48,
                fireflyColor: 0xf7d07a
            },
            'mood-monsoon': {
                bg: 0x081316,
                fog: 0x081316,
                sunColor: 0x7dd3fc,
                sunIntensity: 1.25,
                hemiSky: 0x93c5fd,
                hemiGround: 0x0f292e,
                hemiIntensity: 1.05,
                pondColor: 0x0e4754,
                fireflyColor: 0x5eead4
            },
            'mood-starlit': {
                bg: 0x070b12,
                fog: 0x070b12,
                sunColor: 0x93b4ff,
                sunIntensity: 0.75,
                hemiSky: 0x64748b,
                hemiGround: 0x0b1320,
                hemiIntensity: 0.65,
                pondColor: 0x0c2d3a,
                fireflyColor: 0xfde047
            }
        };

        function createCorrugatedTexture() {
            const c = document.createElement('canvas');
            c.width = 128;
            c.height = 128;
            const ctx = c.getContext('2d');
            ctx.fillStyle = '#7e3726';
            ctx.fillRect(0, 0, 128, 128);
            for (let x = 0; x < 128; x += 8) {
                ctx.fillStyle = x % 16 === 0 ? '#96432e' : '#5e2619';
                ctx.fillRect(x, 0, 4, 128);
            }
            const tex = new THREE.CanvasTexture(c);
            tex.wrapS = THREE.RepeatWrapping;
            tex.wrapT = THREE.RepeatWrapping;
            tex.repeat.set(8, 3);
            return tex;
        }

        function initHomestead3D() {
            const canvas = document.getElementById('homesteadCanvas');
            const fallback = document.getElementById('webglFallback');
            detectHardwareProfile();

            try {
                renderer = new THREE.WebGLRenderer({
                    canvas: canvas,
                    antialias: true,
                    alpha: false,
                    powerPreference: 'high-performance'
                });
                renderer.setPixelRatio(targetDpr);
                renderer.setSize(window.innerWidth, window.innerHeight);
                renderer.shadowMap.enabled = true;
                renderer.shadowMap.type = THREE.PCFSoftShadowMap;
                renderer.toneMapping = THREE.ACESFilmicToneMapping;
                renderer.toneMappingExposure = 1.12;
            } catch (err) {
                canvas.classList.add('hidden');
                fallback.classList.remove('hidden');
                return;
            }

            scene = new THREE.Scene();
            scene.background = new THREE.Color(0x0b1410);
            scene.fog = new THREE.FogExp2(0x0b1410, 0.023);

            camera = new THREE.PerspectiveCamera(44, window.innerWidth / window.innerHeight, 0.1, 160);
            camera.position.set(...cameraViews.overview.pos);

            // Lighting Rig
            hemiLight = new THREE.HemisphereLight(0xf6d399, 0x162b1f, 0.95);
            scene.add(hemiLight);

            sunLight = new THREE.DirectionalLight(0xffc978, 1.85);
            sunLight.position.set(14, 18, 12);
            sunLight.castShadow = true;
            sunLight.shadow.mapSize.width = 1024;
            sunLight.shadow.mapSize.height = 1024;
            sunLight.shadow.camera.near = 2;
            sunLight.shadow.camera.far = 48;
            const d = 16;
            sunLight.shadow.camera.left = -d;
            sunLight.shadow.camera.right = d;
            sunLight.shadow.camera.top = d;
            sunLight.shadow.camera.bottom = -d;
            scene.add(sunLight);

            // Ground & Courtyard Lawn
            const ground = new THREE.Mesh(
                new THREE.CircleGeometry(36, 48),
                new THREE.MeshStandardMaterial({ color: 0x193623, roughness: 0.9, metalness: 0.05 })
            );
            ground.rotation.x = -Math.PI / 2;
            ground.receiveShadow = true;
            scene.add(ground);

            // Manicured Inner Courtyard Lawn Patch
            const courtyardLawn = new THREE.Mesh(
                new THREE.BoxGeometry(10.5, 0.05, 8.5),
                new THREE.MeshStandardMaterial({ color: 0x224c31, roughness: 0.85 })
            );
            courtyardLawn.position.set(0.6, 0.025, 2.2);
            courtyardLawn.receiveShadow = true;
            scene.add(courtyardLawn);

            // =================================================================
            // 1. MAIN BENGALI RED-PLINTH TIN-ROOF RESIDENCE
            // =================================================================
            const mainHouse = new THREE.Group();
            mainHouse.position.set(0.4, 0, -2.2);

            const terracottaMat = new THREE.MeshStandardMaterial({ color: 0xc84b31, roughness: 0.65 });
            const wallMat = new THREE.MeshStandardMaterial({ color: 0x26382e, roughness: 0.75 });
            const tinRoofMat = new THREE.MeshStandardMaterial({
                map: createCorrugatedTexture(),
                roughness: 0.52,
                metalness: 0.38
            });
            const warmWindowMat = new THREE.MeshStandardMaterial({
                color: 0xffd27d,
                emissive: 0xe2a856,
                emissiveIntensity: 0.85
            });
            const brassMat = new THREE.MeshStandardMaterial({
                color: 0xe2a856,
                roughness: 0.3,
                metalness: 0.8
            });

            // Raised Terracotta-Red Plinth Base
            const plinth = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.55, 4.6), terracottaMat);
            plinth.position.y = 0.275;
            plinth.castShadow = true;
            plinth.receiveShadow = true;
            mainHouse.add(plinth);

            // Front Steps in Terracotta
            const steps = new THREE.Mesh(new THREE.BoxGeometry(2.1, 0.32, 0.85), terracottaMat);
            steps.position.set(0, 0.16, 2.6);
            steps.castShadow = true;
            mainHouse.add(steps);

            // Main Homestead Body
            const body = new THREE.Mesh(new THREE.BoxGeometry(6.6, 2.1, 3.9), wallMat);
            body.position.y = 1.6;
            body.castShadow = true;
            body.receiveShadow = true;
            mainHouse.add(body);

            // Warm Glowing Veranda Windows / Lattice Panels
            [-2.1, 2.1].forEach((xPos) => {
                const latticeFrame = new THREE.Mesh(new THREE.BoxGeometry(1.65, 1.25, 0.08), warmWindowMat);
                latticeFrame.position.set(xPos, 1.55, 1.97);
                mainHouse.add(latticeFrame);

                // Grille bars across veranda
                for (let gx = -0.6; gx <= 0.6; gx += 0.3) {
                    const bar = new THREE.Mesh(new THREE.BoxGeometry(0.03, 1.25, 0.11), brassMat);
                    bar.position.set(xPos + gx, 1.55, 1.98);
                    mainHouse.add(bar);
                }
            });

            // Chouchala-Inspired Pitched Tin Roof
            const mainRoof = new THREE.Mesh(new THREE.ConeGeometry(5.3, 1.65, 4), tinRoofMat);
            mainRoof.position.y = 3.45;
            mainRoof.rotation.y = Math.PI / 4;
            mainRoof.scale.set(1.15, 1, 0.82);
            mainRoof.castShadow = true;
            mainHouse.add(mainRoof);

            // Front Entrance Portico & Gable
            const porticoBase = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.95, 1.15), wallMat);
            porticoBase.position.set(0, 1.52, 2.35);
            porticoBase.castShadow = true;
            mainHouse.add(porticoBase);

            const porticoGlow = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.45, 0.08), warmWindowMat);
            porticoGlow.position.set(0, 1.45, 2.94);
            mainHouse.add(porticoGlow);

            const porticoRoof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 0.85, 4), tinRoofMat);
            porticoRoof.position.set(0, 2.9, 2.35);
            porticoRoof.rotation.y = Math.PI / 4;
            porticoRoof.castShadow = true;
            mainHouse.add(porticoRoof);

            porticoGlowLight = new THREE.PointLight(0xffb85c, 1.35, 9);
            porticoGlowLight.position.set(0, 1.8, 3.3);
            mainHouse.add(porticoGlowLight);

            scene.add(mainHouse);

            // =================================================================
            // 2. COURTYARD CLAY-TILED & VERDIGRIS WING + OUTBUILDING
            // =================================================================
            const outbuilding = new THREE.Group();
            outbuilding.position.set(5.6, 0, -1.5);

            const outBody = new THREE.Mesh(new THREE.BoxGeometry(2.4, 1.75, 2.2), wallMat);
            outBody.position.y = 0.875;
            outBody.castShadow = true;
            outbuilding.add(outBody);

            const outRoof = new THREE.Mesh(new THREE.ConeGeometry(2.1, 0.9, 4), tinRoofMat);
            outRoof.position.y = 2.18;
            outRoof.rotation.y = Math.PI / 4;
            outRoof.castShadow = true;
            outbuilding.add(outRoof);
            scene.add(outbuilding);

            // Modern Two-Story Verdigris-Screened Courtyard Wing (from Screenshot 111945)
            const courtyardWing = new THREE.Group();
            courtyardWing.position.set(6.2, 0, 2.6);
            const creamWallMat = new THREE.MeshStandardMaterial({ color: 0xe8e0d2, roughness: 0.7 });
            const verdigrisMat = new THREE.MeshStandardMaterial({ color: 0x1e5c52, roughness: 0.45, metalness: 0.3 });

            const wingLower = new THREE.Mesh(new THREE.BoxGeometry(2.2, 1.7, 3.6), creamWallMat);
            wingLower.position.y = 0.85;
            wingLower.castShadow = true;
            courtyardWing.add(wingLower);

            const wingUpper = new THREE.Mesh(new THREE.BoxGeometry(2.35, 1.45, 3.7), verdigrisMat);
            wingUpper.position.y = 2.42;
            wingUpper.castShadow = true;
            courtyardWing.add(wingUpper);

            const brickWalk = new THREE.Mesh(
                new THREE.BoxGeometry(0.65, 0.06, 7.6),
                terracottaMat
            );
            brickWalk.position.set(-1.5, 0.03, 0);
            courtyardWing.add(brickWalk);
            scene.add(courtyardWing);

            // Waterside Brick Pavilion overlooking Pond
            const brickPavilion = new THREE.Group();
            brickPavilion.position.set(-5.6, 0, 1.1);

            const brickMat = new THREE.MeshStandardMaterial({ color: 0xa14734, roughness: 0.72 });
            const pavBody = new THREE.Mesh(new THREE.BoxGeometry(2.5, 2.1, 2.2), brickMat);
            pavBody.position.y = 1.05;
            pavBody.castShadow = true;
            brickPavilion.add(pavBody);

            const pavGlow = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.2, 0.08), warmWindowMat);
            pavGlow.position.set(0, 1.1, 1.12);
            brickPavilion.add(pavGlow);

            const pavSlab = new THREE.Mesh(new THREE.BoxGeometry(2.8, 0.16, 2.5), new THREE.MeshStandardMaterial({ color: 0xd6cfc2 }));
            pavSlab.position.y = 2.18;
            brickPavilion.add(pavSlab);

            pavilionGlowLight = new THREE.PointLight(0xffb85c, 0.9, 7);
            pavilionGlowLight.position.set(0, 1.3, 1.6);
            brickPavilion.add(pavilionGlowLight);

            scene.add(brickPavilion);

            // =================================================================
            // 3. GEOMETRIC LASER-CUT ENTRANCE GATE & PILLARS
            // =================================================================
            const gateGroup = new THREE.Group();
            gateGroup.position.set(1.2, 0, 6.4);

            const pillarMat = new THREE.MeshStandardMaterial({ color: 0xd8d0c1, roughness: 0.65 });
            const darkSteelMat = new THREE.MeshStandardMaterial({ color: 0x1b2220, roughness: 0.35, metalness: 0.8 });

            [-2.1, 2.1].forEach((px) => {
                const pillar = new THREE.Mesh(new THREE.BoxGeometry(0.48, 2.35, 0.48), pillarMat);
                pillar.position.set(px, 1.175, 0);
                pillar.castShadow = true;
                gateGroup.add(pillar);

                const cap = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.14, 0.62), pillarMat);
                cap.position.set(px, 2.4, 0);
                gateGroup.add(cap);
            });

            // Left & Right Geometric Gate Panels
            const leftPanel = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.95, 0.08), darkSteelMat);
            leftPanel.position.set(-0.92, 1.02, 0);
            leftPanel.castShadow = true;
            const leftHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 12), brassMat);
            leftHandle.position.set(0.68, 0, 0.06);
            leftPanel.add(leftHandle);
            const leftDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), brassMat);
            leftDiamond.position.set(-0.45, 0.25, 0.05);
            leftDiamond.scale.set(1, 1, 0.2);
            leftPanel.add(leftDiamond);
            gateGroup.add(leftPanel);
            gateLeaves.left = leftPanel;

            const rightPanel = new THREE.Mesh(new THREE.BoxGeometry(1.78, 1.95, 0.08), darkSteelMat);
            rightPanel.position.set(0.92, 1.02, 0);
            rightPanel.castShadow = true;
            const rightHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.25, 12), brassMat);
            rightHandle.position.set(-0.68, 0, 0.06);
            rightPanel.add(rightHandle);
            const rightDiamond = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), brassMat);
            rightDiamond.position.set(0.45, 0.25, 0.05);
            rightDiamond.scale.set(1, 1, 0.2);
            rightPanel.add(rightDiamond);
            gateGroup.add(rightPanel);
            gateLeaves.right = rightPanel;

            scene.add(gateGroup);

            // =================================================================
            // 4. POTTED COURTYARD FLOWER ROWS
            // =================================================================
            const flowerColors = [0xfbbf24, 0xf472b6, 0xfb7185, 0x34d399];
            for (let i = 0; i < 6; i++) {
                [-1.3, 3.2].forEach((rowX, sideIdx) => {
                    const pot = new THREE.Mesh(
                        new THREE.CylinderGeometry(0.18, 0.13, 0.24, 12),
                        terracottaMat
                    );
                    pot.position.set(rowX, 0.14, 1.4 + i * 0.65);
                    pot.castShadow = true;
                    scene.add(pot);

                    const bloom = new THREE.Mesh(
                        new THREE.DodecahedronGeometry(0.17, 0),
                        new THREE.MeshStandardMaterial({
                            color: flowerColors[(i + sideIdx) % flowerColors.length],
                            roughness: 0.6
                        })
                    );
                    bloom.position.set(rowX, 0.34, 1.4 + i * 0.65);
                    scene.add(bloom);
                });
            }

            // =================================================================
            // 5. REFLECTIVE VILLAGE POND (PUKUR)
            // =================================================================
            const pondGroup = new THREE.Group();
            pondGroup.position.set(-5.2, 0.03, 5.2);

            const bankRim = new THREE.Mesh(
                new THREE.RingGeometry(3.4, 3.9, 40),
                new THREE.MeshStandardMaterial({ color: 0x265436, roughness: 0.9 })
            );
            bankRim.rotation.x = -Math.PI / 2;
            pondGroup.add(bankRim);

            pondMesh = new THREE.Mesh(
                new THREE.CircleGeometry(3.45, 40),
                new THREE.MeshStandardMaterial({
                    color: 0x134e48,
                    roughness: 0.12,
                    metalness: 0.82
                })
            );
            pondMesh.rotation.x = -Math.PI / 2;
            pondMesh.position.y = 0.01;
            pondGroup.add(pondMesh);

            waterRingMesh = new THREE.Mesh(
                new THREE.RingGeometry(0.8, 0.92, 32),
                new THREE.MeshBasicMaterial({ color: 0x5eead4, transparent: true, opacity: 0.35 })
            );
            waterRingMesh.rotation.x = -Math.PI / 2;
            waterRingMesh.position.y = 0.025;
            pondGroup.add(waterRingMesh);

            scene.add(pondGroup);

            // =================================================================
            // 6. BETEL-NUT / COCONUT PALMS (WHITE-PAINTED BASES) & MANGO GROVE
            // =================================================================
            function addPalmTree(x, z, height) {
                const tree = new THREE.Group();
                tree.position.set(x, 0, z);

                // White lime-washed lower trunk (seen in reference photo)
                const whiteBase = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.14, 0.17, 1.25, 10),
                    new THREE.MeshStandardMaterial({ color: 0xf6f1e7, roughness: 0.8 })
                );
                whiteBase.position.y = 0.625;
                whiteBase.castShadow = true;
                tree.add(whiteBase);

                // Upper trunk
                const upperTrunk = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.09, 0.14, height - 1.25, 10),
                    new THREE.MeshStandardMaterial({ color: 0x6b5d4d, roughness: 0.85 })
                );
                upperTrunk.position.y = 1.25 + (height - 1.25) / 2;
                upperTrunk.castShadow = true;
                tree.add(upperTrunk);

                // Frond Crown
                const crown = new THREE.Group();
                crown.position.y = height;
                const frondMat = new THREE.MeshStandardMaterial({ color: 0x266341, roughness: 0.65 });
                for (let f = 0; f < 7; f++) {
                    const frond = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.85, 5), frondMat);
                    const angle = (f / 7) * Math.PI * 2;
                    frond.rotation.z = Math.PI / 2.6;
                    frond.rotation.y = angle;
                    frond.position.set(Math.cos(angle) * 0.75, -0.15, Math.sin(angle) * 0.75);
                    crown.add(frond);
                }
                tree.add(crown);
                palmCanopies.push(crown);
                scene.add(tree);
            }

            addPalmTree(3.5, 0.9, 6.8);
            addPalmTree(-3.8, -1.6, 6.2);
            addPalmTree(-4.4, -2.5, 5.6);
            addPalmTree(7.4, 2.2, 6.4);
            addPalmTree(-8.6, 3.8, 6.0);

            function addMangoTree(x, z, scale) {
                const mango = new THREE.Group();
                mango.position.set(x, 0, z);

                const trunk = new THREE.Mesh(
                    new THREE.CylinderGeometry(0.28 * scale, 0.42 * scale, 2.2 * scale, 10),
                    new THREE.MeshStandardMaterial({ color: 0x4d3d2f, roughness: 0.9 })
                );
                trunk.position.y = 1.1 * scale;
                trunk.castShadow = true;
                mango.add(trunk);

                const leafColors = [0x1c4731, 0x24593d, 0x163826];
                const offsets = [
                    [0, 2.8, 0, 1.85],
                    [-1.1, 2.4, 0.5, 1.35],
                    [1.1, 2.5, -0.4, 1.4],
                    [0.2, 3.3, -0.6, 1.3]
                ];
                offsets.forEach(([ox, oy, oz, rad], idx) => {
                    const foliage = new THREE.Mesh(
                        new THREE.DodecahedronGeometry(rad * scale, 1),
                        new THREE.MeshStandardMaterial({ color: leafColors[idx % leafColors.length], roughness: 0.78 })
                    );
                    foliage.position.set(ox * scale, oy * scale, oz * scale);
                    foliage.castShadow = true;
                    mango.add(foliage);
                });

                scene.add(mango);
            }

            addMangoTree(0.4, -5.8, 1.35);
            addMangoTree(-3.4, -5.2, 1.15);
            addMangoTree(4.6, -5.0, 1.1);
            addMangoTree(-8.5, -1.2, 1.0);

            // =================================================================
            // 7. FLOATING GOLDEN FIREFLIES / SUNLIGHT MOTES
            // =================================================================
            const totalMotes = 180;
            const moteCoords = new Float32Array(totalMotes * 3);
            for (let i = 0; i < totalMotes; i++) {
                moteCoords[i * 3]     = (Math.random() - 0.5) * 22;
                moteCoords[i * 3 + 1] = 0.5 + Math.random() * 6.5;
                moteCoords[i * 3 + 2] = (Math.random() - 0.5) * 22;
            }
            const moteGeo = new THREE.BufferGeometry();
            moteGeo.setAttribute('position', new THREE.BufferAttribute(moteCoords, 3));
            moteGeo.setDrawRange(0, fireflyDrawCount);
            fireflyPoints = new THREE.Points(
                moteGeo,
                new THREE.PointsMaterial({ color: 0xf7d07a, size: 0.08, transparent: true, opacity: 0.75 })
            );
            scene.add(fireflyPoints);

            // Resize & Orientation Handling
            const onViewportResize = () => {
                detectHardwareProfile();
                renderer.setPixelRatio(targetDpr);
                renderer.setSize(window.innerWidth, window.innerHeight);
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                closeDrawer();
                if (leafletMap) setTimeout(() => leafletMap.invalidateSize({ animate: false }), 150);
            };
            window.addEventListener('resize', onViewportResize, { passive: true });
            window.addEventListener('orientationchange', onViewportResize, { passive: true });

            // Pointer Hover & Mouse Drag Orbit
            window.addEventListener('pointermove', (e) => {
                pointerParallax.x = (e.clientX / window.innerWidth - 0.5) * 2;
                pointerParallax.y = (e.clientY / window.innerHeight - 0.5) * 2;
                if (isMouseDragging && e.pointerType === 'mouse') {
                    const dx = e.clientX - lastPointerPos.x;
                    const dy = e.clientY - lastPointerPos.y;
                    lastPointerPos = { x: e.clientX, y: e.clientY };
                    userOrbit.yaw += dx * 0.0065;
                    userOrbit.pitch = Math.max(-1.2, Math.min(1.8, userOrbit.pitch + dy * 0.006));
                }
            }, { passive: true });

            window.addEventListener('pointerdown', (e) => {
                if (e.pointerType === 'mouse' && e.button === 0 && !e.target.closest('a, button, input, textarea, label, #satkhiraMap')) {
                    isMouseDragging = true;
                    lastPointerPos = { x: e.clientX, y: e.clientY };
                }
            });

            window.addEventListener('pointerup', () => { isMouseDragging = false; });

            // Wheel Zoom (Passive)
            window.addEventListener('wheel', (e) => {
                if (e.target.closest('#satkhiraMap')) return;
                userOrbit.zoom = Math.max(-4.5, Math.min(6.0, userOrbit.zoom + e.deltaY * 0.003));
            }, { passive: true });

            // Touch Orbit & Pinch Zoom (Passive)
            let lastTouchPt = null;
            window.addEventListener('touchstart', (e) => {
                if (e.target.closest('#satkhiraMap')) return;
                if (e.touches.length === 1) {
                    lastTouchPt = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                    lastPinchDistance = null;
                } else if (e.touches.length === 2) {
                    lastPinchDistance = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                }
            }, { passive: true });

            window.addEventListener('touchmove', (e) => {
                if (e.target.closest('#satkhiraMap')) return;
                if (e.touches.length === 1 && lastTouchPt) {
                    const dx = e.touches[0].clientX - lastTouchPt.x;
                    const dy = e.touches[0].clientY - lastTouchPt.y;
                    lastTouchPt = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                    userOrbit.yaw += dx * 0.0055;
                    pointerParallax.x = Math.max(-1, Math.min(1, pointerParallax.x + dx * 0.004));
                } else if (e.touches.length === 2 && lastPinchDistance !== null) {
                    const dist = Math.hypot(
                        e.touches[0].clientX - e.touches[1].clientX,
                        e.touches[0].clientY - e.touches[1].clientY
                    );
                    userOrbit.zoom = Math.max(-4.5, Math.min(6.0, userOrbit.zoom + (lastPinchDistance - dist) * 0.02));
                    lastPinchDistance = dist;
                }
            }, { passive: true });

            window.addEventListener('touchend', () => {
                lastTouchPt = null;
                lastPinchDistance = null;
            }, { passive: true });
            // Keyboard Shortcuts (1-5 Cameras, R Reset, Esc Close Drawer)
            window.addEventListener('keydown', (e) => {
                const tag = e.target && e.target.tagName;
                if (tag === 'INPUT' || tag === 'TEXTAREA') return;
                if (e.key === '1') setCameraView('overview');
                else if (e.key === '2') setCameraView('homestead');
                else if (e.key === '3') setCameraView('gate');
                else if (e.key === '4') setCameraView('courtyard');
                else if (e.key === '5') setCameraView('pond');
                else if (e.key === 'r' || e.key === 'R') {
                    userOrbit.yaw = 0;
                    userOrbit.pitch = 0;
                    userOrbit.zoom = 0;
                    showToast('3D Camera Orbit & Zoom Reset');
                } else if (e.key === 'Escape') {
                    closeDrawer();
                }
            });

            animateHomestead();
        }

        const currentLookTarget = new THREE.Vector3(0.2, 1.3, 0.5);

        function animateHomestead() {
            requestAnimationFrame(animateHomestead);
            if (!renderer || !scene || !camera) return;

            const t = performance.now() * 0.001;
            const motionFactor = prefersReducedMotion ? 0.15 : 1.0;

            // Gentle Palm Breeze Sway
            palmCanopies.forEach((crown, idx) => {
                crown.rotation.z = Math.sin(t * 1.1 + idx) * 0.045 * motionFactor;
                crown.rotation.x = Math.cos(t * 0.9 + idx) * 0.035 * motionFactor;
            });

            // Pond Water Ripple Pulse
            if (waterRingMesh) {
                const rippleScale = 1 + ((t * 0.55) % 2.4);
                waterRingMesh.scale.set(rippleScale, rippleScale, 1);
                waterRingMesh.material.opacity = Math.max(0, 0.36 * (1 - ((t * 0.55) % 2.4) / 2.4));
            }

            // Firefly Drift
            if (fireflyPoints) {
                fireflyPoints.rotation.y = t * 0.03 * motionFactor;
                fireflyPoints.position.y = Math.sin(t * 0.8) * 0.12 * motionFactor;
            }

            // Camera Positioning & Smooth Orbit
            const preset = cameraViews[activeCameraKey] || cameraViews.overview;
            const desiredPos = new THREE.Vector3(
                preset.pos[0] + pointerParallax.x * 0.85,
                Math.max(1.4, preset.pos[1] - pointerParallax.y * 0.55 + userOrbit.pitch * 2.5),
                preset.pos[2] + userOrbit.zoom
            );

            if (autoOrbitEnabled && !isMouseDragging) {
                orbitPhase += 0.0028 * motionFactor;
            }

            const totalYaw = userOrbit.yaw + (autoOrbitEnabled ? Math.sin(orbitPhase) * 0.32 : 0);
            if (Math.abs(totalYaw) > 0.0001) {
                const cosY = Math.cos(totalYaw);
                const sinY = Math.sin(totalYaw);
                const rx = desiredPos.x * cosY - desiredPos.z * sinY;
                const rz = desiredPos.x * sinY + desiredPos.z * cosY;
                desiredPos.x = rx;
                desiredPos.z = rz;
            }

            camera.position.lerp(desiredPos, 0.055);
            const desiredLook = new THREE.Vector3(...preset.look);
            currentLookTarget.lerp(desiredLook, 0.06);
            camera.lookAt(currentLookTarget);

            renderer.render(scene, camera);
        }

        function setCameraView(viewKey, silent) {
            if (!cameraViews[viewKey]) return;
            activeCameraKey = viewKey;
            userOrbit.yaw = 0;
            userOrbit.pitch = 0;
            userOrbit.zoom = 0;

            document.querySelectorAll('.cam-btn').forEach((btn) => {
                btn.classList.remove('bg-[#e2a856]', 'text-[#0b1410]', 'font-semibold');
                btn.classList.add('glass-editorial', 'text-[#f6f1e7]');
            });
            const activeBtn = document.getElementById('cam-' + viewKey);
            if (activeBtn) {
                activeBtn.classList.remove('glass-editorial', 'text-[#f6f1e7]');
                activeBtn.classList.add('bg-[#e2a856]', 'text-[#0b1410]', 'font-semibold');
            }
            if (!silent) {
                const labels = {
                    overview: '01 Estate Overview',
                    homestead: '02 Terracotta Homestead',
                    gate: '03 Geometric Gate',
                    courtyard: '04 Courtyard & Flowers',
                    pond: '05 Pond & Waterside'
                };
                showToast('Camera: ' + labels[viewKey]);
            }
        }

        function focusPillar3D(viewKey, slideIdx) {
            setCameraView(viewKey);
            if (typeof slideIdx === 'number') renderHeroSlide(slideIdx);
            document.getElementById('overview').scrollIntoView({ behavior: 'smooth' });
        }

        function toggleAutoOrbit() {
            autoOrbitEnabled = !autoOrbitEnabled;
            document.getElementById('autoOrbitText').textContent = 'Auto-Orbit: ' + (autoOrbitEnabled ? 'On' : 'Off');
            showToast(autoOrbitEnabled ? 'Auto-Orbit Enabled' : 'Auto-Orbit Paused');
        }

        function setLightingMood(moodClass) {
            document.body.classList.remove('mood-golden', 'mood-monsoon', 'mood-starlit');
            document.body.classList.add(moodClass);

            document.querySelectorAll('.mood-btn').forEach((btn) => {
                btn.classList.remove('bg-[#c84b31]', 'text-[#f6f1e7]', 'font-semibold');
                btn.classList.add('glass-editorial', 'text-[#b7c4bc]');
            });
            const activeMood = document.getElementById(moodClass);
            if (activeMood) {
                activeMood.classList.remove('glass-editorial', 'text-[#b7c4bc]');
                activeMood.classList.add('bg-[#c84b31]', 'text-[#f6f1e7]', 'font-semibold');
            }

            const cfg = lightingMoods[moodClass];
            if (scene && cfg) {
                scene.background = new THREE.Color(cfg.bg);
                scene.fog = new THREE.FogExp2(cfg.fog, 0.023);
                if (sunLight) {
                    sunLight.color.setHex(cfg.sunColor);
                    sunLight.intensity = cfg.sunIntensity;
                }
                if (hemiLight) {
                    hemiLight.color.setHex(cfg.hemiSky);
                    hemiLight.groundColor.setHex(cfg.hemiGround);
                    hemiLight.intensity = cfg.hemiIntensity;
                }
                if (pondMesh) pondMesh.material.color.setHex(cfg.pondColor);
                if (fireflyPoints) fireflyPoints.material.color.setHex(cfg.fireflyColor);
            }

            const moodNames = {
                'mood-golden': 'Golden Hour',
                'mood-monsoon': 'Monsoon Mist',
                'mood-starlit': 'Starlit Courtyard'
            };
            showToast('Atmosphere: ' + moodNames[moodClass]);
        }

        // =====================================================================
        // SCROLL REVEAL ANIMATIONS
        // =====================================================================
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) entry.target.classList.add('in-view');
            });
        }, { threshold: 0.12 });
        document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el));

        // =====================================================================
        // INTERACTIVE LEAFLET MAP — GHUSURI, KALIGANJ, SATKHIRA (22.4550, 89.0350)
        // =====================================================================
        const fullHomesteadAddress = "Shuvo's House, Ghusuri, Kaliganj, Satkhira, Bangladesh";
        const ghusuriCoords = [22.4550, 89.0350];
        let leafletMap;

        function copyAddress() {
            const temp = document.createElement('textarea');
            temp.value = fullHomesteadAddress;
            document.body.appendChild(temp);
            temp.select();
            try {
                document.execCommand('copy');
                document.getElementById('copyLabel').textContent = 'Address Copied!';
                showToast('Copied: Ghusuri, Kaliganj, Satkhira');
                setTimeout(() => {
                    document.getElementById('copyLabel').textContent = 'Copy Full Address';
                }, 2200);
            } catch (e) {
                showToast('Unable to copy address');
            }
            document.body.removeChild(temp);
        }

        try {
            leafletMap = L.map('satkhiraMap', {
                center: ghusuriCoords,
                zoom: 13,
                scrollWheelZoom: false
            });

            L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
                attribution: '&copy; OpenStreetMap &copy; CARTO',
                maxZoom: 19
            }).addTo(leafletMap);

            const homesteadPin = L.circleMarker(ghusuriCoords, {
                radius: 10,
                fillColor: '#c84b31',
                color: '#e2a856',
                weight: 2.5,
                opacity: 1,
                fillOpacity: 0.95
            }).addTo(leafletMap);

            homesteadPin.bindPopup(
                "<strong>Shuvo's House</strong><br>Ghusuri, Kaliganj, Satkhira, Bangladesh"
            ).openPopup();
        } catch (err) {
            document.getElementById('satkhiraMap').innerHTML =
                '<div class="h-full flex items-center justify-center p-6 text-center font-mono text-xs text-[#b7c4bc]">Shuvo's House • Ghusuri, Kaliganj, Satkhira, Bangladesh (22.4550° N, 89.0350° E)</div>';
        }

        function recenterMap() {
            if (leafletMap) {
                leafletMap.setView(ghusuriCoords, 13, { animate: true });
                showToast('Centered on Ghusuri, Kaliganj');
            }
        }

        // =====================================================================
        // FUTURE PHOTO & VIDEO CAPTURE VAULT (LOCAL BROWSER PREVIEWER)
        // =====================================================================
        function previewVaultSlot(slotIndex, event) {
            const file = event.target.files[0];
            if (!file) return;

            const objectUrl = URL.createObjectURL(file);
            const placeholder = document.getElementById('vaultPlaceholder-' + slotIndex);
            const imgEl = document.getElementById('vaultImg-' + slotIndex);
            const vidEl = document.getElementById('vaultVid-' + slotIndex);
            const statusEl = document.getElementById('vaultStatus-' + slotIndex);

            placeholder.classList.add('hidden');
            statusEl.textContent = file.name.slice(0, 24);

            if (file.type.startsWith('video/')) {
                imgEl.classList.add('hidden');
                vidEl.src = objectUrl;
                vidEl.classList.remove('hidden');
                showToast('Video preview loaded in Slot 0' + (slotIndex + 1));
            } else {
                vidEl.classList.add('hidden');
                imgEl.src = objectUrl;
                imgEl.classList.remove('hidden');
                showToast('Photo preview loaded in Slot 0' + (slotIndex + 1));
            }
        }

        function resetVaultSlot(slotIndex) {
            const input = document.getElementById('vaultInput-' + slotIndex);
            if (input) input.value = '';
            document.getElementById('vaultImg-' + slotIndex).classList.add('hidden');
            document.getElementById('vaultVid-' + slotIndex).classList.add('hidden');
            document.getElementById('vaultPlaceholder-' + slotIndex).classList.remove('hidden');
            document.getElementById('vaultStatus-' + slotIndex).textContent = 'Slot 0' + (slotIndex + 1) + ' • Awaiting Capture';
            showToast('Slot 0' + (slotIndex + 1) + ' reset');
        }

        // =====================================================================
        // DIRECT WHATSAPP GREETING LAUNCHER (+8801774773011)
        // =====================================================================
        function sendWhatsAppGreeting(event) {
            event.preventDefault();
            const name = document.getElementById('waSenderName').value.trim();
            const timing = document.getElementById('waVisitPurpose').value.trim();
            const msg = document.getElementById('waMessageBody').value.trim();

            const lines = [
                `Hello Shuvo's House (Ghusuri, Kaliganj, Satkhira)!`,
                `Name: ${name}`,
                timing ? `Visit / Topic: ${timing}` : null,
                `Message: ${msg}`
            ].filter(Boolean).join('
');

            const waUrl = `https://wa.me/8801774773011?text=${encodeURIComponent(lines)}`;
            window.open(waUrl, '_blank', 'noopener,noreferrer');
            showToast('Opening WhatsApp for +880 1774-773011');
        }

        // Initialize 3D Scene on Window Load
        window.addEventListener('load', initHomestead3D);
