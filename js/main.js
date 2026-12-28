/* ==========================================================================
   ARNAU BALASCH — PORTFOLIO ENGINE (V6)
   Custom artisan cursor, warm embers, mountain bookshelf, props raycast,
   opposing moss icon marquee, plant mockup auto-swapper, single Next pager.
   ========================================================================== */

(function () {
    const DATA = window.PORTFOLIO_DATA;
    if (!DATA) return;

    let currentLang = localStorage.getItem("portfolio_lang") || "en";
    if (!DATA.i18n[currentLang]) currentLang = "en";

    function t(key) {
        return (DATA.i18n[currentLang] && DATA.i18n[currentLang][key]) || DATA.i18n.en[key] || key;
    }

    function loc(val) {
        if (!val) return "";
        if (typeof val === "string") return val;
        return val[currentLang] || val.en || "";
    }

    function toRoman(num) {
        return ["I", "II", "III", "IV", "V", "VI"][num - 1] || String(num);
    }

    window.handlePortfolioImgError = function (img, fallbackSrc, expectedPath) {
        if (fallbackSrc && !img.dataset.triedFallback) {
            img.dataset.triedFallback = "1";
            img.src = fallbackSrc;
            return;
        }
        img.style.display = "none";
        const parent = img.parentElement;
        if (!parent || parent.querySelector(".img-missing-badge")) return;
        const badge = document.createElement("div");
        badge.className = "img-missing-badge";
        badge.innerHTML = `<span>IMATGE PENDENT</span><code>${expectedPath}</code>`;
        parent.appendChild(badge);
    };

    window.handleOrbitIconError = function (img, code) {
        img.style.display = "none";
        const box = img.parentElement;
        if (!box || box.querySelector(".orbit-monogram")) return;
        const mono = document.createElement("span");
        mono.className = "orbit-monogram";
        mono.textContent = code;
        box.insertBefore(mono, box.firstChild);
    };

    // Plant slot: if real PNG loads, mark container .has-real-img so SVG mockup hides
    window.handlePlantImgLoad = function (img) {
        const slot = img.closest(".plant-slot");
        if (slot) slot.classList.add("has-real-img");
    };

    window.handlePlantImgError = function (img) {
        img.style.display = "none";
    };

    // --- 0. CUSTOM ARTISAN COMPASS CURSOR ---
    let cursorApi = { setBadge: () => {}, clearBadge: () => {} };

    function initCustomCursor() {
        const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const root = document.getElementById("customCursor");
        const core = document.getElementById("cursorCore");
        const ring = document.getElementById("cursorRing");
        const label = document.getElementById("cursorLabel");
        if (!finePointer || reduced || !root || !core || !ring) return;

        document.body.classList.add("has-custom-cursor");

        let mx = -100, my = -100;
        let rx = -100, ry = -100;
        let visible = false;
        let forcedBadge = "";

        function updateTheme(target) {
            if (!target || !target.closest) return;
            const onLight = Boolean(target.closest("[data-cursor-theme='light'], .village-cream, .light-hero, .letter-sheet"));
            root.classList.toggle("on-light", onLight);

            // Hide custom cursor cleanly over text fields so typing feels native
            if (target.closest("input, textarea")) {
                root.classList.add("is-hidden");
                return;
            }
            root.classList.remove("is-hidden");

            if (forcedBadge) {
                root.classList.add("is-badge");
                root.classList.remove("is-hover");
                if (label) label.textContent = forcedBadge;
                return;
            }

            const badgeEl = target.closest("[data-cursor-badge], .project-card, .art2d-item, .gallery-frame, .gallery-hero-wide, .step-card");
            if (badgeEl) {
                const txt = badgeEl.getAttribute("data-cursor-badge") || "VIEW";
                root.classList.add("is-badge");
                root.classList.remove("is-hover");
                if (label) label.textContent = txt;
                return;
            }

            root.classList.remove("is-badge");
            const interactive = target.closest("a, button, .shelf-book, .orbit-box");
            root.classList.toggle("is-hover", Boolean(interactive));
        }

        cursorApi = {
            setBadge(text) {
                forcedBadge = text;
                root.classList.add("is-badge");
                root.classList.remove("is-hover");
                if (label) label.textContent = text;
            },
            clearBadge() {
                forcedBadge = "";
                root.classList.remove("is-badge");
            }
        };

        document.addEventListener("pointermove", (e) => {
            if (e.pointerType !== "mouse") return;
            mx = e.clientX;
            my = e.clientY;
            if (!visible) {
                visible = true;
                rx = mx;
                ry = my;
                root.classList.add("is-active");
            }
            core.style.transform = `translate3d(${mx}px, ${my}px, 0) rotate(45deg)`;
            updateTheme(e.target);
        }, { passive: true });

        document.addEventListener("pointerdown", () => root.classList.add("is-down"));
        document.addEventListener("pointerup", () => root.classList.remove("is-down"));
        document.addEventListener("mouseleave", () => root.classList.remove("is-active"));
        document.addEventListener("mouseenter", () => { if (visible) root.classList.add("is-active"); });

        function loop() {
            rx += (mx - rx) * 0.16;
            ry += (my - ry) * 0.16;
            const rot = root.classList.contains("is-hover") ? " rotate(45deg)" : "";
            const scale = root.classList.contains("is-down") ? " scale(0.86)" : "";
            ring.style.transform = `translate3d(${rx.toFixed(1)}px, ${ry.toFixed(1)}px, 0)${rot}${scale}`;
            requestAnimationFrame(loop);
        }
        loop();
    }

    // --- 1. GOLDEN DUST + WARM HEARTH EMBERS ---
    function initEmbers() {
        const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        const canvas = document.getElementById("embersCanvas");
        if (!canvas || prefersReduced) return;

        const ctx = canvas.getContext("2d");
        let w = 0, h = 0, particles = [], rafId = null;

        function resize() {
            w = canvas.width = window.innerWidth;
            h = canvas.height = window.innerHeight;
        }

        function create() {
            const count = w < 768 ? 20 : 42;
            particles = Array.from({ length: count }, () => {
                const isEmber = Math.random() < 0.22;
                return {
                    isEmber,
                    x: Math.random() * w,
                    y: Math.random() * h,
                    r: isEmber ? (Math.random() * 1.8 + 1.0) : (Math.random() * 1.4 + 0.45),
                    vx: (Math.random() - 0.5) * (isEmber ? 0.3 : 0.15),
                    vy: -(Math.random() * (isEmber ? 0.5 : 0.2) + (isEmber ? 0.16 : 0.05)),
                    a: isEmber ? (Math.random() * 0.42 + 0.28) : (Math.random() * 0.28 + 0.07),
                    ph: Math.random() * Math.PI * 2,
                    sp: Math.random() * (isEmber ? 0.04 : 0.014) + 0.006,
                    sway: isEmber ? 0.24 : 0.07
                };
            });
        }

        function draw() {
            ctx.clearRect(0, 0, w, h);
            for (const p of particles) {
                p.x += p.vx + Math.sin(p.ph) * p.sway;
                p.y += p.vy;
                p.ph += p.sp;

                if (p.y < -14) { p.y = h + 14; p.x = Math.random() * w; }
                if (p.x < -14) p.x = w + 14;
                if (p.x > w + 14) p.x = -14;

                const flicker = 0.55 + 0.45 * Math.sin(p.ph);
                const alpha = p.a * flicker;

                if (p.isEmber) {
                    const grad = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 4.0);
                    grad.addColorStop(0, `rgba(255, 208, 134, ${Math.min(1, alpha * 1.1).toFixed(3)})`);
                    grad.addColorStop(0.35, `rgba(230, 120, 48, ${(alpha * 0.68).toFixed(3)})`);
                    grad.addColorStop(1, "rgba(190, 62, 24, 0)");
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r * 4.0, 0, Math.PI * 2);
                    ctx.fillStyle = grad;
                    ctx.fill();
                } else {
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                    ctx.fillStyle = `rgba(224, 167, 86, ${alpha.toFixed(3)})`;
                    ctx.fill();
                }
            }
            rafId = requestAnimationFrame(draw);
        }

        resize();
        create();
        draw();

        window.addEventListener("resize", () => { resize(); create(); });
        document.addEventListener("visibilitychange", () => {
            if (document.hidden && rafId) { cancelAnimationFrame(rafId); rafId = null; }
            else if (!document.hidden && !rafId) { draw(); }
        });
    }

    // --- 2. SCROLL REVEAL & ENVELOPE OPENING ---
    function initReveal() {
        const els = document.querySelectorAll(".reveal:not(.is-visible)");
        if (els.length) {
            if ("IntersectionObserver" in window) {
                const obs = new IntersectionObserver((entries, observer) => {
                    entries.forEach((entry) => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add("is-visible");
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.1, rootMargin: "0px 0px -24px 0px" });
                els.forEach((el) => obs.observe(el));
            } else {
                els.forEach((el) => el.classList.add("is-visible"));
            }
        }

        const env = document.getElementById("envelopeScene");
        if (env && "IntersectionObserver" in window) {
            const envObs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => env.classList.toggle("is-open", entry.isIntersecting));
            }, { threshold: 0.18 });
            envObs.observe(env);
        } else if (env) {
            env.classList.add("is-open");
        }
    }

    // --- 3. BOOKSHELF TOUCH SUPPORT (First tap pulls book out, second tap opens) ---
    function initBookshelf() {
        const isTouch = window.matchMedia("(hover: none)").matches;
        if (!isTouch) return;
        const books = document.querySelectorAll(".shelf-book");
        books.forEach((book) => {
            book.addEventListener("click", (e) => {
                if (!book.classList.contains("is-pulled")) {
                    e.preventDefault();
                    books.forEach((b) => b.classList.remove("is-pulled"));
                    book.classList.add("is-pulled");
                }
            });
        });
    }

    // --- 4. TOP NAVIGATION ---
    function initNav() {
        const header = document.getElementById("siteHeader");
        const langDropdown = document.getElementById("langDropdown");
        const langTrigger = document.getElementById("langTrigger");
        const navToggle = document.getElementById("navToggle");
        const mobileDrawer = document.getElementById("mobileDrawer");

        if (header && header.classList.contains("reveal-on-scroll")) {
            const hero = document.getElementById("hero");
            let pointerAtTop = false;
            const checkReveal = () => {
                const distance = hero ? Math.max(260, hero.offsetHeight * 0.6) : 400;
                const scrolled = Math.min(1, Math.max(0, (window.scrollY - 30) / distance));
                const busy = pointerAtTop || header.contains(document.activeElement)
                    || (mobileDrawer && mobileDrawer.classList.contains("open"));
                const amount = busy ? 1 : scrolled;
                header.style.opacity = amount;
                header.style.transform = `translateY(${(amount - 1) * 100}%)`;
                header.style.pointerEvents = amount > 0.6 ? "auto" : "none";
                header.classList.toggle("is-visible", amount === 1);
            };
            const setPointer = (y) => {
                const near = y <= Math.max(80, header.offsetHeight);
                if (near !== pointerAtTop) { pointerAtTop = near; checkReveal(); }
            };
            window.addEventListener("mousemove", (e) => setPointer(e.clientY), { passive: true });
            document.documentElement.addEventListener("mouseleave", () => setPointer(Infinity));
            window.addEventListener("touchstart", (e) => setPointer(e.touches[0].clientY), { passive: true });
            window.addEventListener("scroll", checkReveal, { passive: true });
            window.addEventListener("resize", checkReveal);
            header.addEventListener("focusin", checkReveal);
            header.addEventListener("focusout", () => setTimeout(checkReveal));
            checkReveal();
        }

        if (langTrigger && langDropdown) {
            langTrigger.addEventListener("click", (e) => {
                e.stopPropagation();
                const open = langDropdown.classList.toggle("open");
                langTrigger.setAttribute("aria-expanded", String(open));
            });

            document.querySelectorAll(".lang-option").forEach((btn) => {
                btn.addEventListener("click", () => {
                    setLanguage(btn.dataset.lang);
                    langDropdown.classList.remove("open");
                    langTrigger.setAttribute("aria-expanded", "false");
                });
            });

            document.addEventListener("click", (e) => {
                if (!langDropdown.contains(e.target)) {
                    langDropdown.classList.remove("open");
                    langTrigger.setAttribute("aria-expanded", "false");
                }
            });
        }

        if (navToggle && mobileDrawer) {
            navToggle.addEventListener("click", (e) => {
                e.stopPropagation();
                const open = mobileDrawer.classList.toggle("open");
                navToggle.setAttribute("aria-expanded", String(open));
            });
            mobileDrawer.querySelectorAll("a").forEach((a) => {
                a.addEventListener("click", () => {
                    mobileDrawer.classList.remove("open");
                    navToggle.setAttribute("aria-expanded", "false");
                });
            });
            document.addEventListener("click", (e) => {
                if (!mobileDrawer.contains(e.target) && !navToggle.contains(e.target)) {
                    mobileDrawer.classList.remove("open");
                    navToggle.setAttribute("aria-expanded", "false");
                }
            });
        }

        document.addEventListener("keydown", (e) => {
            if (e.key === "Escape") {
                if (langDropdown) langDropdown.classList.remove("open");
                if (mobileDrawer) mobileDrawer.classList.remove("open");
                closeLightbox();
            }
        });
    }

    // --- 5. LANGUAGE SWITCHER ---
    function setLanguage(lang) {
        currentLang = DATA.i18n[lang] ? lang : "en";
        localStorage.setItem("portfolio_lang", currentLang);
        document.documentElement.lang = currentLang;

        const langCurrent = document.getElementById("langCurrent");
        if (langCurrent) langCurrent.textContent = currentLang.toUpperCase();

        document.querySelectorAll(".lang-option").forEach((opt) => {
            opt.classList.toggle("hidden", opt.dataset.lang === currentLang);
        });

        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (DATA.i18n[currentLang][key] !== undefined) {
                el.textContent = DATA.i18n[currentLang][key];
            }
        });

        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (DATA.i18n[currentLang][key] !== undefined) {
                el.setAttribute("placeholder", DATA.i18n[currentLang][key]);
            }
        });

        document.querySelectorAll(".form-status[data-default-note]").forEach((el) => {
            el.textContent = DATA.formspreeEndpoint ? "" : t("form_note_mailto");
        });

        renderProjectGrids();
        updatePropStageUI();
        render2DGallery();
        renderProjectDetail();
        initReveal();
    }

    // --- 6. CLEAN STATIC PROJECT CARDS ---
    function renderProjectGrids() {
        document.querySelectorAll("[data-projects-grid]").forEach((grid) => {
            const discipline = grid.getAttribute("data-projects-grid");
            const items = DATA.projects.filter((p) => !p.hidden && (discipline === "all" || p.discipline === discipline));

            grid.innerHTML = items.map((p) => {
                const fallback = p.fallbackCover || "";
                const href = `project.html?id=${encodeURIComponent(p.id)}`;

                return `
                    <a class="project-card ${p.spanClass || ""}" href="${href}" data-cursor-badge="OPEN">
                        <div class="project-media">
                            <img src="${p.cover}"
                                 alt="${p.title}"
                                 loading="lazy"
                                 onerror="handlePortfolioImgError(this, '${fallback}', '${p.cover}')" />
                        </div>

                        <div class="project-card-top">
                            <span class="project-corner-arrow" aria-hidden="true">
                                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                    <line x1="7" y1="17" x2="17" y2="7"></line>
                                    <polyline points="7 7 17 7 17 17"></polyline>
                                </svg>
                            </span>
                        </div>

                        <div class="project-card-body">
                            <span class="project-cat">${loc(p.type)}</span>
                            <h3 class="project-title">${p.title}</h3>
                            <div class="project-hover-meta">
                                <span>${p.software.join(" · ")}</span>
                            </div>
                        </div>
                    </a>
                `;
            }).join("");
        });
    }

    // --- 7. PROPS STAGE — ARROWS ONLY + MESH-ONLY SMART ZOOM + CURSOR CUE ---
    let currentPropIndex = 0;

    function updatePropStageUI() {
        const bgWord = document.getElementById("propBgWord");
        const prop = DATA.props[currentPropIndex];
        if (!prop) return;
        if (bgWord) bgWord.textContent = prop.bgWord;
    }

    function initPropStage() {
        const viewer = document.getElementById("portfolioViewer");
        const stepsContainer = document.getElementById("propSteps");
        const prevBtn = document.getElementById("prevProp");
        const nextBtn = document.getElementById("nextProp");
        if (!viewer || !DATA.props.length) return;

        const autoChangeMs = 7500;
        let isHolding = false;
        let isOnMesh = false;
        let isManipulating = false;
        let isVisible = false;
        let timerId = null;
        let started = false;
        let preloaded = false;

        viewer.setAttribute("disable-zoom", "");

        const wrap = viewer.parentElement;
        wrap.insertAdjacentHTML("beforeend",
            '<img class="prop-poster" alt="" /><div class="prop-loader" role="status"><span class="prop-loader-track"><i></i></span><b></b></div>');
        const poster = wrap.querySelector(".prop-poster");
        const loader = wrap.querySelector(".prop-loader");
        const fill = loader.querySelector("i");
        const label = loader.querySelector("b");

        function setProgress(value) {
            fill.style.width = `${Math.round(value * 100)}%`;
            label.textContent = `3D · ${Math.round(value * 100)}%`;
        }

        function showLoading(prop) {
            wrap.classList.remove("is-ready", "is-missing");
            poster.hidden = !prop.poster;
            if (prop.poster) poster.src = prop.poster;
            setProgress(0);
        }
        showLoading(DATA.props[currentPropIndex]);

        viewer.addEventListener("progress", (e) => setProgress(e.detail.totalProgress));
        viewer.addEventListener("load", () => wrap.classList.add("is-ready"));
        viewer.addEventListener("error", () => {
            wrap.classList.add("is-missing");
            label.textContent = "Model 3D pendent";
        });

        function setZoomState(overMesh) {
            isOnMesh = overMesh;
            if (overMesh) {
                viewer.removeAttribute("disable-zoom");
                cursorApi.setBadge("3D");
            } else {
                viewer.setAttribute("disable-zoom", "");
                cursorApi.clearBadge();
            }
        }

        function checkHitMesh(clientX, clientY) {
            if (typeof viewer.positionAndNormalFromPoint !== "function") return false;
            try {
                return viewer.positionAndNormalFromPoint(clientX, clientY) !== null;
            } catch {
                return false;
            }
        }

        function updateAutoRotate() {
            const shouldRotate = isVisible && !isHolding && !isManipulating;
            viewer.autoRotate = shouldRotate;
            if (shouldRotate) viewer.setAttribute("auto-rotate", "");
            else viewer.removeAttribute("auto-rotate");
        }

        function stopWhileManipulating() {
            isManipulating = true;
            clearTimeout(timerId);
            updateAutoRotate();
        }

        function restartTimer() {
            clearTimeout(timerId);
            if (DATA.props.length <= 1 || isHolding || isManipulating || !isVisible) return;
            timerId = setTimeout(() => {
                if (!isHolding && !isManipulating && isVisible) showModel(currentPropIndex + 1);
            }, autoChangeMs);
        }

        function showModel(index) {
            currentPropIndex = (index + DATA.props.length) % DATA.props.length;
            const targetSrc = DATA.props[currentPropIndex].src;
            clearTimeout(timerId);

            if (viewer.getAttribute("src") !== targetSrc) {
                setZoomState(false);
                showLoading(DATA.props[currentPropIndex]);
                viewer.setAttribute("src", targetSrc);
            } else {
                updateAutoRotate();
                restartTimer();
            }

            updatePropStageUI();

            if (stepsContainer) {
                stepsContainer.querySelectorAll(".prop-step-btn").forEach((b, i) => {
                    b.classList.toggle("active", i === currentPropIndex);
                });
            }
        }

        if (stepsContainer) {
            stepsContainer.innerHTML = "";
            DATA.props.forEach((_, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "prop-step-btn" + (idx === 0 ? " active" : "");
                btn.setAttribute("aria-label", `Inspect prop ${idx + 1}`);
                btn.addEventListener("click", () => {
                    started = true;
                    isManipulating = false;
                    showModel(idx);
                    updateAutoRotate();
                });
                stepsContainer.appendChild(btn);
            });
        }

        viewer.addEventListener("load", () => {
            updateAutoRotate();
            restartTimer();
            if (!preloaded && DATA.props.length > 1) {
                preloaded = true;
                DATA.props.slice(1).forEach((p) => fetch(p.src).catch(() => {}));
            }
        });

        viewer.addEventListener("error", () => restartTimer());

        if (prevBtn) prevBtn.addEventListener("click", () => { started = true; isManipulating = false; showModel(currentPropIndex - 1); updateAutoRotate(); });
        if (nextBtn) nextBtn.addEventListener("click", () => { started = true; isManipulating = false; showModel(currentPropIndex + 1); updateAutoRotate(); });

        let lastCheck = 0;
        viewer.addEventListener("pointermove", (e) => {
            if (e.pointerType === "touch") return;
            const now = performance.now();
            if (now - lastCheck < 40) return;
            lastCheck = now;
            setZoomState(checkHitMesh(e.clientX, e.clientY));
        });

        viewer.addEventListener("wheel", (e) => {
            const hit = checkHitMesh(e.clientX, e.clientY);
            setZoomState(hit);
            if (hit) stopWhileManipulating();
        }, { capture: true, passive: true });

        viewer.addEventListener("pointerdown", (e) => {
            if (e.pointerType !== "touch") {
                const hit = checkHitMesh(e.clientX, e.clientY);
                setZoomState(hit);
                if (!hit) return;
            }
            isHolding = true;
            stopWhileManipulating();
        });

        viewer.addEventListener("camera-change", (ev) => {
            if (ev.detail && ev.detail.source === "user-interaction") stopWhileManipulating();
        });

        const release = (e) => {
            if (!isHolding) return;
            isHolding = false;
            if ((e && e.pointerType === "touch") || !isOnMesh) {
                isManipulating = false;
                updateAutoRotate();
                restartTimer();
            }
        };
        window.addEventListener("pointerup", release);
        window.addEventListener("pointercancel", release);

        viewer.addEventListener("pointerleave", () => {
            setZoomState(false);
            if (!isHolding && isManipulating) {
                isManipulating = false;
                updateAutoRotate();
                restartTimer();
            }
        });

        function start() {
            if (started) return;
            started = true;
            showModel(0);
        }

        if ("IntersectionObserver" in window) {
            const obs = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    isVisible = entry.isIntersecting;
                    if (isVisible) { start(); updateAutoRotate(); restartTimer(); }
                    else { isManipulating = false; setZoomState(false); clearTimeout(timerId); updateAutoRotate(); }
                });
            }, { threshold: 0.08 });
            obs.observe(viewer);
        } else {
            isVisible = true;
            start();
        }

        updatePropStageUI();
    }

    // --- 8. DUAL OPPOSING MOSS ICON MARQUEE ---
    function renderOrbitTools() {
        const laneTop = document.getElementById("orbitLaneTop");
        const laneBottom = document.getElementById("orbitLaneBottom");
        if (!laneTop && !laneBottom) return;

        function buildTrackHtml(list) {
            const repeated = [...list, ...list];
            const itemsHtml = repeated.map((tool) => `
                <div class="orbit-box" title="${tool.name}">
                    <img src="${tool.icon}" alt="${tool.name}" loading="lazy" onerror="handleOrbitIconError(this, '${tool.code}')" />
                    <span class="orbit-label">${tool.name}</span>
                </div>
            `).join("");
            return `<div class="orbit-track">${itemsHtml}</div><div class="orbit-track" aria-hidden="true">${itemsHtml}</div>`;
        }

        if (laneTop) laneTop.innerHTML = buildTrackHtml(DATA.toolsTopRow);
        if (laneBottom) laneBottom.innerHTML = buildTrackHtml(DATA.toolsBottomRow);
    }

    // --- 9. 2D GALLERY ---
    function render2DGallery() {
        const grid = document.getElementById("art2dGrid");
        if (!grid) return;

        grid.innerHTML = DATA.art2d.map((item) => {
            const title = loc(item.title);
            const cat = loc(item.category);
            const fallback = item.fallback || "";
            return `
                <article class="art2d-item" data-cursor-badge="ZOOM" data-lightbox-src="${item.img}" data-lightbox-fallback="${fallback}" data-lightbox-caption="${title} — ${cat}">
                    <div class="art2d-media">
                        <img src="${item.img}" alt="${title}" loading="lazy" onerror="handlePortfolioImgError(this, '${fallback}', '${item.img}')" />
                    </div>
                    <div class="art2d-meta">
                        <h3>${title}</h3>
                        <p>${cat}</p>
                    </div>
                </article>
            `;
        }).join("");

        bindLightboxTriggers();
    }

    // YouTube: accepts watch, youtu.be, shorts, live and embed links
    function youtube(entry, title) {
        const data = typeof entry === "string" ? { url: entry } : entry;
        const url = data.url || "";
        const match = url.match(/(?:youtu\.be\/|[?&]v=|\/shorts\/|\/embed\/|\/live\/)([\w-]{11})/);
        if (!match) return "";
        const caption = data.caption ? loc(data.caption) : "";
        const vertical = url.includes("/shorts/") || data.vertical;
        return `
            <figure class="pd-video ${vertical ? "is-vertical" : ""}">
                <iframe src="https://www.youtube-nocookie.com/embed/${match[1]}" title="${caption || title}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                ${caption ? `<figcaption>${caption}</figcaption>` : ""}
            </figure>`;
    }

    // Pinterest-style mosaic: each image keeps its own proportion and goes to the shortest column
    function layoutMasonry(gallery) {
        const items = [...gallery.querySelectorAll(".pd-shot")];
        const width = gallery.clientWidth;
        if (!items.length || !width) return;

        const gap = parseFloat(getComputedStyle(gallery).columnGap) || 16;
        const wanted = Number(gallery.dataset.columns) || 3;
        const cols = width < 700 ? 2 : wanted;
        const colW = (width - gap * (cols - 1)) / cols;
        const heights = new Array(cols).fill(0);
        const used = items.reduce((n, el) => n + (el.classList.contains("is-wide") ? 2 : 1), 0);
        const offset = used < cols ? ((cols - used) * (colW + gap)) / 2 : 0;

        items.forEach((el) => {
            const span = el.classList.contains("is-wide") ? Math.min(2, cols) : 1;
            let col = 0;
            let top = Infinity;
            for (let c = 0; c <= cols - span; c++) {
                const y = Math.max(...heights.slice(c, c + span));
                if (y < top - 1) { top = y; col = c; }
            }
            const w = colW * span + gap * (span - 1);
            const h = w / (parseFloat(el.style.getPropertyValue("--ar")) || 1.5);
            Object.assign(el.style, { left: `${offset + col * (colW + gap)}px`, top: `${top}px`, width: `${w}px`, height: `${h}px` });
            for (let c = col; c < col + span; c++) heights[c] = top + h + gap;
        });
        gallery.style.height = `${Math.max(...heights) - gap}px`;
    }

    let masonryObserver = null;
    function initMasonry(root) {
        const galleries = [...root.querySelectorAll(".pd-gallery")];
        if (masonryObserver) masonryObserver.disconnect();
        if ("ResizeObserver" in window) {
            let lastWidths = new WeakMap();
            masonryObserver = new ResizeObserver((entries) => {
                entries.forEach(({ target }) => {
                    if (lastWidths.get(target) === target.clientWidth) return;
                    lastWidths.set(target, target.clientWidth);
                    layoutMasonry(target);
                });
            });
        }
        galleries.forEach((g) => {
            layoutMasonry(g);
            if (masonryObserver) masonryObserver.observe(g);
            g.querySelectorAll("img").forEach((img) => {
                // "load" fires after the inline handler has stored the proportion
                img.addEventListener("load", () => layoutMasonry(g));
            });
        });
    }

    // --- 10. PROJECT DETAIL PAGE: VISUAL GALLERY FIRST, TEXT LAST ---
    function renderProjectDetail() {
        const root = document.getElementById("projectDetailRoot");
        if (!root) return;

        const id = new URLSearchParams(window.location.search).get("id");
        const visible = DATA.projects.filter((p) => !p.hidden);
        const project = DATA.projects.find((p) => p.id === id) || visible[0];
        if (!project) return;

        document.title = `${project.title} — Arnau Balasch`;

        const same = visible.filter((p) => p.discipline === project.discipline);
        const cur = same.findIndex((p) => p.id === project.id);
        const next = same.length > 1 ? same[(cur + 1) % same.length] : null;
        const isDg = project.discipline === "dg";
        const disc = isDg ? t("nav_dg") : "3D";
        const counter = cur >= 0 ? `${disc} · ${toRoman(cur + 1)} / ${toRoman(same.length)}` : disc;
        const ridge = (tpl) => document.getElementById(tpl).innerHTML;

        const media = (src, fallback, alt, expected) =>
            `<img src="${src}" alt="${alt}" onload="this.closest('.pd-shot').style.setProperty('--ar', (this.naturalWidth / this.naturalHeight).toFixed(3))" onerror="handlePortfolioImgError(this, '${fallback || ""}', '${expected}')" />`;

        const shot = (src, fallback, caption, cls) => `
            <figure class="pd-shot ${cls || ""}" tabindex="0" data-cursor-badge="ZOOM" data-lightbox-src="${src}" data-lightbox-fallback="${fallback || ""}" data-lightbox-caption="${caption}">
                ${media(src, fallback, caption, src)}
                <figcaption>${caption}</figcaption>
            </figure>`;

        const cover = project.heroVideo
            ? `<div class="pd-cover"><video autoplay muted loop playsinline controls poster="${project.cover}"><source src="${project.heroVideo}" type="video/mp4" /></video></div>`
            : shot(project.cover, project.fallbackCover, project.title, "pd-cover");

        const gallery = (project.gallery || []).map((g) => shot(g.img, g.fallback, loc(g.caption), g.wide ? "is-wide" : "")).join("");
        const steps = (project.steps || []).map((s) => shot(s.img, "", [s.title, s.desc].filter(Boolean).map((x) => loc(x)).join(" — "), s.wide ? "is-wide" : "")).join("");
        const videos = (project.videos || []).map((v) => youtube(v, project.title)).join("");
        const columns = Number(project.columns) || 3;
        const plant = (cls, img) => `<div class="plant-slot ${cls}" aria-hidden="true"><img src="img/plants/pdf_${img}.png" alt="" /></div>`;

        root.innerHTML = `
            <header class="pd-hero village-cream" data-cursor-theme="light">
                ${plant("pd-laurel left", "eucalyptus")}
                ${plant("pd-laurel right", "eucalyptus")}
                <a class="link-ink" href="${isDg ? "dg.html" : "3d.html"}">← ${t("proj_back")}</a>
                <h1>${project.title}</h1>
                <p>${loc(project.type)} · ${project.year}</p>
            </header>
            ${ridge("ridgeTop")}
            <section class="pd-band pd-${project.discipline}">
                ${plant("pd-vine left", "vine")}
                ${plant("pd-vine right", "vine")}
                <div class="pd-inner">
                    ${cover}
                    ${videos ? `<div class="pd-videos">${videos}</div>` : ""}
                    ${gallery ? `<div class="pd-gallery" data-columns="${columns}">${gallery}</div>` : ""}
                    ${project.model ? `<div class="pd-model"><model-viewer src="${project.model}" alt="${project.title}" auto-rotate camera-controls disable-zoom bounds="tight" shadow-intensity="1" interaction-prompt="none"></model-viewer></div>` : ""}
                    ${steps ? `<h2>${t("proj_process")}</h2><div class="pd-gallery" data-columns="${columns}">${steps}</div>` : ""}
                </div>
            </section>
            ${ridge("ridgeBottom")}
            <section class="pd-info">
                ${plant("pd-foot-ivy", "ivy")}
                ${plant("pd-foot-branch", "branch")}
                <div class="pd-info-text">
                    <div><h3>${t("proj_overview")}</h3><p>${loc(project.description)}</p></div>
                    <div><h3>${t("proj_role")}</h3><p>${loc(project.role)}</p></div>
                </div>
                <dl class="pd-meta">
                    <div><dt>${t("spec_year")}</dt><dd>${project.year}</dd></div>
                    ${project.showDuration === false ? "" : `<div><dt>${t("spec_duration")}</dt><dd>${loc(project.duration)}</dd></div>`}
                    <div><dt>${t("spec_tools")}</dt><dd>${project.software.join(" · ")}</dd></div>
                    ${project.showTeam === false ? "" : `<div><dt>${t("spec_team")}</dt><dd>${loc(project.team)}</dd></div>`}
                </dl>
                ${project.artstation ? `<a class="btn-primary" href="${project.artstation}" target="_blank" rel="noopener noreferrer">${t("btn_artstation")} ↗</a>` : ""}
                ${next ? `
                    <a class="pd-next" href="project.html?id=${encodeURIComponent(next.id)}">
                        <span class="pd-next-arch"><img src="${next.cover}" alt="" onerror="handlePortfolioImgError(this, '${next.fallbackCover || ""}', '${next.cover}')" /></span>
                        <span class="pd-next-label">${t("pager_next")} →</span>
                        <strong>${next.title}</strong>
                    </a>` : ""}
                <span class="pd-counter">${counter}</span>
            </section>
        `;

        bindLightboxTriggers();
        initMasonry(root);
    }

    // --- 11. LIGHTBOX ---
    let lightboxItem = null;

    function openLightbox(src, fallback, caption) {
        const lb = document.getElementById("lightbox");
        const img = document.getElementById("lightboxImg");
        const cap = document.getElementById("lightboxCaption");
        if (!lb || !img) return;

        img.onerror = () => {
            if (fallback && img.src.indexOf(fallback) === -1) img.src = fallback;
        };
        img.src = src;
        img.alt = caption || "";
        if (cap) cap.textContent = caption || "";
        lb.classList.add("open");
    }

    function closeLightbox() {
        const lb = document.getElementById("lightbox");
        if (lb) lb.classList.remove("open");
    }

    function lightboxTriggers() {
        return [...document.querySelectorAll("[data-lightbox-src]")].filter((el) => {
            const img = el.querySelector("img");
            return !(img && img.style.display === "none");
        });
    }

    function showLightboxItem(el) {
        const img = el.querySelector("img");
        lightboxItem = el;
        openLightbox((img && img.currentSrc) || el.dataset.lightboxSrc, el.dataset.lightboxFallback, el.dataset.lightboxCaption);
    }

    function stepLightbox(dir) {
        const items = lightboxTriggers();
        if (!items.length) return;
        const i = items.indexOf(lightboxItem);
        showLightboxItem(items[(i + dir + items.length) % items.length]);
    }

    function bindLightboxTriggers() {
        document.querySelectorAll("[data-lightbox-src]").forEach((el) => {
            if (el.dataset.lbBound) return;
            el.dataset.lbBound = "1";
            const open = () => { if (lightboxTriggers().includes(el)) showLightboxItem(el); };
            el.addEventListener("click", open);
            el.addEventListener("keydown", (e) => { if (e.key === "Enter") open(); });
        });
    }

    function initLightbox() {
        const lb = document.getElementById("lightbox");
        const closeBtn = document.getElementById("lightboxClose");
        if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
        if (!lb) return;
        lb.addEventListener("click", (e) => { if (e.target === lb) closeLightbox(); });
        [["prev", "‹", -1, "Previous image"], ["next", "›", 1, "Next image"]].forEach(([cls, sign, dir, label]) => {
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `lightbox-nav ${cls}`;
            btn.textContent = sign;
            btn.setAttribute("aria-label", label);
            btn.addEventListener("click", () => stepLightbox(dir));
            lb.appendChild(btn);
        });
        document.addEventListener("keydown", (e) => {
            if (!lb.classList.contains("open")) return;
            if (e.key === "ArrowLeft") stepLightbox(-1);
            if (e.key === "ArrowRight") stepLightbox(1);
        });
    }

    // --- 12. CONTACT LETTER ---
    function initContact() {
        document.querySelectorAll("[data-copy-email]").forEach((btn) => {
            btn.addEventListener("click", () => {
                if (navigator.clipboard && navigator.clipboard.writeText) {
                    navigator.clipboard.writeText(DATA.email).then(() => {
                        btn.textContent = t("btn_copied");
                        setTimeout(() => { btn.textContent = t("btn_copy"); }, 2200);
                    }).catch(() => {});
                }
            });
        });

        document.querySelectorAll(".letter-prose-form").forEach((form) => {
            form.addEventListener("submit", async (e) => {
                e.preventDefault();
                const statusEl = form.querySelector(".form-status");
                const sheet = form.closest(".letter-sheet");
                const name = (form.querySelector("[name='name']")?.value || "").trim();
                const email = (form.querySelector("[name='email']")?.value || "").trim();
                const message = (form.querySelector("[name='message']")?.value || "").trim();

                if (DATA.formspreeEndpoint) {
                    if (statusEl) {
                        statusEl.classList.remove("success");
                        statusEl.textContent = t("form_sending");
                    }
                    try {
                        const res = await fetch(DATA.formspreeEndpoint, {
                            method: "POST",
                            headers: { "Accept": "application/json", "Content-Type": "application/json" },
                            body: JSON.stringify({ name, email, message })
                        });
                        if (res.ok) {
                            form.reset();
                            if (sheet) {
                                sheet.classList.add("is-sealed");
                                setTimeout(() => sheet.classList.remove("is-sealed"), 900);
                            }
                            if (statusEl) {
                                statusEl.classList.add("success");
                                statusEl.textContent = t("form_sent");
                            }
                        } else {
                            if (statusEl) statusEl.textContent = t("form_error");
                        }
                    } catch {
                        if (statusEl) statusEl.textContent = t("form_error");
                    }
                } else {
                    const subject = encodeURIComponent(`Portfolio — ${name || "Message"}`);
                    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
                    window.location.href = `mailto:${DATA.email}?subject=${subject}&body=${body}`;
                }
            });
        });
    }

    // --- BOOTSTRAP ---
    document.addEventListener("DOMContentLoaded", () => {
        initCustomCursor();
        initEmbers();
        initNav();
        initBookshelf();
        renderOrbitTools();
        initPropStage();
        initLightbox();
        initContact();
        setLanguage(currentLang);
        initReveal();

        const bgVideo = document.getElementById("bgVideo");
        if (bgVideo) bgVideo.play().catch(() => {});
    });
})();
